#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   Oracle Bot — auto/bot.js
   Portefeuille FICTIF en direct : lit les picks de la dernière analyse, suit
   les cours Yahoo, achète/vend selon bot-core.js. Aucun ordre réel.
   Lancé chaque heure de séance par GitHub Actions. Écrit data/bot.json.
   ═══════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path");
const Core = require("./bot-core.js");
const DATA = path.join(__dirname, "..", "data"), FILE = path.join(DATA, "bot.json");
const UA = { "User-Agent": "Mozilla/5.0 (compatible; OracleBourse/1.0)" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function quote(sym) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=1d&interval=5m`,
        { headers: UA, signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const m = (await res.json())?.chart?.result?.[0]?.meta;
      if (!(m?.regularMarketPrice > 0)) throw new Error("vide");
      const per = m.currentTradingPeriod?.regular, sec = Date.now() / 1000;
      // Hors séance, Yahoo mélange parfois deux jours sur les indices : pas de variation affichée.
      const mixed = sym.startsWith("^") && !(sec >= per?.start && sec < per?.end);
      const prev = mixed ? null : m.chartPreviousClose ?? m.previousClose;
      return {
        p: m.regularMarketPrice, chg: prev > 0 ? Math.round((m.regularMarketPrice / prev - 1) * 1e4) / 100 : null,
        t: m.regularMarketTime, start: m.currentTradingPeriod?.regular?.start, end: m.currentTradingPeriod?.regular?.end,
      };
    } catch (e) { if (i === 2) { console.error(`  ✗ ${sym} : ${e.message}`); return null; } await sleep(800 * (i + 1)); }
  }
}

/** Divisions récentes d'un titre. null = information indisponible. */
async function splits(sym) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=3mo&interval=1d&events=split`,
        { headers: UA, signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const ev = (await res.json()).chart.result[0].events?.splits || {};
      return Object.values(ev).map((s) => ({ t: s.date * 1000, ratio: s.numerator / s.denominator }));
    } catch (e) { if (i === 2) return null; await sleep(800 * (i + 1)); }
  }
}

// Séance ouverte = dernier échange du S&P 500 récent ET dans les horaires officiels du jour.
function isOpen(q, nowSec) {
  return !!q && nowSec >= q.start && nowSec < q.end && nowSec - q.t < 30 * 60;
}

/** Raisons de l'achat, telles que l'analyse les donnait ce jour-là (conservées avec la position). */
function whyOf(p, r, latest) {
  return {
    at: latest.generatedAt, cat: p.category, note: p.note, plain: p.plain,
    forces: (p.forces || []).slice(0, 4).map((f) => f.lead), signals: (p.why || []).slice(0, 4).map((w) => [w.label, w.detail]),
    flags: (p.redFlags || []).map((f) => (typeof f === "string" ? f : f.label || f.lead || f.detail)).filter(Boolean),
    scores: { tech: p.technical, mom: p.momentum, fund: p.fundamental, sent: p.sentiment, rs: r?.rs?.score ?? null },
    vol: p.volatility ?? null, sector: r?.profile?.sector ?? null, about: r?.profile?.summary?.slice(0, 260) ?? null,
  };
}

function candidatesOf(latest) {
  const byKind = [["top5", "vague"], ["moats", "moat"], ["explosifs", "explosif"]], out = [];
  for (const [k, kind] of byKind) for (const p of latest.picks?.[k] || []) {
    if (out.some((c) => c.symbol === p.symbol)) continue;
    const r = latest.results.find((x) => x.symbol === p.symbol);
    out.push({
      symbol: p.symbol, name: p.name, kind, score: p.score, liq: p.dollarVol, earn: r?.extra?.earningsInDays ?? null,
      tech: p.technical, mom: p.momentum, fund: p.fundamental, sent: p.sentiment, rs: r?.rs?.score ?? null,
      why: whyOf(p, r, latest),
    });
  }
  return out;
}

/** 24 titres les mieux notés (picks d'abord), pour l'affichage des signaux. */
function signalsOf(latest, candidates) {
  const out = candidates.map(({ symbol, score, tech, mom, fund, sent, rs }) => ({ symbol, score, tech, mom, fund, sent, rs }));
  for (const r of latest.results) {
    if (out.length >= 24) break;
    if (out.some((x) => x.symbol === r.symbol)) continue;
    const v = (k) => (r.pillars?.[k]?.score != null ? Math.round(r.pillars[k].score) : null);
    out.push({ symbol: r.symbol, score: Math.round(r.score), tech: v("technical"), mom: v("momentum"), fund: v("fundamental"), sent: v("sentiment"), rs: r.rs?.score ?? null });
  }
  return out;
}

async function main() {
  const latest = JSON.parse(fs.readFileSync(path.join(DATA, "latest.json"), "utf8"));
  const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : null;
  const candidates = candidatesOf(latest), now = new Date().toISOString();
  const bench = await quote("^GSPC");
  if (!bench) { console.error("S&P 500 indisponible — rien n'est modifié."); process.exit(1); }

  const st = old?.state ? Core.rescale(old.state, old.rules.capital) : Core.newState(now, bench.p);
  const quotes = { "^GSPC": bench };
  for (const s of new Set(["^VIX", "^TNX", ...st.positions.map((p) => p.symbol), ...candidates.map((c) => c.symbol)])) {
    const q = await quote(s); if (q) quotes[s] = q; await sleep(120);
  }

  const nowSec = Date.now() / 1000, open = isOpen(bench, nowSec);
  const ageDays = (Date.now() - new Date(latest.generatedAt)) / 864e5;
  // Achats faits avant l'ajout des raisons : complétés seulement si l'analyse d'origine est encore la dernière.
  for (const p of st.positions) if (!p.why && latest.generatedAt < p.openedAt) p.why = candidates.find((c) => c.symbol === p.symbol && c.score === p.score)?.why;
  const buys = st.positions.length, sells = st.trades.length;
  if (open) {
    // Un titre dont le dernier échange date (suspendu, radié) n'a pas de cours exploitable.
    const prices = {}; for (const [s, q] of Object.entries(quotes)) if (nowSec - q.t < 45 * 60) prices[s] = q.p;
    for (const p of st.positions) {
      const sp = await splits(p.symbol);
      if (sp) Core.applySplits(p, sp, now); else delete prices[p.symbol]; // dans le doute, on ne touche à rien
    }
    // Analyse de plus de 4 jours : on gère les ventes, on n'achète plus.
    Core.step(st, { now, prices, candidates: ageDays <= 4 ? candidates : [], regimeUp: !!latest.regime?.up, benchPrice: bench.p });
  }
  fs.writeFileSync(FILE, JSON.stringify({
    generatedAt: now, open, analysisAt: latest.generatedAt, regime: latest.regime, rules: Core.RULES,
    summary: Core.summary(st), quotes: Object.fromEntries(Object.entries(quotes).map(([s, q]) => [s, { p: q.p, chg: q.chg }])),
    candidates: candidates.map(({ why, ...c }) => c), signals: signalsOf(latest, candidates), scanned: latest.scanned, state: st,
  }));
  console.log(open ? "Séance ouverte" : "Séance fermée : aucun ordre", Core.summary(st), `positions ${buys}→${st.positions.length}, ventes +${st.trades.length - sells}`);
}
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { signalsOf, isOpen, candidatesOf, quote, splits };
