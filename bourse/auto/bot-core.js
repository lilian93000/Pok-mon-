/* ═══════════════════════════════════════════════════════════════════
   Oracle Bot — auto/bot-core.js
   Règles d'achat/vente du portefeuille FICTIF. Module pur (aucun réseau) :
   le bot en direct (bot.js) et la relecture historique (bot-replay.js)
   exécutent exactement les mêmes décisions.
   Les règles ont été fixées AVANT de voir le résultat de la relecture. Ne pas
   les retoucher pour embellir le passé (surapprentissage).
   ═══════════════════════════════════════════════════════════════════ */
"use strict";

const RULES = {
  capital: 2000,            // $ fictifs
  maxPositions: 6,
  sizePct: { vague: 16, moat: 16, explosif: 8 }, // % du portefeuille par ligne
  maxExposurePct: { up: 90, down: 45 },          // investi au maximum, selon le régime
  minScore: 65,
  minDollarVol: 1e6,       // $ échangés par jour
  earningsGuardDays: 2,    // pas d'achat juste avant des résultats
  maxBuysPerDay: 2,
  stopPct: 8,              // vente si −8 % sous le prix d'achat
  trailPct: 12,            // … ou −12 % sous le plus haut atteint
  maxDays: 45,             // … ou au bout de 45 jours
  cooldownDays: 10,        // pas de rachat du même titre pendant 10 jours
  costPct: 0.2,            // frais + écart de cours, à l'achat ET à la vente
};

const DAY = 864e5;
const r2 = (x) => Math.round(x * 100) / 100;

function newState(now, benchPrice) {
  return {
    startedAt: now, updatedAt: now, cash: RULES.capital, fees: 0,
    benchStart: benchPrice ?? null, bench: benchPrice ?? null,
    peak: RULES.capital, maxDD: 0,
    positions: [], trades: [], equity: [], lastBuyDay: null, buysToday: 0,
  };
}

/** Changement de budget : tout est multiplié par le même facteur, les pourcentages ne bougent pas. */
function rescale(st, oldCapital) {
  const k = RULES.capital / oldCapital;
  if (!(k > 0) || k === 1) return st;
  for (const f of ["cash", "fees", "peak"]) st[f] *= k;
  for (const p of st.positions) { p.qty *= k; p.cost *= k; }
  for (const t of st.trades) t.pnl = r2(t.pnl * k);
  for (const e of st.equity) for (const f in e) if (typeof e[f] === "number") e[f] = r2(e[f] * k);
  return st;
}

const invested = (st) => st.positions.reduce((s, p) => s + p.qty * p.last, 0);
const equityOf = (st) => st.cash + invested(st);

function sell(st, p, price, now, reason) {
  const gross = p.qty * price, fee = gross * RULES.costPct / 100;
  st.cash += gross - fee; st.fees += fee;
  const pnl = gross - fee - p.cost;
  st.trades.push({
    symbol: p.symbol, name: p.name, kind: p.kind, openedAt: p.openedAt, closedAt: now,
    entry: p.entry, exit: price, pnl: r2(pnl), pct: r2(pnl / p.cost * 100), reason, score: p.score, why: p.why,
  });
  st.positions = st.positions.filter((x) => x !== p);
}

/**
 * Un pas de temps.
 * prices : { SYM: cours } — uniquement des cours réels ; un cours absent = on ne touche à rien.
 * candidates : [{symbol,name,kind,score,liq,earn}] issus de l'analyse précédente.
 */
function step(st, { now, prices, candidates, regimeUp, benchPrice }) {
  const t = new Date(now).getTime(), day = now.slice(0, 10);

  // 1) Mise à jour + sorties
  for (const p of [...st.positions]) {
    const px = prices[p.symbol];
    if (!(px > 0)) continue;
    const jump = px / p.last;
    // Écart impossible à interpréter (split probable) : gelé, signalé, jamais compté en gain.
    if (jump > 2.5 || jump < 0.3) { p.frozen = true; continue; }
    p.frozen = false;
    p.last = px; p.high = Math.max(p.high, px);
    if (px <= p.entry * (1 - RULES.stopPct / 100)) sell(st, p, px, now, "Stop −8 %");
    else if (px <= p.high * (1 - RULES.trailPct / 100)) sell(st, p, px, now, "Repli de 12 % depuis le plus haut");
    else if ((t - new Date(p.openedAt).getTime()) / DAY >= RULES.maxDays) sell(st, p, px, now, "45 jours atteints");
  }

  // 2) Entrées
  if (st.lastBuyDay !== day) { st.lastBuyDay = day; st.buysToday = 0; }
  const cap = regimeUp ? RULES.maxExposurePct.up : RULES.maxExposurePct.down;
  const seen = new Set();
  const list = [...candidates].sort((a, b) => b.score - a.score).filter((c) => !seen.has(c.symbol) && seen.add(c.symbol));
  for (const c of list) {
    if (st.buysToday >= RULES.maxBuysPerDay || st.positions.length >= RULES.maxPositions) break;
    if (!(c.score >= RULES.minScore) || !(c.liq >= RULES.minDollarVol)) continue;
    if (c.earn != null && c.earn >= 0 && c.earn <= RULES.earningsGuardDays) continue;
    // Une seule ligne par entreprise : FOX et FOXA, par exemple, sont la même société.
    const same = (x) => x.symbol === c.symbol || (!!c.name && x.name === c.name);
    if (st.positions.some(same)) continue;
    if (st.trades.some((x) => same(x) && t - new Date(x.closedAt).getTime() < RULES.cooldownDays * DAY)) continue;
    const px = prices[c.symbol];
    if (!(px > 0)) continue;
    const eq = equityOf(st), amount = eq * RULES.sizePct[c.kind] / 100;
    if (invested(st) + amount > eq * cap / 100 || amount > st.cash) continue;
    const fee = amount * RULES.costPct / 100;
    st.cash -= amount; st.fees += fee; st.buysToday++;
    st.positions.push({
      symbol: c.symbol, name: c.name, kind: c.kind, score: c.score, openedAt: now,
      entry: px, last: px, high: px, qty: (amount - fee) / px, cost: amount, why: c.why,
    });
  }

  // 3) Valorisation
  return mark(st, now, benchPrice);
}

/** Valorise le portefeuille et ajoute un relevé à la courbe. */
function mark(st, now, benchPrice) {
  if (benchPrice > 0) {
    // Départ de la comparaison = premier relevé en séance (hors séance, le cours de l'indice n'est pas fiable).
    if (!st.equity.length) st.benchStart = benchPrice;
    st.bench = benchPrice; st.benchStart ??= benchPrice;
  }
  const eq = equityOf(st);
  st.peak = Math.max(st.peak, eq);
  st.maxDD = Math.min(st.maxDD, (eq / st.peak - 1) * 100);
  const by = { vague: 0, moat: 0, explosif: 0 };
  for (const p of st.positions) by[p.kind] = (by[p.kind] || 0) + p.qty * p.last;
  // Courbe : un point par heure (le dernier relevé de l'heure) ; la pire baisse, elle, compte chaque relevé.
  if (st.equity.length > 1 && st.equity.at(-1).t.slice(0, 13) === now.slice(0, 13)) st.equity.pop();
  st.equity.push({
    t: now, v: r2(eq), b: st.benchStart ? r2(RULES.capital * st.bench / st.benchStart) : null,
    cash: r2(st.cash),
    ...Object.fromEntries(Object.entries(by).map(([k, v]) => [k, r2(v)])),
  });
  st.updatedAt = now;
  return st;
}

function summary(st) {
  const eq = equityOf(st), w = st.trades.filter((x) => x.pnl > 0).length;
  return {
    equity: r2(eq), pnl: r2(eq - RULES.capital), pct: r2((eq / RULES.capital - 1) * 100),
    benchPct: st.benchStart ? r2((st.bench / st.benchStart - 1) * 100) : null,
    closed: st.trades.length, wins: w, winPct: st.trades.length ? Math.round(w / st.trades.length * 100) : null,
    maxDD: r2(st.maxDD), fees: r2(st.fees), exposurePct: Math.round(invested(st) / eq * 100),
  };
}

/** Divisions d'actions (2 pour 1…) : on corrige quantité et prix, la valeur ne bouge pas. */
function applySplits(p, splits, now) {
  const t = new Date(now).getTime(), since = new Date(p.splitCheckedAt || p.openedAt).getTime();
  for (const s of splits) {
    if (!(s.ratio > 0) || s.t <= since || s.t > t) continue;
    p.qty *= s.ratio; p.entry /= s.ratio; p.last /= s.ratio; p.high /= s.ratio;
  }
  p.splitCheckedAt = now;
}

module.exports = { rescale, RULES, newState, step, mark, applySplits, summary, equityOf, invested };
