#!/usr/bin/env node
/* Résultats d'entreprises : les bonnes surprises annoncent-elles une hausse ?
   Règles fixées AVANT résultats : dernier résultat publié depuis ≤ 63 séances,
   signal connu à la clôture J+1 après l'annonce, tri en fin de mois, 30 premières,
   achat à la clôture suivante, 0,2 % de frais par achat/vente, volume > 5 M$/j.
   Comparé à la moyenne du MÊME panier (listes d'aujourd'hui → biais du survivant).
   Usage : node earnings-lab.js <dossier er/> <uni.json> [sortie.json] */
"use strict";
const fs = require("fs"), path = require("path"), dir = process.argv[2], U = JSON.parse(fs.readFileSync(process.argv[3]));
const load = (s) => { const f = path.join(dir, s + ".json"); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : null; };
const spy = load("SPY"), cal = spy.d, N = cal.length, ix = new Map(cal.map((d, i) => [d, i])), iso = (d) => new Date(d * 864e5).toISOString();
const ends = []; for (let i = 0; i < N - 1; i++) if (iso(cal[i]).slice(0, 7) !== iso(cal[i + 1]).slice(0, 7)) ends.push(i);
const W = 63, TOP = 30, COST = 0.002, D = {}; let nev = 0, last = "";
for (const s of new Set([...U.rand, ...U.big])) {
  const r = load(s); if (!r) continue;
  const A = new Float64Array(N), C = new Float64Array(N), V = new Float64Array(N);
  r.d.forEach((d, k) => { const i = ix.get(d); if (i != null && r.a[k] > 0) { A[i] = r.a[k]; C[i] = r.c[k]; V[i] = r.v[k] || 0; } });
  const ev = [];
  for (const [t, est, , pct] of r.ev) {
    if (pct == null || !est) continue;
    let i = ix.get(Math.floor(new Date(t) / 864e5)); if (i == null) { const d = Math.floor(new Date(t) / 864e5); i = cal.findIndex((x) => x >= d); }
    if (i < 1 || i + 1 >= N || !A[i - 1] || !A[i + 1] || !(C[i - 1] > 0)) continue;
    ev.push({ i: i + 1, sue: pct / 100 * Math.abs(est) / C[i - 1], ear: A[i + 1] / A[i - 1] - (spy.a[i + 1] / spy.a[i - 1]) }); nev++; if (t > last) last = t;
  }
  D[s] = { A, C, V, ev: ev.sort((a, b) => a.i - b.i) };
}
const stop = ix.get(Math.floor(new Date(last) / 864e5)) ?? N - 1;
const med = (a) => a.sort((x, y) => x - y)[a.length >> 1];
function elig(list, i) { const o = []; for (const s of list) { const x = D[s]; if (!x || i < 60 || !x.A[i] || !x.A[i + 1]) continue; const v = []; for (let k = 0; k < 60; k += 3) v.push(x.C[i - k] * x.V[i - k]); if (med(v) < 5e6) continue; let e = null; for (const z of x.ev) if (z.i <= i && i - z.i <= W) e = z; if (e) o.push({ s, ...e }); } return o; }
const rank = (o, k) => { [...o].sort((a, b) => a[k] - b[k]).forEach((x, i) => (x["r" + k] = i)); };
const pick = { "Surprise vs analystes": (o) => [...o].sort((a, b) => b.sue - a.sue), "Réaction du cours à l'annonce": (o) => [...o].sort((a, b) => b.ear - a.ear), "Les deux combinés": (o) => (rank(o, "sue"), rank(o, "ear"), [...o].sort((a, b) => b.rsue + b.rear - a.rsue - a.rear)) };
const pxAt = (x, i) => { for (let k = i; k > i - 40 && k >= 0; k--) if (x.A[k]) return x.A[k]; return 0; };
function run(list) {
  const S = { bench: {} }, H = { bench: {} }; for (const k in pick) { S[k] = {}; H[k] = {}; }
  for (let m = 0; m < ends.length - 1 && ends[m + 1] <= stop + 21; m++) {
    const i = ends[m], o = elig(list, i); if (o.length < TOP * 2) continue; const a = i + 1, b = Math.min(ends[m + 1] + 1, N - 1), key = iso(cal[b]).slice(0, 7);
    for (const [k, l] of [["bench", o], ...Object.entries(pick).map(([k, f]) => [k, f(o).slice(0, TOP)])]) {
      const w = {}; let g = 0; for (const x of l) { const r = pxAt(D[x.s], b) / D[x.s].A[a] - 1; w[x.s] = (1 + r) / l.length; g += r / l.length; }
      let t = 0; for (const s of new Set([...Object.keys(H[k]), ...l.map((x) => x.s)])) t += Math.abs((l.some((x) => x.s === s) ? 1 / l.length : 0) - (H[k][s] || 0));
      for (const s in w) w[s] /= 1 + g; H[k] = w; S[k][key] = { net: (1 + g) * (1 - (k === "bench" ? 0 : t * COST)) - 1, gross: g, n: o.length };
    }
  }
  return S;
}
function st(r, b, from, to, f) { const k = Object.keys(r).filter((x) => x >= from && x < to), n = k.length; let v = 1, m = 1, p = 1, d = 0; const e = k.map((x) => { v *= 1 + r[x][f]; m *= 1 + b[x].gross; p = Math.max(p, v); d = Math.min(d, v / p - 1); return r[x][f] - b[x].gross; }); const mu = e.reduce((s, x) => s + x, 0) / n, sd = Math.sqrt(e.reduce((s, x) => s + (x - mu) ** 2, 0) / n), c = (x) => (x ** (12 / n) - 1) * 100, R = (x) => Math.round(x * 10) / 10; return { from: k[0], to: k[n - 1], cagr: R(c(v)), bench: R(c(m)), diff: R(c(v) - c(m)), t: R(mu / sd * Math.sqrt(n)), maxDD: R(d * 100) }; }
const out = []; console.log("annonces exploitables:", nev, "| dernière:", last.slice(0, 10));
for (const [n, l] of [["1000 au hasard", U.rand], ["234 grandes", U.big]]) { const S = run(l); const ks = Object.keys(S.bench); console.log(`\n${n} — titres éligibles: ${S.bench[ks[24]].n} → ${S.bench[ks.at(-1)].n}`);
  for (const k in pick) { const row = { list: n, name: k, train: st(S[k], S.bench, "2000", "2016-01", "net"), test: st(S[k], S.bench, "2016-01", "2100", "net"), trainGross: st(S[k], S.bench, "2000", "2016-01", "gross").diff, testGross: st(S[k], S.bench, "2016-01", "2100", "gross").diff }; out.push(row);
    const f = (x, g) => `${x.from}→${x.to} ${x.cagr}%/an vs ${x.bench} : écart ${x.diff} (t=${x.t}, sans frais ${g}) pire ${x.maxDD}%`; console.log(` ${k}\n   choix ${f(row.train, row.trainGross)}\n   vérif ${f(row.test, row.testGross)}`); } }
if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify({ generatedAt: new Date().toISOString(), events: nev, last, rows: out }, null, 1));
