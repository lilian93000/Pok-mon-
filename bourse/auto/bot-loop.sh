#!/usr/bin/env bash
# Oracle Bot — reste actif pendant toute la séance de Wall Street.
# Un contrôle toutes les 5 minutes ; enregistrement à chaque achat ou vente, sinon toutes les 10 minutes.
# GitHub limite un travail à 6 h : après 5 h 30, le bot se relance lui-même si la séance continue.
set -u
BRANCH="${GITHUB_REF_NAME:?}"; TICK="${TICK:-300}"; SAVE="${SAVE:-540}"; MAX="${MAX:-19800}"
# Sécurité : hors GitHub Actions, refuse de tourner sur le vrai dépôt.
if [ -z "${GITHUB_ACTIONS:-}" ] && ! [ -d "$(git remote get-url origin)" ]; then echo "Essai refusé : ce n'est pas une copie locale."; exit 2; fi
DIR="$(cd "$(dirname "$0")" && pwd)"; DATA="$DIR/../data"

field() { node -e 'const d=JSON.parse(require("fs").readFileSync(process.argv[1]));console.log(process.argv[2]=="open"?d.open:d.state.positions.length+"/"+d.state.trades.length)' "$DATA/$1" "$2" 2>/dev/null; }
orders() { for f in bot.json bot-momentum.json bot-surprise.json; do field "$f" n; done | tr '\n' ' '; }
sync() { git pull -q --rebase --autostash origin "$BRANCH" || { git rebase --abort 2>/dev/null; return 1; }; }

save() {
  git add "$DATA"/bot*.json
  git diff --cached --quiet || git commit -qm "🤖 Bot $(date -u +'%Y-%m-%d %H:%M')"
  for _ in 1 2 3; do sync && git push -q origin "HEAD:$BRANCH" && { saved=$SECONDS; return 0; }; sleep 5; done
  echo "Enregistrement reporté au prochain contrôle."; return 1
}

main() {
  local saved=-99999 closed=0 before after ny day t0 rest ok
  while :; do
    t0=$SECONDS; ny=$((10#$(TZ=America/New_York date +%H%M))); day=$(TZ=America/New_York date +%u)
    [ -n "${FAKE_NY:-}" ] && ny=$FAKE_NY
    if [ "$day" -le 5 ] && [ "$ny" -lt 930 ]; then # avant l'ouverture : on attend, sans rien consulter
      if [ $((SECONDS + 60)) -ge "$MAX" ]; then relaunch; return 0; fi
      sleep 60; continue
    fi
    sync || echo "Synchronisation impossible, on continue avec les données locales."
    before=$(orders)
    ok=1; timeout 280 node "$DIR/bot.js" || ok=0
    timeout 280 node "$DIR/bot-momentum.js" || echo "Portefeuilles mensuels : échec, nouvel essai au prochain contrôle."
    after=$(orders)
    if [ "$ok" = 1 ] && [ "$(field bot.json open)" = true ]; then closed=0; else closed=$((closed + 1)); fi
    # Fermeture, week-end, ou trois contrôles de suite sans séance (jour férié, fermeture avancée).
    if [ "$day" -gt 5 ] || [ "$ny" -ge 1600 ] || [ "$closed" -ge 3 ]; then save; echo "Séance terminée."; return 0; fi
    if [ "$before" != "$after" ] || [ $((SECONDS - saved)) -ge "$SAVE" ]; then save; fi
    if [ $((SECONDS + TICK)) -ge "$MAX" ]; then save; relaunch; return 0; fi
    rest=$((TICK - (SECONDS - t0))); [ "$rest" -gt 0 ] && sleep "$rest"
  done
}

relaunch() { echo "Relais : le bot se relance."; gh workflow run oracle-bot.yml --ref "$BRANCH" || gh api -X POST "repos/$GITHUB_REPOSITORY/actions/workflows/oracle-bot.yml/dispatches" -f ref="$BRANCH"; }

main; exit $?
