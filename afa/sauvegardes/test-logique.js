// Vérifie la logique de sélection hors navigateur, sur des cas contrôlés.
// On rejoue la fonction telle qu'elle est dans le fichier publié, avec un
// faux Store, et on compte ce qu'elle sert.
const fs = require('fs');

const PART_ERREURS = 0.3;
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

let STATS = {};
const Store = { stat: (id) => STATS[id] || { seen: 0, ok: 0, ko: 0, last: null } };

const src = fs.readFileSync(__dirname + '/pick.extrait.js', 'utf8');
const pickQuestions = new Function('shuffle', 'Store', 'PART_ERREURS',
  src + '; return pickQuestions;')(shuffle, Store, PART_ERREURS);

function scenario(nom, nbReussies, nbRatees, nbNeuves, n, attendu) {
  const pool = [];
  STATS = {};
  for (let i = 0; i < nbReussies; i++) { const id = 'R' + i; pool.push({ id }); STATS[id] = { seen: 1, ok: 1, ko: 0, last: true }; }
  for (let i = 0; i < nbRatees; i++)   { const id = 'E' + i; pool.push({ id }); STATS[id] = { seen: 1, ok: 0, ko: 1, last: false }; }
  for (let i = 0; i < nbNeuves; i++)   { const id = 'N' + i; pool.push({ id }); }

  // 200 tirages pour lisser le hasard
  let pireReussies = 0, totalReussies = 0, totalErreurs = 0;
  for (let t = 0; t < 200; t++) {
    const out = pickQuestions(shuffle(pool), n, false);
    const r = out.filter(q => q.id[0] === 'R').length;
    const e = out.filter(q => q.id[0] === 'E').length;
    pireReussies = Math.max(pireReussies, r);
    totalReussies += r; totalErreurs += e;
  }
  const moyR = (totalReussies / 200).toFixed(1), moyE = (totalErreurs / 200).toFixed(1);
  const ok = attendu(pireReussies, totalErreurs / 200);
  console.log((ok ? '✅ ' : '❌ ') + nom);
  console.log('   banque : ' + nbReussies + ' réussies, ' + nbRatees + ' ratées, ' + nbNeuves + ' neuves · série de ' + n);
  console.log('   déjà réussies servies : ' + moyR + ' en moyenne, ' + pireReussies + ' au pire');
  console.log('   anciennes erreurs     : ' + moyE + ' en moyenne');
  return ok;
}

let tout = true;
console.log('\n— Cas 1 : il reste des questions neuves —');
tout &= scenario('Aucune question déjà réussie n’est resservie', 300, 300, 300, 10,
  (pire) => pire === 0);

console.log('\n— Cas 2 : plus de neuves, mais des erreurs en souffrance —');
tout &= scenario('Les erreurs passent avant les réussies', 300, 300, 0, 10,
  (pire) => pire === 0);

console.log('\n— Cas 3 : tout est réussi sauf trois erreurs —');
tout &= scenario('Les réussies ne comblent que le reste', 300, 3, 0, 10,
  (pire, moyE) => pire === 7 && moyE === 3);

console.log('\n— Cas 4 : plafond des erreurs tant qu’il y a du neuf —');
tout &= scenario('Trois erreurs sur une série de dix', 0, 300, 300, 10,
  (pire, moyE) => Math.abs(moyE - 3) < 0.001);

console.log('\n' + (tout ? '✅ la sélection se comporte comme voulu' : '❌ comportement inattendu'));
process.exit(tout ? 0 : 1);
