#!/usr/bin/env node
/* Relecture honnête : rejoue bot-core sur les picks réellement publiés jour par
   jour (historique Git). Signal du jour J exécuté au cours du jour J+1.
   Usage : node bot-replay.js days.json [sortie.json] */
"use strict";
const fs = require("fs"), path = require("path");
const Core = require("./bot-core.js");
const days = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const track = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "track.json"), "utf8"));
// Indice S&P 500 relatif, déduit de track.json (rendement du marché de chaque date à aujourd'hui)
const mk = {}; for (const p of track.picks) if (p.mktRet != null) mk[p.date] = 100 / (1 + p.mktRet / 100);
let st = null, prev = null, n = 0;
for (const d of days) {
  const b = mk[d.t.slice(0, 10)] ?? null;
  if (prev && prev.c.length) {
    if (!st) st = Core.newState(d.t, b);
    Core.step(st, { now: d.t, prices: d.px, candidates: prev.c, regimeUp: !!prev.up, benchPrice: b }); n++;
  }
  prev = d;
}
const out = { from: st.startedAt, to: st.updatedAt, days: n, ...Core.summary(st) };
console.log(out);
console.log(st.trades.map((t) => `${t.closedAt.slice(0, 10)} ${t.symbol} ${t.kind} ${t.pct}% ${t.reason}`).join("\n"));
console.log("ouvertes:", st.positions.map((p) => `${p.symbol} ${((p.last / p.entry - 1) * 100).toFixed(1)}%${p.frozen ? " GELÉ" : ""}`).join(", "));
if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ ...out, equity: st.equity.map(({ t, v, b }) => ({ t, v, b })) }));
