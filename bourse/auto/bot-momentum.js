#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   Oracle Bot — auto/bot-momentum.js
   Deuxième portefeuille FICTIF : les actions les plus fortes sur 12 mois.
   Une fois par mois : rendement de −12 à −1 mois sur une liste fixe de grandes
   valeurs, 30 premières, parts égales. Aucun ordre réel.
   La liste, établie en décembre 2026, fausse les tests du passé (biais du
   survivant) mais pas ce suivi, qui ne regarde que l'avenir.
   ═══════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path");
const Core = require("./bot-core.js"), { quote, splits, isOpen } = require("./bot.js");
const FILE = path.join(__dirname, "..", "data", "bot-momentum.json");
const LIST = require("./momentum-universe.json");
const LINES = 30, COST = Core.RULES.costPct / 100;
const r2 = (x) => Math.round(x * 100) / 100;

async function pool(items, n, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

/** Hausse de −252 à −21 séances, clôtures ajustées, séance du jour exclue. */
async function strength(sym) {
  for (let t = 0; t < 3; t++) try {
    const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=2y&interval=1d&events=div,split`,
      { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(r.status);
    const x = (await r.json()).chart.result[0], a = x.indicators.adjclose[0].adjclose, today = new Date().toISOString().slice(0, 10);
    const c = a.filter((v, i) => v > 0 && new Date(x.timestamp[i] * 1000).toISOString().slice(0, 10) < today), n = c.length;
    return n < 253 ? null : { symbol: sym, name: x.meta.shortName || sym, mom: r2((c[n - 22] / c[n - 253] - 1) * 100) };
  } catch { await new Promise((z) => setTimeout(z, 700 * (t + 1))); }
  return null;
}

/** Ramène le portefeuille à parts égales sur `target`. Titres sans cours : laissés tels quels. */
function rebalance(st, target, prices, now) {
  const want = new Map(target.filter((x) => prices[x.symbol] > 0).map((x) => [x.symbol, x]));
  for (const p of st.positions) if (prices[p.symbol] > 0) { p.last = prices[p.symbol]; p.high = Math.max(p.high, p.last); }
  for (const p of [...st.positions]) {
    if (want.has(p.symbol) || !(prices[p.symbol] > 0)) continue;
    const gross = p.qty * p.last, fee = gross * COST, pnl = gross - fee - p.cost;
    st.cash += gross - fee; st.fees += fee; st.positions = st.positions.filter((x) => x !== p);
    st.trades.push({ symbol: p.symbol, name: p.name, kind: p.kind, openedAt: p.openedAt, closedAt: now, entry: p.entry, exit: p.last, pnl: r2(pnl), pct: r2(pnl / p.cost * 100), reason: "Sortie du classement" });
  }
  const each = Core.equityOf(st) / LINES, buys = [];
  for (const x of want.values()) {
    const p = st.positions.find((q) => q.symbol === x.symbol), have = p ? p.qty * p.last : 0;
    if (p) p.mom = x.mom;
    if (have > each * 1.02) { // allègement
      const cut = have - each, share = cut / have, fee = cut * COST;
      st.cash += cut - fee; st.fees += fee; p.qty *= 1 - share; p.cost *= 1 - share;
    } else if (have < each * 0.98) buys.push([x, p, each - have]);
  }
  const need = buys.reduce((s, b) => s + b[2], 0), k = need > 0 ? Math.min(1, st.cash / need) : 0;
  for (const [x, p, amt] of buys) {
    const a = amt * k, fee = a * COST, px = prices[x.symbol], q = (a - fee) / px; st.cash -= a; st.fees += fee;
    if (p) { p.entry = (p.entry * p.qty + px * q) / (p.qty + q); p.qty += q; p.cost += a; }
    else st.positions.push({ symbol: x.symbol, name: x.name, kind: "momentum", mom: x.mom, openedAt: now, entry: px, last: px, high: px, qty: q, cost: a });
  }
  st.cash = Math.max(0, st.cash);
}

async function main() {
  const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : null, now = new Date().toISOString();
  const bench = await quote("^GSPC"); if (!bench) throw new Error("S&P 500 indisponible — rien n'est modifié.");
  const st = old?.state || Core.newState(now, bench.p), open = isOpen(bench, Date.now() / 1000), month = now.slice(0, 7);
  const quotes = { "^GSPC": bench }, prices = {};
  const fetchQ = async (s) => { const q = await quote(s); if (q) { quotes[s] = q; if (Date.now() / 1000 - q.t < 45 * 60) prices[s] = q.p; } };
  await pool(st.positions.map((p) => p.symbol), 5, fetchQ);
  if (open) {
    await pool(st.positions, 5, async (p) => { const sp = await splits(p.symbol); if (sp) Core.applySplits(p, sp, now); else delete prices[p.symbol]; });
    if (st.lastMonth !== month) {
      const rank = (await pool(LIST, 6, strength)).filter(Boolean);
      if (rank.length >= LIST.length * 0.9) { // classement trop incomplet : on réessaie à la prochaine heure
        const top = rank.sort((a, b) => b.mom - a.mom).slice(0, LINES);
        await pool(top.map((x) => x.symbol).filter((s) => !quotes[s]), 5, fetchQ);
        rebalance(st, top, prices, now); st.lastMonth = month;
      } else console.error(`Classement incomplet (${rank.length}/${LIST.length}), tri reporté.`);
    }
    for (const p of st.positions) if (prices[p.symbol] > 0) { p.last = prices[p.symbol]; p.high = Math.max(p.high, p.last); }
    Core.mark(st, now, bench.p);
  }
  const d = new Date(now), nx = st.lastMonth === month ? new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)) : d;
  fs.writeFileSync(FILE, JSON.stringify({
    generatedAt: now, open, nextLabel: nx.toLocaleDateString("fr-FR", { month: "long", timeZone: "UTC" }),
    rules: { capital: Core.RULES.capital, lines: LINES, universe: LIST.length, costPct: Core.RULES.costPct },
    summary: Core.summary(st), quotes: Object.fromEntries(Object.entries(quotes).map(([s, q]) => [s, { p: q.p, chg: q.chg }])), state: st,
  }));
  console.log(open ? "Séance ouverte" : "Séance fermée : aucun ordre", Core.summary(st), "positions", st.positions.length);
}
if (require.main === module) main().catch((e) => { console.error(e.message); process.exit(1); });
module.exports = { rebalance, strength, LINES };
