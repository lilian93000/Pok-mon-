#!/usr/bin/env python3
"""Seuil de l'examen à 60 % et plafond d'erreurs dans tous les quiz.

S'applique APRÈS patch-public-v58.py, sur la version publique (v60 ou suivante) :

    python3 patch-public-v61.py  SRC  DST

- Seuil : il était passé à 60 % le 12/12/2026, mais la chaîne de fabrication
  part d'une sauvegarde à 70 %, si bien que la correction a été perdue dès la
  v58. Tant que la base n'est pas remplacée, ce script reste nécessaire.
- Sélection : « Questions difficiles » et « Questions officielles myVBV »
  passaient allWeak = true, donc toutes les erreurs d'abord, sans plafond.
  Elles suivent désormais la règle commune (3 erreurs sur 10 au plus tant qu'il
  reste des questions jamais vues). « Reprise des erreurs » ne change pas.

S'arrête sans rien écrire si une ancre manque ou n'est pas unique.
"""
import sys

CORRECTIFS = [
    ("seuil de l'examen",
     "const EXAM = { count: 40, minutes: 45, pass: 70 };",
     "const EXAM = { count: 40, minutes: 45, pass: 60 };"),
    ("questions difficiles",
     "title: 'Questions difficiles · ' + sub, questions: pickQuestions(qs, quizLen, true)",
     "title: 'Questions difficiles · ' + sub, questions: pickQuestions(qs, quizLen)"),
    ("questions officielles",
     "title: 'Questions officielles myVBV · ' + sub, questions: pickQuestions(qs, quizLen, true)",
     "title: 'Questions officielles myVBV · ' + sub, questions: pickQuestions(qs, quizLen)"),
    ("texte d'aide",
     "Les questions ratées puis les questions jamais vues sont tirées en priorité.",
     "Les questions jamais vues sont tirées en priorité, avec quelques anciennes erreurs."),
]

src, dst = sys.argv[1:3]
page = open(src, encoding="utf-8", newline="").read()
for nom, avant, apres in CORRECTIFS:
    n = page.count(avant)
    if n != 1:
        sys.exit(f"Ancre « {nom} » trouvée {n} fois : rien n'est écrit.")
    page = page.replace(avant, apres)
open(dst, "w", encoding="utf-8", newline="").write(page)
print(f"{len(CORRECTIFS)} correctifs appliqués")
