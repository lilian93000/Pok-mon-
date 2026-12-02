#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Applique à l'artefact claude.ai la seule correction de la sélection des
questions. On ne touche PAS au duel : sur claude.ai le stockage partagé
répond, le duel y fonctionne déjà, et la base locale de substitution
n'aurait aucune raison d'être.

Reprend mot pour mot les correctifs 7 de patch-public.py, pour que les deux
versions se comportent de la même façon.
"""
import sys, io

SRC = '/tmp/claude-0/-home-user-Pok-mon-/5242654d-2037-59f7-996f-ab41b7cb4398/scratchpad/artefact-actuel/index.html'
DST = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/-home-user-Pok-mon-/5242654d-2037-59f7-996f-ab41b7cb4398/scratchpad/artefact-corrige.html'

s = io.open(SRC, encoding='utf-8').read()
n0 = len(s)
faits = []

def patch(old, new, label):
    global s
    if s.count(old) != 1:
        raise SystemExit('ANCRAGE RATÉ (%d occurrence(s)) : %s' % (s.count(old), label))
    s = s.replace(old, new, 1)
    faits.append(label)

patch("""  /* Sélectionne n questions dans un lot. Parmi les questions ratées, seules
     20 % (arrondi au supérieur) reviennent dans la série ; le reste de la série
     est complété par les questions jamais vues, puis par les déjà connues.
     allWeak = true : reprise des erreurs, toutes les ratées sont éligibles.
     n <= 0 = tout le lot. */""",
"""  /* Sélectionne n questions dans un lot. Les anciennes erreurs n'occupent
     qu'une fraction de la demande — trois sur une série de dix — et tout le
     reste est pris parmi les questions jamais vues.

     Une question DÉJÀ RÉUSSIE ne revient qu'en tout dernier recours : après
     les questions neuves et après les erreurs encore en souffrance. Et quand
     il faut bien en reprendre, la moins servie passe la première, pour ne pas
     tourner en boucle sur les mêmes.

     La part est proportionnelle, et non un nombre fixe, parce que le quiz
     mixte appelle cette fonction une fois par module : un plafond absolu s'y
     appliquerait autant de fois qu'il y a de modules.

     allWeak = true : reprise des erreurs, toutes les ratées sont éligibles.
     n <= 0 = tout le lot. */
  const PART_ERREURS = 0.3;""",
      "commentaire et part d'erreurs")

patch("""    const w = shuffle(weak);
    const k = Math.min(Math.ceil(weak.length * 0.2), n);
    const out = w.slice(0, k)
      .concat(shuffle(unseen), shuffle(known), w.slice(k))
      .slice(0, n);
    return shuffle(out);""",
"""    // Du moins servi au plus servi ; à égalité une erreur passe avant une
    // réussite, puis le plus anciennement vu. Le tri étant stable, le hasard
    // ne départage que les parfaits ex æquo.
    const parServi = (a, b) => {
      const sa = Store.stat(a.id), sb = Store.stat(b.id);
      return (sa.seen - sb.seen)
          || ((sa.last === false ? 0 : 1) - (sb.last === false ? 0 : 1))
          || ((sa.at || 0) - (sb.at || 0));
    };
    const w = shuffle(weak).sort(parServi);
    // Quelques erreurs sont réinjectées en tête — mais seulement tant qu'il
    // reste du neuf à servir. Une fois le lot épuisé, les forcer reviendrait
    // à ressasser les mêmes à chaque série : on laisse alors le classement
    // par nombre de passages répartir équitablement.
    const k = unseen.length
      ? Math.min(w.length, Math.max(1, Math.round(n * PART_ERREURS)), n)
      : 0;
    // Ordre de service : ces quelques erreurs, puis TOUT ce qui n'a jamais été
    // vu, et enfin le reste du moins servi au plus servi. Une question déjà
    // réussie ne revient donc qu'à court de neuf et d'erreurs en souffrance.
    const reste = shuffle(known.concat(w.slice(k))).sort(parServi);
    const out = w.slice(0, k)
      .concat(shuffle(unseen), reste)
      .slice(0, n);
    return shuffle(out);""",
      "ordre de sélection")

patch("""      s.seen++;
      ok ? s.ok++ : s.ko++;
      s.last = ok;""",
"""      s.seen++;
      ok ? s.ok++ : s.ko++;
      s.last = ok;
      s.at = Date.now();""",
      "horodatage des réponses")

io.open(DST, 'w', encoding='utf-8').write(s)
print('correctifs appliqués :')
for f in faits:
    print('  ✓', f)
print('taille : %d → %d octets (+%d)' % (n0, len(s), len(s) - n0))
print('écrit  :', DST)
