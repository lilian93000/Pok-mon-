#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   Oracle Bourse — auto/strategy-lab.js
   Compare 9 stratégies classiques sur 20+ ans, protocole fixé AVANT résultats :
   · réglages standards de la littérature, aucun ajustement ;
   · choix sur ≤ 2015, vérification sur 2016 → aujourd'hui ;
   · signal à la clôture de fin de mois, exécution à la clôture SUIVANTE ;
   · cours ajustés (dividendes compris), frais par achat et par vente ;
   · ETF : pas de biais du survivant. Actions : liste actuelle, donc biaisée →
     jugées contre la moyenne équipondérée du MÊME panier, pas contre l'indice.
   Usage : node strategy-lab.js <dossier-cache> [sortie.json]
   ═══════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path");
const CACHE = process.argv[2]; fs.mkdirSync(CACHE, { recursive: true });
const SPLIT = "2016-01", ETF_COST = 0.001, STOCK_COST = 0.002;
const SECT = ["XLB", "XLE", "XLF", "XLI", "XLK", "XLP", "XLU", "XLV", "XLY"];
const ASSETS = ["SPY", "IWM", "EFA", "EEM", "TLT", "IEF", "GLD"];
const read = (f) => [...fs.readFileSync(path.join(__dirname, f), "utf8").matchAll(/"([A-Z]{1,5})"/g)].map((m) => m[1]);
const STOCKS = [...new Set([...read("backtest.js"), ...read("validate.js")])].filter((s) => !["SPY", "GSPC"].includes(s));

async function load(sym) {
  const f = path.join(CACHE, sym.replace("^", "_") + ".json");
  if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, "utf8"));
  for (let i = 0; i < 3; i++) try {
    const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?period1=883612800&period2=${Math.floor(Date.now() / 1000)}&interval=1d&events=div,split`,
      { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw Error(r.status);
    const x = (await r.json()).chart.result[0], a = x.indicators.adjclose?.[0]?.adjclose || x.indicators.quote[0].close, o = {};
    x.timestamp.forEach((t, k) => { if (a[k] > 0) o[new Date(t * 1000).toISOString().slice(0, 10)] = a[k]; });
    fs.writeFileSync(f, JSON.stringify(o)); return o;
  } catch (e) { if (i === 2) { console.error("✗", sym, e.message); return null; } await new Promise((r) => setTimeout(r, 700 * (i + 1))); }
}

async function main() {
  const syms = [...SECT, ...ASSETS, "^IRX", ...STOCKS], D = {}; let q = 0;
  await Promise.all(Array.from({ length: 8 }, async () => { while (q < syms.length) { const s = syms[q++], v = await load(s); if (v) D[s] = v; } }));
  const cal = Object.keys(D.SPY).sort(), N = cal.length;
  const P = {}; for (const s of Object.keys(D)) { let l = null; P[s] = cal.map((d) => (D[s][d] != null ? (l = D[s][d]) : l)); }
  const ends = []; for (let i = 0; i < N - 1; i++) if (cal[i].slice(0, 7) !== cal[i + 1].slice(0, 7)) ends.push(i);

  const ret = (s, i, a, b = 0) => (i - a >= 0 && P[s]?.[i - a] ? P[s][i - b] / P[s][i - a] - 1 : null);
  const ma = (s, i, n) => { if (i < n || !P[s][i - n]) return null; let t = 0; for (let k = 0; k < n; k++) t += P[s][i - k]; return t / n; };
  const vol = (s, i, n) => { if (i < n || !P[s]?.[i - n]) return null; let a = 0, b = 0; for (let k = 0; k < n; k++) { const r = Math.log(P[s][i - k] / P[s][i - k - 1]); a += r; b += r * r; } return Math.sqrt(b / n - (a / n) ** 2); };
  const top = (list, f, n) => { const v = list.map((s) => [s, f(s)]).filter((x) => x[1] != null && isFinite(x[1])); return v.length < Math.max(n + 2, 5) ? null : v.sort((x, y) => y[1] - x[1]).slice(0, n); };
  const eq = (l) => l && Object.fromEntries(l.map((x) => [x[0], 1 / l.length]));
  const ok = STOCKS.filter((s) => P[s]);
  // « CASH » = bons du Trésor 3 mois (^IRX)
  const S = {
    "Tendance S&P (moyenne 200 j)": { g: "etf", f: (i) => { const m = ma("SPY", i, 200); return m && (P.SPY[i] > m ? { SPY: 1 } : { CASH: 1 }); } },
    "Secteurs les plus forts (12-1 mois, top 3)": { g: "etf", f: (i) => eq(top(SECT, (s) => ret(s, i, 252, 21), 3)) },
    "Secteurs les plus calmes (top 3)": { g: "etf", f: (i) => eq(top(SECT, (s) => { const v = vol(s, i, 252); return v && -v; }, 3)) },
    "Double momentum (US / monde / obligations)": { g: "etf", f: (i) => { const a = ret("SPY", i, 252), b = ret("EFA", i, 252), c = (P["^IRX"][i] || 0) / 100; if (a == null || b == null) return null; return Math.max(a, b) <= c ? { IEF: 1 } : a >= b ? { SPY: 1 } : { EFA: 1 }; } },
    "Multi-actifs en tendance (6 mois, top 3)": { g: "etf", f: (i) => { const l = top(ASSETS, (s) => ret(s, i, 126), 3); if (!l) return null; const w = {}; for (const [s, r] of l) { const k = r > 0 ? s : "CASH"; w[k] = (w[k] || 0) + 1 / 3; } return w; } },
    "Actions momentum (12-1 mois, top 10)": { g: "stk", f: (i) => eq(top(ok, (s) => ret(s, i, 252, 21), 10)) },
    "Actions survendues (1 mois, top 10)": { g: "stk", f: (i) => eq(top(ok, (s) => { const r = ret(s, i, 21); return r == null ? null : -r; }, 10)) },
    "Actions calmes (volatilité 1 an, top 10)": { g: "stk", f: (i) => eq(top(ok, (s) => { const v = vol(s, i, 252); return v && -v; }, 10)) },
    "Actions près du plus-haut 1 an (top 10)": { g: "stk", f: (i) => eq(top(ok, (s) => { if (i < 252 || !P[s][i - 252]) return null; let h = 0; for (let k = 0; k < 252; k++) h = Math.max(h, P[s][i - k]); return P[s][i] / h; }, 10)) },
  };
  const BENCH = { etf: { n: "S&P 500 (ETF, dividendes compris)", f: () => ({ SPY: 1 }) }, stk: { n: "Moyenne du même panier d'actions", f: (i) => eq(ok.filter((s) => i >= 252 && P[s][i - 252]).map((s) => [s])) } };

  // Rendements mensuels, de fin de mois+1 jour à fin de mois suivante+1 jour
  function run(f, cost) {
    const out = {}; let w = {};
    for (let m = 0; m < ends.length - 1; m++) {
      const a = ends[m] + 1, b = Math.min(ends[m + 1] + 1, N - 1), t = f(ends[m]); if (!t) continue;
      const keys = new Set([...Object.keys(w), ...Object.keys(t)]); let turn = 0; for (const k of keys) if (k !== "CASH") turn += Math.abs((t[k] || 0) - (w[k] || 0));
      let g = 0; const nw = {};
      for (const [s, x] of Object.entries(t)) { const r = s === "CASH" ? (P["^IRX"][a] || 0) / 100 * (b - a) / 252 : P[s][a] ? P[s][b] / P[s][a] - 1 : 0; g += x * r; nw[s] = x * (1 + r); }
      for (const s in nw) nw[s] /= 1 + g; w = nw;
      out[cal[b].slice(0, 7)] = (1 + g) * (1 - turn * cost) - 1;
    }
    return out;
  }
  function stats(r, bm, from, to) {
    const k = Object.keys(r).filter((x) => x in bm && x >= from && x < to), n = k.length; if (n < 24) return null;
    let v = 1, pk = 1, dd = 0; const ex = []; for (const x of k) { v *= 1 + r[x]; pk = Math.max(pk, v); dd = Math.min(dd, v / pk - 1); ex.push(r[x] - bm[x]); }
    let bv = 1; for (const x of k) bv *= 1 + bm[x];
    const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length, sd = (a) => { const m = mean(a); return Math.sqrt(mean(a.map((x) => (x - m) ** 2))); };
    const cagr = v ** (12 / n) - 1, bc = bv ** (12 / n) - 1, all = k.map((x) => r[x]), p = (x) => Math.round(x * 1000) / 10;
    return { from: k[0], to: k[n - 1], cagr: p(cagr), bench: p(bc), diff: p(cagr - bc), maxDD: p(dd), retVol: Math.round(mean(all) / sd(all) * Math.sqrt(12) * 100) / 100, t: sd(ex) ? Math.round(mean(ex) / sd(ex) * Math.sqrt(n) * 100) / 100 : 0 };
  }
  const bm = { etf: run(BENCH.etf.f, 0), stk: run(BENCH.stk.f, STOCK_COST) }, rows = [];
  for (const g of ["etf", "stk"]) rows.push({ name: "= " + BENCH[g].n, g, train: stats(bm[g], bm[g], "2000", SPLIT), test: stats(bm[g], bm[g], SPLIT, "2100") });
  const series = { spy: bm.etf };
  for (const [name, s] of Object.entries(S)) { const r = run(s.f, s.g === "etf" ? ETF_COST : STOCK_COST); series[name] = r; rows.push({ name, g: s.g, train: stats(r, bm[s.g], "2000", SPLIT), test: stats(r, bm[s.g], SPLIT, "2100") }); }
  console.log("actions:", ok.length, "| calendrier", cal[0], cal[N - 1]);
  for (const r of rows) { const f = (x) => x ? `${x.from} ${String(x.cagr).padStart(5)}%/an (écart ${String(x.diff).padStart(5)}, t=${x.t}) pire ${x.maxDD}% ratio ${x.retVol}` : "-"; console.log(`\n${r.name}\n   choix : ${f(r.train)}\n   vérif : ${f(r.test)}`); }
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ generatedAt: new Date().toISOString(), split: SPLIT, stocks: ok.length, rows }, null, 1));
  if (process.env.SERIES) fs.writeFileSync(process.env.SERIES, JSON.stringify(series));
}
main().catch((e) => { console.error(e); process.exit(1); });
