#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Prépare la version publique du site AFA à partir de la page publiée sur
claude.ai, en ajoutant un duel qui fonctionne sans compte.

Hors de claude.ai, `claude.use('db')` n'existe pas et l'onglet Duel affiche
un message d'indisponibilité. On lui substitue une base locale minimale qui
expose la même API que celle utilisée par le duel (collection/doc/get/set/
update/onSnapshot). La série de questions n'est plus stockée : elle est
DÉRIVÉE du code du duel, si bien que deux joueurs qui saisissent le même code
tirent exactement les mêmes questions sans rien partager.

Les scores, eux, s'échangent par un jeton que chacun colle chez l'autre.
Toute l'interface existante (classement, vainqueur, chronomètre) est réutilisée
telle quelle.
"""
import sys, io, re

SRC = '/home/user/Pok-mon-/afa/sauvegardes/artefact-publie-2026-12-02.html'
DST = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/-home-user-Pok-mon-/5242654d-2037-59f7-996f-ab41b7cb4398/scratchpad/afa-public.html'

s = io.open(SRC, encoding='utf-8').read()
n0 = len(s)
applied = []

def patch(old, new, label):
    global s
    if s.count(old) != 1:
        raise SystemExit('ANCRAGE RATÉ (%d occurrence(s)) : %s' % (s.count(old), label))
    s = s.replace(old, new, 1)
    applied.append(label)

# ─────────────────────────────────────────────────────────────────────────
# 1. Le moteur local, inséré juste avant l'objet Duel.
# ─────────────────────────────────────────────────────────────────────────
SHIM = r"""  /* =========================================================
     Duel hors claude.ai — base locale de substitution.

     Le stockage partagé de claude.ai n'existe pas sur un hébergement
     statique. On fournit au duel la même API en miniature : la série de
     questions est dérivée du code (graine déterministe), et les scores
     s'échangent par un jeton que les joueurs se transmettent.
     ========================================================= */
  function duelSeedFn(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    let a = (function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return (h ^= h >>> 16) >>> 0;
    })();
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Le premier caractère du code porte le périmètre et la longueur ;
  // les quatre suivants sont la graine de tirage.
  /* Nombre de variantes du premier caractère par combinaison périmètre/longueur.
     Il se déduit de l'alphabet et du nombre de périmètres : avec 32 caractères,
     deux périmètres laissaient 8 variantes, trois en laissent 5. Le calcul était
     figé à 8, si bien qu'un troisième périmètre sortait de l'alphabet et
     produisait un code invalide. */
  function duelComboSpan() {
    return Math.max(1, Math.floor(DUEL_CHARS.length / Math.max(1, EXAM_SCOPES.length * 2)));
  }
  function duelEncodeCode(scopeIdx, len) {
    const per = duelComboSpan();
    const combo = (scopeIdx * 2) + (len === 20 ? 1 : 0);
    const first = DUEL_CHARS[(combo * per) + Math.floor(Math.random() * per)];
    let rest = '';
    for (let i = 0; i < 4; i++) rest += DUEL_CHARS[Math.floor(Math.random() * DUEL_CHARS.length)];
    return first + rest;
  }
  function duelDecodeCode(code) {
    const c = String(code || '').toUpperCase();
    if (!/^[A-Z0-9]{5}$/.test(c)) return null;
    const i = DUEL_CHARS.indexOf(c.charAt(0));
    if (i < 0) return null;
    const combo = Math.floor(i / duelComboSpan());
    const scopeIdx = combo >> 1;
    const sc = EXAM_SCOPES[scopeIdx];
    if (!sc) return null;
    return { scope: sc.id, mods: sc.mods, len: (combo & 1) ? 20 : 10 };
  }
  function duelSeededQids(code, mods, len) {
    const pool = [];
    MODULES.filter(m => mods.indexOf(m.id) >= 0)
           .forEach(m => m.questions.forEach(q => pool.push(q.id)));
    pool.sort();                       // ordre identique partout
    const rnd = duelSeedFn('afa-duel-' + code);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    return pool.slice(0, len);
  }

  const DUEL_LKEY = 'afa_duel_local_';
  function duelLocalDb() {
    let cur = null;
    const subsMeta = [], subsPlayers = [];
    const readPlayers = (code) => {
      try { return JSON.parse(localStorage.getItem(DUEL_LKEY + code) || '{}') || {}; }
      catch (e) { return {}; }
    };
    const writePlayers = (code, p) => {
      try { localStorage.setItem(DUEL_LKEY + code, JSON.stringify(p)); } catch (e) {}
    };
    const ensure = (code) => {
      if (cur && cur.code === code) return cur;
      const dec = duelDecodeCode(code);
      if (!dec) { cur = null; return null; }
      cur = {
        code: code,
        meta: { code: code, scope: dec.scope, len: dec.len,
                qids: duelSeededQids(code, dec.mods, dec.len),
                hostUid: null, hostName: '', status: 'open', createdAt: Date.now() },
        players: readPlayers(code)
      };
      return cur;
    };
    const later = (fn) => setTimeout(fn, 0);
    const fireMeta = () => { if (cur) subsMeta.forEach(f => { try { f({ exists: true, data: () => cur.meta }); } catch (e) {} }); };
    const firePlayers = () => {
      if (!cur) return;
      const docs = Object.keys(cur.players).map(id => ({ id: id, data: () => cur.players[id] }));
      subsPlayers.forEach(f => { try { f({ docs: docs }); } catch (e) {} });
    };
    const playerRef = (code, uid) => ({
      get: () => {
        const c = ensure(code);
        const has = !!(c && c.players[uid]);
        return Promise.resolve({ exists: has, data: () => (c ? c.players[uid] : null) });
      },
      set: (data) => {
        const c = ensure(code); if (!c) return Promise.resolve();
        c.players[uid] = Object.assign({}, data);
        writePlayers(code, c.players); later(firePlayers);
        return Promise.resolve();
      },
      update: (data) => {
        const c = ensure(code); if (!c) return Promise.resolve();
        c.players[uid] = Object.assign({}, c.players[uid] || {}, data);
        writePlayers(code, c.players); later(firePlayers);
        return Promise.resolve();
      }
    });
    const duelRef = (code) => ({
      get: () => {
        const c = ensure(code);
        return Promise.resolve({ exists: !!c, data: () => (c ? c.meta : null) });
      },
      // Le périmètre, la longueur et la série viennent du code : ce que le
      // duel tente d'enregistrer ne peut pas les contredire.
      set: (data) => {
        const c = ensure(code); if (!c) return Promise.resolve();
        c.meta = Object.assign({}, c.meta, {
          hostUid: data && data.hostUid, hostName: (data && data.hostName) || '',
          status: (data && data.status) || 'open'
        });
        later(fireMeta);
        return Promise.resolve();
      },
      update: (data) => {
        const c = ensure(code); if (!c) return Promise.resolve();
        c.meta = Object.assign({}, c.meta, data || {});
        later(fireMeta);
        return Promise.resolve();
      },
      onSnapshot: (cb) => {
        subsMeta.push(cb); ensure(code); later(fireMeta);
        return () => { const i = subsMeta.indexOf(cb); if (i >= 0) subsMeta.splice(i, 1); };
      },
      collection: () => ({
        doc: (uid) => playerRef(code, uid),
        onSnapshot: (cb) => {
          subsPlayers.push(cb); ensure(code); later(firePlayers);
          return () => { const i = subsPlayers.indexOf(cb); if (i >= 0) subsPlayers.splice(i, 1); };
        }
      })
    });
    return { collection: () => ({ doc: (code) => duelRef(String(code || '').toUpperCase()) }) };
  }

  function duelLocalSetup() {
    if (Duel.db) return;
    let uid = '';
    try { uid = localStorage.getItem('afa_local_uid') || ''; } catch (e) {}
    if (!uid) {
      uid = 'u' + Math.random().toString(36).slice(2, 10);
      try { localStorage.setItem('afa_local_uid', uid); } catch (e) {}
    }
    Duel.db = duelLocalDb(); Duel.local = true; Duel.uid = uid;
    Duel.name = duelStoredNick();
    if (parseHash()[0] === 'duel') render();
  }

  // Jeton de résultat : ce que l'on s'envoie pour comparer les scores.
  function duelLocalToken() {
    const m = Duel.players[Duel.uid] || {};
    const p = { c: Duel.code, n: (duelNickValue() || 'Joueur').slice(0, 20),
                s: m.score || 0, a: m.answered || 0,
                t: Math.round((m.ms || 0) / 1000), f: !!m.finished };
    try { return btoa(unescape(encodeURIComponent(JSON.stringify(p)))).replace(/=+$/, ''); }
    catch (e) { return ''; }
  }
  function duelLocalApply(tok) {
    let p = null;
    const raw = String(tok || '').trim();
    if (!raw) return 'Colle d’abord le résultat de ton adversaire.';
    try { p = JSON.parse(decodeURIComponent(escape(atob(raw)))); } catch (e) { return 'Résultat illisible : recopie-le en entier.'; }
    if (!p || p.c !== Duel.code) return 'Ce résultat vient d’un autre duel que ' + (Duel.code || '') + '.';
    const id = 'adv-' + String(p.n || 'x').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12);
    if (id === 'adv-' || id.slice(4) === '') return 'Résultat illisible : pseudo manquant.';
    Duel.db.collection('duels').doc(Duel.code).collection('players').doc(id).set({
      uid: id, name: p.n || 'Adversaire', answered: p.a || 0, score: p.s || 0,
      results: [], finished: !!p.f, ms: (p.t || 0) * 1000, joinedAt: Date.now()
    });
    return '';
  }

"""

patch("  const Duel = { db: null, uid: null,",
      SHIM + "  const Duel = { db: null, uid: null,",
      "moteur local inséré")

# Duel porte désormais deux champs de plus.
patch("nickDraft: null, codeDraft: '', chain: Promise.resolve() };",
      "nickDraft: null, codeDraft: '', chain: Promise.resolve(), local: false, localErr: '' };",
      "champs local/localErr")

# ─────────────────────────────────────────────────────────────────────────
# 2. Démarrage : bascule en mode local quand claude.ai n'est pas là.
# ─────────────────────────────────────────────────────────────────────────
patch("      if (typeof claude === 'undefined' || !claude.use) return;\n"
      "      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);\n"
      "      if (!db || !user) return;\n"
      "      const uid = await user.id();\n"
      "      if (!uid) return;",
      "      if (typeof claude === 'undefined' || !claude.use) { duelLocalSetup(); return; }\n"
      "      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);\n"
      "      if (!db || !user) { duelLocalSetup(); return; }\n"
      "      const uid = await user.id();\n"
      "      if (!uid) { duelLocalSetup(); return; }",
      "bascule au démarrage")

# ─────────────────────────────────────────────────────────────────────────
# 3. Création : en mode local, le code encode périmètre et longueur.
# ─────────────────────────────────────────────────────────────────────────
patch("    const code = Array.from({ length: 5 }, () => DUEL_CHARS[Math.floor(Math.random() * DUEL_CHARS.length)]).join('');",
      "    const code = Duel.local\n"
      "      ? duelEncodeCode(Math.max(0, EXAM_SCOPES.indexOf(sc)), Duel.cLen)\n"
      "      : Array.from({ length: 5 }, () => DUEL_CHARS[Math.floor(Math.random() * DUEL_CHARS.length)]).join('');",
      "code déterministe à la création")

# ─────────────────────────────────────────────────────────────────────────
# 4. Salon : bloc d'échange des résultats en mode local.
# ─────────────────────────────────────────────────────────────────────────
LOBBY_ANCRE = ("      ${host && !live && !done && !started && arr.length >= 2 ? "
               "'<p class=\"muted small\" style=\"margin-top:.6rem\">« Lancer pour tous » fait démarrer "
               "tous les joueurs présents en même temps, avec un compte à rebours.</p>' : ''}`}\n    `;")

LOBBY_NEW = ("      ${host && !live && !done && !started && arr.length >= 2 ? "
             "'<p class=\"muted small\" style=\"margin-top:.6rem\">« Lancer pour tous » fait démarrer "
             "tous les joueurs présents en même temps, avec un compte à rebours.</p>' : ''}`}\n"
             "      ${Duel.local ? duelExchangeHtml(started || done) : ''}\n    `;")

patch(LOBBY_ANCRE, LOBBY_NEW, "bloc d'échange dans le salon")

# La fonction qui dessine ce bloc, posée juste avant viewDuelLobby.
EXCHANGE = r"""  function duelExchangeHtml(hasPlayed) {
    const tok = hasPlayed ? duelLocalToken() : '';
    return `
      <div class="card" style="margin-top:1.2rem">
        <h3>Comparer les scores</h3>
        <p class="muted small" style="margin-top:.2rem">Sur cette version du site, rien ne circule entre
           les joueurs&nbsp;: vos deux séries sont identiques parce qu’elles découlent du code
           <b>${esc(Duel.code || '')}</b>. Pour comparer, échangez vos résultats ci-dessous.</p>
        ${tok ? `<div style="margin:.9rem 0">
          <b>Ton résultat</b>
          <div class="row" style="gap:.6rem;margin-top:.4rem;align-items:center;flex-wrap:wrap">
            <input id="duelTok" readonly value="${esc(tok)}" style="padding:.6rem .9rem;border:2px solid var(--line);border-radius:12px;font:inherit;font-size:.85rem;flex:1;min-width:12rem;background:var(--card,#fff);color:inherit">
            <button class="btn ghost sm" id="duelTokCopy">Copier</button>
          </div>
          <p class="muted small" style="margin:.4rem 0 0">Envoie-le à ton adversaire.</p>
        </div>` : '<p class="muted small" style="margin:.9rem 0 0">Joue la série : ton résultat à envoyer apparaîtra ici.</p>'}
        <div style="margin-top:1rem">
          <b>Résultat de ton adversaire</b>
          <div class="row" style="gap:.6rem;margin-top:.4rem;align-items:center;flex-wrap:wrap">
            <input id="duelAdv" placeholder="Colle son résultat ici" style="padding:.6rem .9rem;border:2px solid var(--line);border-radius:12px;font:inherit;font-size:.85rem;flex:1;min-width:12rem;background:var(--card,#fff);color:inherit">
            <button class="btn primary sm" id="duelAdvOk">Ajouter</button>
          </div>
          ${Duel.localErr ? `<p class="small" style="color:var(--red);margin:.5rem 0 0">${esc(Duel.localErr)}</p>` : ''}
        </div>
      </div>`;
  }

"""
patch("  function viewDuelLobby(code) {", EXCHANGE + "  function viewDuelLobby(code) {",
      "fonction duelExchangeHtml")

# ─────────────────────────────────────────────────────────────────────────
# 5. Câblage des deux boutons de l'échange.
# ─────────────────────────────────────────────────────────────────────────
patch("      on('duelQuit', () => { duelLeave(); go('#/duel'); });",
      "      on('duelQuit', () => { duelLeave(); go('#/duel'); });\n"
      "      on('duelTokCopy', () => {\n"
      "        const f = $('duelTok'); if (!f) return;\n"
      "        try { navigator.clipboard.writeText(f.value); } catch (e) { f.select(); }\n"
      "        $('duelTokCopy').textContent = 'Copié ✓';\n"
      "      });\n"
      "      on('duelAdvOk', () => {\n"
      "        const f = $('duelAdv');\n"
      "        Duel.localErr = duelLocalApply(f ? f.value : '');\n"
      "        render();\n"
      "      });",
      "câblage de l'échange")

# ─────────────────────────────────────────────────────────────────────────
# 6. Le message « il faut être connecté » n'a plus lieu d'être : en mode
#    local la base existe toujours. On garde le garde-fou mais on explique.
# ─────────────────────────────────────────────────────────────────────────
patch("    <p class=\"muted\">Affronte quelqu’un sur la même série de questions. "
      "Seuls les scores du duel sont partagés, rien d’autre.</p>",
      "    <p class=\"muted\">Affronte quelqu’un sur la même série de questions. "
      "Seuls les scores du duel sont partagés, rien d’autre.</p>\n"
      "      ${Duel.local ? '<p class=\"muted small\">Sur cette version publique, aucun compte n’est "
      "nécessaire&nbsp;: le code suffit à tirer la même série chez les deux joueurs, et vous échangez "
      "vos résultats à la fin.</p>' : ''}",
      "note du mode local")

io.open(DST, 'w', encoding='utf-8').write(s)
print('correctifs appliqués :')
for a in applied:
    print('  ✓', a)
print('taille : %d → %d octets (+%d)' % (n0, len(s), len(s) - n0))
print('écrit  :', DST)

# ─────────────────────────────────────────────────────────────────────────
# 7. Sélection des questions : au plus trois anciennes erreurs par série,
#    priorité aux questions jamais vues, et reprise étalée des acquises.
# ─────────────────────────────────────────────────────────────────────────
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
      "commentaire et plafond d'erreurs")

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
      "sélection : 3 erreurs max, reprises étalées")

# Horodatage de chaque réponse, pour servir les acquises les plus anciennes.
patch("""      s.seen++;
      ok ? s.ok++ : s.ko++;
      s.last = ok;""",
"""      s.seen++;
      ok ? s.ok++ : s.ko++;
      s.last = ok;
      s.at = Date.now();""",
      "horodatage des réponses")

io.open(DST, 'w', encoding='utf-8').write(s)
print('taille finale : %d octets' % len(s))
