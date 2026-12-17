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

CSS_SECTIONS = '\n/* ——— Cours : sections repliables ———\n   Deux niveaux reposent sur details/summary. Sur la page Cours, les grands\n   thèmes — Industrie, Droit, Compliance, Non-vie, Vie — se déroulent sur\n   leurs thèmes numérotés. Dans un chapitre, chaque section se déroule à son\n   tour : sans cela, quarante sections font une page illisible. */\n.secbar { margin: 0 0 .9rem; }\ndetails.sec { border-top: 1px solid var(--line); }\ndetails.sec:first-of-type { border-top: 0; }\ndetails.sec > summary {\n  list-style: none; cursor: pointer;\n  display: flex; gap: .7rem; align-items: baseline;\n  padding: .85rem 0; font-weight: 640; font-size: 1.05rem; line-height: 1.35;\n}\ndetails.sec > summary::-webkit-details-marker { display: none; }\ndetails.sec > summary::after {\n  content: "›"; margin-left: auto; flex: none;\n  color: var(--ink-3); font-size: 1.3rem; line-height: 1;\n  transform: rotate(90deg); transform-origin: center;\n  transition: transform .15s;\n}\ndetails.sec[open] > summary::after { transform: rotate(-90deg); }\ndetails.sec > summary:hover .sect { color: var(--accent); }\n.secn {\n  flex: none; min-width: 1.75rem; height: 1.75rem; padding: 0 .4rem;\n  border-radius: 7px; background: var(--bg-soft); color: var(--ink-2);\n  font-size: .78rem; font-weight: 700;\n  display: inline-flex; align-items: center; justify-content: center;\n  align-self: flex-start;\n}\n.secbody { padding-bottom: .4rem; }\n.secbody > :first-child { margin-top: 0; }\n.secbody > :last-child { margin-bottom: .8rem; }\n.lesson details.sec h3 { border-top: 0; padding-top: 0; margin-top: 1.2rem; }\n\n/* Les grands thèmes de la page Cours : une carte par thème. */\ndetails.sec.theme {\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: var(--radius); box-shadow: var(--shadow);\n  margin-bottom: .7rem; padding: 0 clamp(.9rem, 2vw, 1.3rem);\n}\ndetails.sec.theme > summary { padding: 1.05rem 0; align-items: center; }\ndetails.sec.theme[open] > summary { border-bottom: 1px solid var(--line); }\n.thicon {\n  flex: none; width: 44px; height: 44px; border-radius: 12px;\n  background: var(--bg-soft); display: grid; place-items: center; font-size: 1.35rem;\n}\n.tht { display: flex; flex-direction: column; gap: .1rem; min-width: 0; }\n.tht .sect { font-size: 1.15rem; font-weight: 700; }\n.thsub { font-weight: 500; }\ndetails.sec.theme .chaplist { padding: .9rem 0 1.1rem; }\n'

GRANDS_THEMES_AVANT = r"""  function viewCoursIndex() {
    return `
      <h1>Cours</h1>
      <p class="muted">Fiches synthétiques par chapitre, avec les points à retenir et les renvois aux articles de loi.</p>
      ${MODULES.map(m => `
        <h2 style="margin-top:2rem">${m.icon} ${esc(m.title)}</h2>
        <div class="chaplist">
          ${m.chapters.map((c, i) => `
            <a class="chapitem" href="#/cours/${m.id}/${c.id}">
              <span class="num">${i + 1}</span>
              <span>
                <span class="t">${esc(c.title)} ${Store.isRead(m.id, c.id) ? '<span class="tag green">lu</span>' : ''}</span><br>
                <span class="d">${esc(c.resume)}</span>
              </span>
            </a>`).join('')}
        </div>
      `).join('')}
    `;
  }"""

GRANDS_THEMES_APRES = r"""  function viewCoursIndex() {
    // La page s'ouvre sur les grands thèmes — Industrie, Droit, Compliance,
    // Non-vie, Vie. Chacun se déroule au clic sur ses thèmes numérotés.
    // Tout afficher d'un bloc donnait une liste de plus de cinquante entrées.
    return `
      <h1>Cours</h1>
      <p class="muted">Fiches synthétiques par chapitre, avec les points à retenir et les renvois aux articles de loi.</p>
      <div class="row secbar">
        <span class="muted small">${MODULES.length} grands thèmes</span>
        <span class="spacer"></span>
        <button class="btn ghost sm" id="secAll">Tout déplier</button>
        <button class="btn ghost sm" id="secNone">Tout replier</button>
      </div>
      ${MODULES.map((m, k) => {
        const lus = m.chapters.filter(c => Store.isRead(m.id, c.id)).length;
        return `
        <details class="sec theme"${k === 0 ? ' open' : ''}>
          <summary>
            <span class="thicon">${m.icon}</span>
            <span class="tht">
              <span class="sect">${esc(m.title)}</span>
              <span class="thsub muted small">${m.chapters.length} thèmes · ${m.questions.length} questions${lus ? ' · ' + lus + ' lu' + (lus > 1 ? 's' : '') : ''}</span>
            </span>
          </summary>
          <div class="chaplist">
            ${m.chapters.map((c, i) => `
              <a class="chapitem" href="#/cours/${m.id}/${c.id}">
                <span class="num">${i + 1}</span>
                <span>
                  <span class="t">${esc(c.title)} ${Store.isRead(m.id, c.id) ? '<span class="tag green">lu</span>' : ''}</span><br>
                  <span class="d">${esc(c.resume)}</span>
                </span>
              </a>`).join('')}
          </div>
        </details>`;
      }).join('')}
    `;
  }"""

CORPS_AVANT = r"""    // Les tableaux sont enveloppés pour rester lisibles sur mobile
    const body = c.sections.map(s => `
      <h3>${esc(s.h)}</h3>
      ${s.html.replace(/<table class="tbl">/g, '<div class="tbl-wrap"><table class="tbl">')
              .replace(/<\/table>/g, '</table></div>')}
    `).join('');"""

CORPS_APRES = r"""    // Chaque section est repliée : on voit d'abord la liste des titres, et le
    // texte se déroule au clic. Un chapitre de quarante sections reste ainsi
    // lisible d'un coup d'œil. Les tableaux sont enveloppés pour le mobile.
    const body = c.sections.map((s, k) => `
      <details class="sec"${k === 0 ? ' open' : ''}>
        <summary><span class="secn">${k + 1}</span><span class="sect">${esc(s.h)}</span></summary>
        <div class="secbody">${s.html.replace(/<table class="tbl">/g, '<div class="tbl-wrap"><table class="tbl">')
              .replace(/<\/table>/g, '</table></div>')}</div>
      </details>
    `).join('');"""

BARRE_AVANT = r"""      <h1>${esc(c.title)}</h1>
      <div class="card lesson">
        ${body}"""

BARRE_APRES = r"""      <h1>${esc(c.title)}</h1>
      ${c.sections.length > 1 ? `<div class="row secbar">
        <span class="muted small">${c.sections.length} sections</span>
        <span class="spacer"></span>
        <button class="btn ghost sm" id="secAll">Tout déplier</button>
        <button class="btn ghost sm" id="secNone">Tout replier</button>
      </div>` : ''}
      <div class="card lesson">
        ${body}"""

CABLAGE_AVANT = r"""  function wire(route) {
    if (route[0] === 'session' && session && !session.done) wireSession();"""

CABLAGE_APRES = r"""  function wire(route) {
    if (route[0] === 'cours') {
      const toutesSections = (ouvert) => document.querySelectorAll('details.sec')
        .forEach(d => { d.open = ouvert; });
      const bTout = document.getElementById('secAll');
      if (bTout) bTout.onclick = () => toutesSections(true);
      const bRien = document.getElementById('secNone');
      if (bRien) bRien.onclick = () => toutesSections(false);
    }
    if (route[0] === 'session' && session && !session.done) wireSession();"""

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


# ------------------------------------------------- 7. cours : deux niveaux repliables
# La page Cours alignait les cinquante et quelques chapitres des cinq modules
# d'un seul tenant, et un chapitre de quarante sections faisait une page
# interminable. On replie les deux niveaux : la page s'ouvre sur les grands
# thèmes, qui se déroulent sur leurs thèmes numérotés, et dans un chapitre
# chaque section se déroule à son tour.

remplacer(
    "feuille de style des sections repliables",
    ".lesson li { margin-bottom: .35em; }\n",
    ".lesson li { margin-bottom: .35em; }\n" + CSS_SECTIONS,
)

remplacer(
    "cours : grands thèmes repliables",
    GRANDS_THEMES_AVANT,
    GRANDS_THEMES_APRES,
)

remplacer(
    "cours : corps en sections repliables",
    CORPS_AVANT,
    CORPS_APRES,
)

remplacer(
    "cours : barre tout déplier / tout replier",
    BARRE_AVANT,
    BARRE_APRES,
)

remplacer(
    "cours : câblage des deux boutons",
    CABLAGE_AVANT,
    CABLAGE_APRES,
)

io.open(DST, 'w', encoding='utf-8').write(html)
print("%d patch(s) appliqué(s) : %s" % (len(patchs), ", ".join(patchs)))
print("%d octets → %d octets (+%d)" % (avant, len(html), len(html) - avant))
