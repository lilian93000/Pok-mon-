#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Injecte le module 5 (Vie et prévoyance) dans l'artefact AFA publié.

Ne réécrit rien : part de l'artefact en ligne tel quel, y ajoute les cinq
fichiers du module Vie, un périmètre d'examen « Vie », et met à jour le
sous-titre. Toute ancre manquante interrompt le script sans rien écrire.
"""
import io, sys, os

SRC = sys.argv[1]
DST = sys.argv[2]
JSDIR = sys.argv[3]

FICHIERS = [
    'data-module5-vie.js',
    'data-module5-risques.js',
    'data-module5-reseau.js',
    'data-module5-cours.js',
    'data-module5-cours-risques.js',
    'data-module5-apretenir.js',
    'data-module5-questions2.js',
]

html = io.open(SRC, encoding='utf-8').read()
avant = len(html)
patchs = []


def remplacer(nom, ancien, nouveau, attendu=1):
    global html
    n = html.count(ancien)
    if n != attendu:
        raise SystemExit("ANCRE « %s » : %d occurrence(s), %d attendue(s). Rien écrit." % (nom, n, attendu))
    html = html.replace(ancien, nouveau, attendu)
    patchs.append(nom)


# ---------------------------------------------------------------- 1. le module
bloc = []
for f in FICHIERS:
    chemin = os.path.join(JSDIR, f)
    if not os.path.exists(chemin):
        raise SystemExit("Fichier manquant : %s" % chemin)
    bloc.append("/* ===== js/%s ===== */\n%s" % (f, io.open(chemin, encoding='utf-8').read().rstrip('\n')))
bloc = "\n\n".join(bloc) + "\n\n\n"

remplacer(
    "module 5 injecté avant app.js",
    "/* ===== js/app.js ===== */",
    bloc + "/* ===== js/app.js ===== */",
)

# -------------------------------------------------- 2. périmètre d'examen Vie
remplacer(
    "périmètre d'examen Vie",
    """    { id: 'nonvie', label: 'Examen Non-vie', icon: '\U0001f697', sub: 'Véhicule, ménage, logement, entreprises…', desc: 'le module Assurances non-vie', mods: ['m4'] }
  ];""",
    """    { id: 'nonvie', label: 'Examen Non-vie', icon: '\U0001f697', sub: 'Véhicule, ménage, logement, entreprises…', desc: 'le module Assurances non-vie', mods: ['m4'] },
    { id: 'vie', label: 'Examen Vie', icon: '\U0001f49b', sub: 'AVS, AI, LPP, LAA, assurance vie…', desc: 'le module Vie et prévoyance', mods: ['m5'] }
  ];""",
)

# ------------------------------------------------------------- 3. sous-titre
# ------------------------------------- 3bis. garde-fou sur les « À retenir »
remplacer(
    "encadre A retenir rendu facultatif",
    """        ${body}
        <div class="keybox">
          <h4>\u00c0 retenir</h4>
          <ul>${c.keypoints.map(k => `<li>${esc(k)}</li>`).join('')}</ul>
        </div>
      </div>""",
    """        ${body}
        ${(c.keypoints || []).length ? `<div class="keybox">
          <h4>\u00c0 retenir</h4>
          <ul>${c.keypoints.map(k => `<li>${esc(k)}</li>`).join('')}</ul>
        </div>` : ''}
      </div>""",
)

remplacer(
    "sous-titre de l'en-tête",
    "<small>Entraînement — modules 1 à 4</small>",
    "<small>Entraînement — modules 1 à 5</small>",
)

io.open(DST, 'w', encoding='utf-8').write(html)
print("%d patch(s) appliqué(s) : %s" % (len(patchs), ", ".join(patchs)))
print("%d octets → %d octets (+%d)" % (avant, len(html), len(html) - avant))
