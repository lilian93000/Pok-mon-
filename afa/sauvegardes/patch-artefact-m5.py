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
    'data-module5-questions3.js',
    'data-module5-questions4.js',
    'data-module5-questions5.js',
    'data-module5-questions6.js',
    'data-module5-questions7.js',
    'data-module5-oral.js',
    'data-module5-oral-questions.js',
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

# ------------------------------------------- 4. bandeau d'echeance retire
remplacer(
    "bandeau d'echeance supprime",
    """<div class="deadline" id="deadline" role="status">
  <span>\U0001f3af <b>Examen AFA \u00e0 passer avant le 14 d\u00e9cembre 2026</b></span>
  <span class="dl-count" id="dlCount"></span>
</div>
<script>
(function(){
  try {
    var end = new Date(2026, 11, 14, 0, 0, 0);
    var now = new Date();
    var d = Math.ceil((end - now) / 86400000);
    var el = document.getElementById('dlCount');
    el.textContent = d > 1 ? 'Plus que ' + d + ' jours' : d === 1 ? 'Dernier jour !' : '\u00c9ch\u00e9ance d\u00e9pass\u00e9e';
  } catch (e) {}
})();
</script>

""",
    "",
)

# ----------------------------------------------------- 5. pied de page a jour
remplacer(
    "pied de page : annees 2026 et 2027",
    """  <p>Support d'entra\u00eenement non officiel, \u00e0 but p\u00e9dagogique. Les valeurs chiffr\u00e9es (rentes, seuils, plafonds)
     correspondent \u00e0 l'ann\u00e9e&nbsp;2026 et doivent \u00eatre v\u00e9rifi\u00e9es pour l'ann\u00e9e de votre examen.
     Seuls les textes l\u00e9gaux publi\u00e9s font foi.</p>""",
    """  <p>Support d'entra\u00eenement non officiel, \u00e0 but p\u00e9dagogique. Les valeurs chiffr\u00e9es (rentes, seuils, plafonds)
     sont celles de&nbsp;<b>2026</b> pour les modules de base et de&nbsp;<b>2027</b> pour le module Vie et
     pr\u00e9voyance&nbsp;; v\u00e9rifiez-les pour l'ann\u00e9e de votre examen. Seuls les textes l\u00e9gaux publi\u00e9s font foi.</p>""",
)

io.open(DST, 'w', encoding='utf-8').write(html)
print("%d patch(s) appliqué(s) : %s" % (len(patchs), ", ".join(patchs)))
print("%d octets → %d octets (+%d)" % (avant, len(html), len(html) - avant))
