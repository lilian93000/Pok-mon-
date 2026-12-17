/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Questions, deuxième série

   Couvre le cours reconstruit des chapitres c2 à c6 : 1er pilier,
   chômage et APG, prévoyance professionnelle, LAA, assurance vie.
   Montants valables dès le 1er janvier 2027.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const q = (o) => Object.assign({ lvl: 'off' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ═════════ c2 — 1er pilier : cotisations ═════════ */
    q({
      id: 'v220', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, obligation de cotiser',
      q: "À partir de quand chacune de ces personnes doit-elle cotiser à l'AVS ?",
      cols: ['Dès le 1er janvier suivant ses 17 ans', 'Dès le 1er janvier suivant ses 20 ans', 'Elle ne cotise pas encore'],
      rows: [
        "Un apprenti de 18 ans qui touche un salaire",
        "Une étudiante de 22 ans sans activité lucrative",
        "Un lycéen de 16 ans sans emploi",
        "Un étudiant de 19 ans qui travaille le samedi"
      ],
      answer: [0, 1, 2, 0],
      explain: "Deux charnières seulement. Dès l'année qui suit le 17e anniversaire, l'obligation ne frappe que ceux qui exercent une activité lucrative, principale ou accessoire. Dès l'année qui suit le 20e, elle frappe tout le monde, actifs comme non-actifs. Avant 17 ans, personne ne cotise."
    }),
    q({
      id: 'v221', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, taux de cotisation',
      q: "Quel est le taux global des cotisations AVS, AI et APG prélevées sur le salaire en 2027 ?",
      choices: ["10,6 %, soit 5,3 % pour chacune des parties", "8,7 %, soit 4,35 % pour chacune", "12,8 %, soit 6,4 % pour chacune", "5,3 % à la charge du seul travailleur"],
      answer: [0],
      explain: "AVS 8,70 %, AI 1,40 %, APG 0,50 % : le bloc fait 10,6 %, partagé par moitié entre l'employeur et le travailleur. Un contrôle simple : un salaire de 76 000 fr. produit 8 056 fr. de cotisations totales."
    }),
    q({
      id: 'v222', chap: 'c2', type: 'single', pts: 1, cx: 'Simple',
      theme: 'AVS, frais d\'administration',
      q: "Qui supporte les frais d'administration des caisses de compensation, et jusqu'à quel plafond ?",
      choices: [
        "Les employeurs, au maximum 5 % de la somme des cotisations AVS/AI/APG",
        "Les travailleurs, au maximum 5 % de leur part",
        "La Confédération, sans plafond",
        "Les employeurs et les travailleurs par moitié, au maximum 10 %"
      ],
      answer: [0],
      explain: "Les frais sont facturés aux employeurs seuls et varient selon la caisse, sans jamais dépasser 5 % de la somme des cotisations — part employeur et part travailleur réunies. Pour 19 825 fr. de cotisations, cela fait au plus 991,25 fr."
    }),
    q({
      id: 'v223', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, cotisations des indépendants',
      q: "Les cotisations des indépendants : vrai ou faux ?",
      cols: VF,
      rows: [
        "Ils versent la totalité des cotisations, sans part patronale.",
        "Le taux dépend du revenu net soumis à cotisation.",
        "Au-delà de 61 500 fr. de revenu, le taux fixe est de 10 %.",
        "Le barème est progressif : plus le revenu est faible, plus le taux est élevé."
      ],
      answer: [0, 0, 0, 1],
      explain: "Le barème est au contraire dégressif : le taux baisse avec le revenu, de 10 % au-dessus de 61 500 fr. jusqu'à la cotisation minimale de 541 fr. en dessous de 10 300 fr. Les deux bornes à retenir sont 10 300 et 61 500."
    }),
    q({
      id: 'v224', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Dulac est invalide. Il perçoit une rente AI de 21 600 fr. et une rente de l'assurance-accidents de 21 240 fr. par an. Sa déclaration fiscale fait état d'une fortune de 55 000 fr.",
      theme: 'AVS, fortune fictive',
      q: "Quelle est sa fortune fictive déterminante pour la cotisation des personnes sans activité lucrative ?",
      choices: [
        "479 800 fr.",
        "911 800 fr.",
        "55 000 fr.",
        "910 000 fr."
      ],
      answer: [0],
      explain: "Fortune fictive = fortune + 20 × le revenu annuel sous forme de rentes. Mais les rentes AI n'entrent pas dans le calcul, pas plus que les PC ni les prestations transitoires. On ne retient donc que la rente AA : 55 000 + (20 × 21 240) = 479 800 fr."
    }),
    q({
      id: 'v225', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, conjoint au foyer',
      q: "À quelle condition le conjoint sans activité lucrative est-il libéré de l'obligation de cotiser en 2027 ?",
      choices: [
        "Si son partenaire verse plus de 1 082 fr. de cotisations AVS par an",
        "Si son partenaire verse plus de 541 fr. de cotisations AVS par an",
        "Si le couple est marié depuis plus de cinq ans",
        "Il n'est jamais libéré : il paie toujours la cotisation minimale"
      ],
      answer: [0],
      explain: "Il faut le double de la cotisation minimale des personnes sans activité lucrative, soit 2 × 541 = 1 082 fr. par année. Mme Vuillaume, qui gagne 76 000 fr., verse largement au-delà : son mari au foyer ne doit rien."
    }),

    /* ═════════ c2 — 1er pilier : rentes ═════════ */
    q({
      id: 'v226', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS, combler une lacune de cotisations',
      q: "Quels moyens permettent de combler une lacune de cotisations AVS ?",
      choices: [
        "Faire valoir les cotisations versées entre 18 et 20 ans, jusqu'à trois années",
        "Les mois d'appoint, pour les lacunes antérieures au 1er janvier 1979",
        "Le rattrapage des cotisations dues des cinq dernières années",
        "Le rachat libre de n'importe quelle année manquante",
        "Le versement d'une prime unique à la caisse de compensation"
      ],
      answer: [0, 1, 2],
      explain: "Trois moyens, et trois seulement, chacun avec sa condition. Les années de jeunesse valent au maximum trois ans. Les mois d'appoint ne concernent que l'avant-1979, de 12 à 36 mois selon le total des années cotisées. Le rattrapage ne remonte pas au-delà de cinq ans."
    }),
    q({
      id: 'v227', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Fric totalise 40 années de cotisations au lieu des 44 exigées. Son revenu annuel moyen déterminant est de 60 000 fr., ce qui correspond à une rente complète de 2 130 fr. selon l'échelle 44 de 2027.",
      theme: 'AVS, rente partielle',
      q: "Quel est le montant de sa rente mensuelle ?",
      choices: ["1 936 fr.", "2 130 fr.", "1 740 fr.", "2 343 fr."],
      answer: [0],
      explain: "Rente partielle = rente complète × années payées ÷ années dues, soit 2 130 × 40 ÷ 44 = 1 936 fr. Les quatre années manquantes lui coûtent 194 fr. par mois, et ce à vie — un bon argument pour vérifier ses comptes individuels avant la retraite."
    }),
    q({
      id: 'v228', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, bonifications pour tâches éducatives et d\'assistance',
      q: "Les bonifications pour tâches éducatives (BTE) et pour tâches d'assistance (BTA) : vrai ou faux ?",
      cols: VF,
      rows: [
        "Ce sont des majorations du revenu, non des prestations en espèces.",
        "Les deux correspondent au triple de la rente de vieillesse annuelle minimale.",
        "Les BTA s'obtiennent automatiquement, sans démarche.",
        "Les BTE et les BTA peuvent se cumuler la même année."
      ],
      answer: [0, 0, 1, 1],
      explain: "Deux pièges dans la même question. Les BTA exigent une demande écrite, renouvelable chaque année, auprès de la caisse cantonale — contrairement aux BTE, automatiques. Et les deux ne sont jamais cumulables : on touche l'une ou l'autre."
    }),
    q({
      id: 'v229', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, bonifications pour tâches éducatives',
      q: "Pour les bonifications pour tâches éducatives, comment comptent l'année de naissance de l'enfant et celle de ses 16 ans ?",
      choices: [
        "L'année de naissance n'est pas comptée, celle des 16 ans l'est en totalité",
        "Les deux sont comptées en totalité",
        "Les deux sont comptées pour moitié",
        "L'année de naissance est comptée, celle des 16 ans ne l'est pas"
      ],
      answer: [0],
      explain: "La règle est asymétrique et c'est exactement ce qui la rend testable. On ne compte pas l'année de naissance, mais on compte entièrement celle où l'enfant atteint 16 ans. Pour les personnes mariées, la bonification est ensuite répartie par moitié selon la durée du mariage."
    }),
    q({
      id: 'v230', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, 13e rente',
      q: "Combien de fois par an ces rentes sont-elles versées depuis 2026 ?",
      cols: ['12 fois', '13 fois'],
      rows: [
        "La rente de vieillesse AVS",
        "La rente d'invalidité AI",
        "La rente de veuve AVS",
        "La rente d'orphelin AVS"
      ],
      answer: [1, 0, 0, 0],
      explain: "Seules les rentes de vieillesse sont versées treize fois ; les rentes de survivants et d'invalidité restent à douze. Le treizième versement tombe automatiquement en décembre et correspond à un douzième de la rente annuelle."
    }),
    q({
      id: 'v231', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, rente annuelle et charnières LPP',
      q: "Sur quel montant les charnières de la LPP se calculent-elles en 2027 ?",
      choices: [
        "Sur 30 720 fr., la rente maximale sur douze mois",
        "Sur 33 280 fr., la rente maximale treizième rente comprise",
        "Sur 16 640 fr., la rente minimale annuelle",
        "Sur 92 160 fr., la limite supérieure du salaire"
      ],
      answer: [0],
      explain: "Deux rentes annuelles coexistent et il ne faut pas les confondre. Ce qui est effectivement versé vaut 33 280 fr., mais le seuil d'entrée (¾), la déduction de coordination (⅞) et la limite supérieure (×3) se calculent tous sur 30 720 fr."
    }),
    q({
      id: 'v232', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS 21, génération transitoire',
      q: "Quelles femmes de la génération transitoire touchent 100 % du supplément de base ?",
      choices: [
        "Celles nées en 1964 et 1965",
        "Celles nées en 1961 et 1962",
        "Celles nées en 1968 et 1969",
        "Toutes les femmes nées de 1961 à 1969"
      ],
      answer: [0],
      explain: "La courbe monte de 25 % pour 1961 jusqu'à 100 % pour les cohortes 1964 et 1965, puis redescend à 81, 63, 44 et 25 %. Ce sont les cohortes du sommet qui subissent le relèvement en entier sans avoir eu le temps de s'y préparer."
    }),
    q({
      id: 'v233', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, activité après l\'âge de référence',
      q: "Quelle franchise s'applique au salaire perçu après l'âge de référence, et depuis 2024 ?",
      choices: [
        "1 400 fr. par mois, que l'assuré peut désormais choisir de déduire ou non",
        "1 400 fr. par mois, déduite obligatoirement dans tous les cas",
        "2 560 fr. par mois, déduite obligatoirement",
        "Aucune franchise : tout le salaire est soumis"
      ],
      answer: [0],
      explain: "La franchise vaut 1 400 fr. par mois, soit 16 800 fr. par an. Depuis 2024, y renoncer est possible et permet de cotiser sur la totalité du salaire — ce qui n'a d'intérêt que pour qui n'a pas encore atteint la rente maximale ou veut combler des lacunes."
    }),
    q({
      id: 'v234', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, rente de couple',
      q: "Les rentes d'un couple marié : vrai ou faux ?",
      cols: VF,
      rows: [
        "Chaque conjoint reçoit sa propre rente dès qu'il atteint l'âge de référence.",
        "Le total des deux rentes est plafonné à 150 % de la rente maximale simple.",
        "Les revenus réalisés pendant le mariage sont partagés par moitié.",
        "Le splitting porte uniquement sur les revenus, jamais sur les bonifications."
      ],
      answer: [0, 0, 0, 1],
      explain: "Le partage se fait en même temps pour les revenus et pour les bonifications éducatives et d'assistance. Le plafonnement vaut 2 560 × 150 % = 3 840 fr. par mois en 2027, et la rente commence le mois qui suit celui où l'âge de référence est atteint."
    }),
    q({
      id: 'v235', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, allocation pour impotent',
      q: "Combien vaut l'allocation pour impotent de l'AVS en cas d'impotence grave, en 2027 ?",
      choices: ["1 024 fr. par mois", "1 008 fr. par mois", "2 048 fr. par mois", "640 fr. par mois"],
      answer: [0],
      explain: "L'allocation de l'AVS se calcule sur la rente minimale : 80 % de 1 280 fr. font 1 024 fr. pour une impotence grave, 640 fr. pour une moyenne et 256 fr. pour une légère. Le chiffre de 1 008 fr. est celui de 2026, encore imprimé dans certains supports."
    }),
    q({
      id: 'v236', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS/AI, allocation pour impotent',
      q: "Pourquoi l'allocation pour impotent de l'AI est-elle environ le double de celle de l'AVS ?",
      choices: [
        "Parce que l'AI la calcule sur la rente maximale, et l'AVS sur la rente minimale",
        "Parce que l'AI applique des pourcentages deux fois plus élevés",
        "Parce que l'AI la verse deux fois par mois",
        "Parce que l'AVS la réduit de moitié pour les personnes en établissement"
      ],
      answer: [0],
      explain: "Les pourcentages sont les mêmes — 20, 50 et 80 % selon le degré — mais la base diffère : 2 560 fr. pour l'AI contre 1 280 fr. pour l'AVS. L'impotence grave vaut donc 2 048 fr. à l'AI et 1 024 fr. à l'AVS."
    }),
    q({
      id: 'v237', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS, rente de veuve',
      q: "À quelles conditions une veuve sans enfant a-t-elle droit à une rente de veuve AVS ?",
      choices: [
        "Avoir 45 ans révolus au moment du décès",
        "Avoir été mariée pendant au moins cinq ans",
        "Avoir été mariée pendant au moins dix ans",
        "Avoir atteint l'âge de référence"
      ],
      answer: [0, 1],
      explain: "Les deux conditions sont cumulatives pour une veuve sans enfant. Mme Sodal, mariée dix ans mais âgée de 44 ans, n'y a pas droit : la durée du mariage est remplie, pas l'âge. Avec un enfant, en revanche, la rente est acquise sans condition d'âge."
    }),
    q({
      id: 'v238', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, cumul de rentes',
      q: "Un assuré a droit en même temps à une rente de vieillesse et à une rente de veuf. Que reçoit-il ?",
      choices: [
        "La plus élevée des deux, sa propre rente étant majorée de 20 % si le maximum n'est pas atteint",
        "Les deux rentes cumulées",
        "La moyenne des deux rentes",
        "La plus élevée des deux, sans majoration"
      ],
      answer: [0],
      explain: "On ne cumule jamais deux rentes du premier pilier. Mais un correctif protège les petites rentes : la majoration de 20 %, lisible dans la deuxième colonne de l'échelle 44, cesse de produire effet dès que le plafond de 2 560 fr. est atteint."
    }),
    q({
      id: 'v239', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, supplément de carrière',
      q: "En quoi le calcul du revenu déterminant d'une rente AI diffère-t-il de celui d'une rente de vieillesse ?",
      choices: [
        "Il comprend en plus un supplément de carrière, qui n'existe pas dans l'AVS",
        "Il n'y a pas de facteur de revalorisation",
        "Les bonifications pour tâches éducatives n'y entrent pas",
        "Il se calcule sur les cinq dernières années seulement"
      ],
      answer: [0],
      explain: "C'est la seule différence de calcul entre les deux rentes. La logique : une personne devenue invalide jeune n'a pas pu réaliser la progression salariale d'une carrière entière ; sans correctif, sa rente resterait calée à vie sur ses salaires de débutant."
    }),
    q({
      id: 'v240', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AI, système de rentes linéaire',
      q: "Quelle rente correspond à chacun de ces degrés d'invalidité, selon le système linéaire en vigueur depuis 2022 ?",
      cols: ['0 %', '37,5 %', '58 %', '100 %'],
      rows: [
        "Un degré d'invalidité de 35 %",
        "Un degré d'invalidité de 45 %",
        "Un degré d'invalidité de 58 %",
        "Un degré d'invalidité de 75 %"
      ],
      answer: [0, 1, 2, 3],
      explain: "Le barème se reconstruit sans être mémorisé : rien en dessous de 40 %, puis 25 % à 40 % et 2,5 points de plus par point jusqu'à 47,5 % à 49 %, la rente égale le degré de 50 à 69 %, et 100 % dès 70 %. Ainsi 45 % donnent 25 + 5 × 2,5 = 37,5 %."
    }),
    q({
      id: 'v241', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AI, incapacité de travail et de gain',
      q: "Qui constate chacune de ces situations ?",
      cols: ['Le médecin', 'Les autorités AI'],
      rows: [
        "L'incapacité de travail, pendant le délai d'attente d'une année",
        "L'incapacité de gain, après l'expiration du délai d'attente",
        "Le degré d'invalidité déterminant la rente",
        "La capacité résiduelle à exercer une autre profession"
      ],
      answer: [0, 1, 1, 1],
      explain: "C'est la distinction la plus piégeuse de l'AI. Le médecin atteste qu'on ne peut plus faire son travail ; les autorités décident qu'on ne peut plus gagner sa vie du tout, même dans une autre profession. Mme Coray, calligraphe allergique, a un certificat d'arrêt de travail sans être incapable de gain."
    }),
    q({
      id: 'v242', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AI, conditions du droit à la rente',
      q: "Quelles conditions doivent être réunies pour ouvrir le droit à une rente AI ordinaire ?",
      choices: [
        "Une incapacité de gain",
        "Avoir 18 ans révolus",
        "Un délai d'attente d'une année avec au moins 40 % d'incapacité de travail",
        "Compter au moins trois années de cotisations",
        "Avoir épuisé son droit aux indemnités journalières de l'assurance chômage"
      ],
      answer: [0, 1, 2, 3],
      explain: "Quatre conditions cumulatives. Le délai d'attente d'une année exige une incapacité constante d'au moins 40 % sans interruption notable, et trois années de cotisations suffisent — c'est peu, mais c'est obligatoire."
    }),
    q({
      id: 'v243', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Prestations complémentaires, financement',
      q: "Comment les prestations complémentaires sont-elles financées ?",
      choices: [
        "Entièrement par les pouvoirs publics : Confédération, cantons et communes",
        "Par les cotisations des assurés, comme l'AVS",
        "Par un prélèvement sur les rentes AVS versées",
        "Par le fonds de compensation de l'AVS"
      ],
      answer: [0],
      explain: "C'est ce qui les distingue radicalement de l'AVS et de l'AI, bien qu'elles appartiennent au même premier pilier : aucune cotisation d'assuré. Elles ne s'obtiennent d'ailleurs pas automatiquement — il faut déposer une demande écrite sur formulaire officiel."
    }),
    q({
      id: 'v244', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS/AI, financement',
      q: "De quelles sources l'AVS et l'AI tirent-elles leurs recettes ?",
      choices: [
        "Les cotisations des assurés et des employeurs",
        "L'imposition du tabac et des eaux distillées",
        "L'imposition des maisons de jeux",
        "1,6 % de la TVA",
        "Les primes d'assurance-maladie"
      ],
      answer: [0, 1, 2, 3],
      explain: "La Confédération verse une part des recettes de la TVA mais la totalité de celles du tabac, des eaux distillées et des maisons de jeux. Les fonds de compensation, gérés par compenswiss, ne servent qu'à lisser les fluctuations à court terme."
    }),

    /* ═════════ c3 — chômage et APG ═════════ */
    q({
      id: 'v320', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, cercle des assurés',
      q: "Un travailleur indépendant peut-il s'assurer contre le chômage ?",
      choices: [
        "Non, ni obligatoirement ni facultativement",
        "Oui, à titre facultatif, comme dans la LAA",
        "Oui, s'il a été salarié pendant au moins douze mois auparavant",
        "Oui, mais seulement auprès d'un assureur privé"
      ],
      answer: [0],
      explain: "C'est une différence majeure avec la LAA, où l'indépendant peut adhérer volontairement. Ici, aucune issue : avec l'absence de 2e pilier obligatoire, c'est la seconde grande lacune de l'indépendant, et un argument de conseil direct."
    }),
    q({
      id: 'v321', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AC, cotisations',
      q: "Les cotisations de l'assurance chômage : vrai ou faux ?",
      cols: VF,
      rows: [
        "Travailleur et employeur en supportent chacun la moitié.",
        "L'employeur est le seul débiteur envers l'assurance.",
        "Le gain maximal assuré est le même que celui de la LAA.",
        "Les cotisations sont versées à la caisse de chômage."
      ],
      answer: [0, 0, 0, 1],
      explain: "Elles sont versées à la caisse de compensation AVS, responsable de l'encaissement AVS/AI/APG, et non à la caisse de chômage. Le plafond suit celui de la LAA : 148 200 fr. par an en 2027, soit 12 350 fr. par mois, au taux global de 2,2 %."
    }),
    q({
      id: 'v322', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, frontaliers',
      q: "Quel est le régime des frontaliers face à l'assurance chômage suisse ?",
      choices: [
        "Ils cotisent en Suisse mais touchent les prestations de leur pays de domicile",
        "Ils ne cotisent pas et ne touchent rien",
        "Ils cotisent et touchent les prestations en Suisse comme les autres",
        "Ils peuvent choisir le pays où ils cotisent"
      ],
      answer: [0],
      explain: "Ils cotisent ici et touchent ailleurs. C'est la conséquence de la condition de domicile : seules les personnes domiciliées en Suisse ont droit aux indemnités, mais l'obligation de cotiser suit le lieu de travail."
    }),
    q({
      id: 'v323', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AC, durée des indemnités',
      q: "Combien d'indemnités journalières dans chacune de ces situations ?",
      cols: ['90', '260', '400', '520'],
      rows: [
        "Moins de 55 ans, 12 mois de cotisations",
        "Moins de 55 ans, 18 mois de cotisations",
        "Dès 55 ans, 24 mois de cotisations",
        "Personne libérée des conditions de la période de cotisation"
      ],
      answer: [1, 2, 3, 0],
      explain: "Tout se déduit d'un seul repère : cinq indemnités par semaine sur 52 semaines font 260 par an, donc 520 sur le délai-cadre de deux ans. Les personnes de 55 ans et plus qui sont à quatre ans de la rente AVS obtiennent 120 jours de plus."
    }),
    q({
      id: 'v324', chap: 'c3', type: 'single', pts: 1, cx: 'Simple',
      theme: 'AC, délai d\'attente',
      q: "Quel est le délai d'attente général avant le premier versement des indemnités de chômage ?",
      choices: ["5 jours", "2 jours", "30 jours", "Il n'y en a pas"],
      answer: [0],
      explain: "Cinq jours en général, quelques groupes en étant exceptés pour éviter des cas sociaux extrêmes. S'y ajoute pour les assurés libérés de l'obligation de cotiser un délai particulier de 5, 10 ou 15 jours, voire 120 jours de plus dans certaines situations."
    }),
    q({
      id: 'v325', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un chômeur sans enfant à charge percevait un salaire mensuel de 6 510 fr.",
      theme: 'AC, montant de l\'indemnité',
      q: "Comment se calcule son indemnité journalière brute ?",
      choices: [
        "6 510 ÷ 21,7 × 70 %",
        "6 510 ÷ 30 × 70 %",
        "6 510 ÷ 21,7 × 80 %",
        "6 510 ÷ 365 × 80 %"
      ],
      answer: [0],
      explain: "Le gain journalier s'obtient en divisant le salaire mensuel par le nombre de jours ouvrables du mois, soit 21,7 en moyenne. Le taux est de 70 % sans obligation d'entretien envers ses propres enfants, et de 80 % avec des enfants à charge."
    }),
    q({
      id: 'v326', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AC, calcul de l\'indemnité nette',
      q: "Chacun de ces éléments s'ajoute-t-il à l'indemnité brute ou s'en déduit-il ?",
      cols: ['S\'ajoute', 'Se déduit'],
      rows: [
        "Les allocations familiales",
        "Les cotisations AVS/AI/APG, part du travailleur",
        "La moitié de la prime d'assurance-accidents non professionnels",
        "Les cotisations à la prévoyance professionnelle pour les risques décès et invalidité"
      ],
      answer: [0, 1, 1, 1],
      explain: "Les allocations familiales sont la seule ligne positive du calcul. À noter sur la dernière ligne : le chômeur cotise pour les risques décès et invalidité, mais pas pour la vieillesse — sa constitution de capital de retraite s'arrête pendant le chômage."
    }),
    q({
      id: 'v327', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, suspension du droit',
      q: "Quelle est la durée d'une suspension du droit aux indemnités de chômage ?",
      choices: [
        "De 1 à 60 jours selon le degré de la faute, avec privation définitive possible en cas de récidive",
        "De 1 à 30 jours, sans possibilité de privation définitive",
        "Toujours 5 jours, quel que soit le motif",
        "De 1 à 90 jours, prononcée par le tribunal"
      ],
      answer: [0],
      explain: "La suspension est une peine prononcée par les autorités de l'office du travail. Motifs : recherches insuffisantes, violation du devoir de renseigner, refus d'un emploi convenable, chômage par sa propre faute, non-respect des directives de l'ORP."
    }),
    q({
      id: 'v328', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AC, réduction de l\'horaire et intempéries',
      q: "À qui chaque indemnité est-elle versée, et pour quelle cause ?",
      cols: ['À l\'employeur', 'Au travailleur'],
      rows: [
        "L'indemnité en cas de réduction de l'horaire de travail",
        "L'indemnité en cas d'intempéries",
        "L'indemnité d'insolvabilité",
        "Les indemnités de chômage ordinaires"
      ],
      answer: [0, 1, 1, 1],
      explain: "Le contraste à retenir : même taux de 80 % mais destinataire opposé. La réduction de l'horaire va à l'employeur parce que c'est lui qui paie les salaires ; l'intempérie va au travailleur. Cause économique d'un côté, météorologique de l'autre."
    }),
    q({
      id: 'v329', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, insolvabilité',
      q: "Que couvre l'indemnité en cas d'insolvabilité de l'employeur ?",
      choices: [
        "Les quatre derniers mois de salaire, jusqu'au montant-limite maximal",
        "Les six derniers mois de salaire, sans plafond",
        "L'intégralité des créances de salaire impayées",
        "Les trois premiers mois de salaire suivant la faillite"
      ],
      answer: [0],
      explain: "Il faut une faillite ouverte ou le dépôt d'une demande de saisie pour créance de salaire. La créance appartient ensuite à la caisse de chômage aussi longtemps qu'elle verse des indemnités, et la caisse peut exiger qu'elle soit distraite de la masse en faillite."
    }),
    q({
      id: 'v330', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'APG, financement',
      q: "Qu'est-ce qui distingue le financement des APG de celui de l'AVS et de l'AI ?",
      choices: [
        "Les APG ne reçoivent aucune subvention des pouvoirs publics",
        "Les APG ne fonctionnent pas par répartition",
        "Les APG sont financées par les cantons uniquement",
        "Les APG n'ont pas de fonds de compensation"
      ],
      answer: [0],
      explain: "Les APG vivent uniquement des cotisations des salariés, des employeurs, des indépendants et des personnes non actives — aucun impôt affecté, contrairement à l'AVS et à l'AI qui touchent le tabac, les eaux distillées, les maisons de jeux et 1,6 % de TVA."
    }),
    q({
      id: 'v331', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, les quatre allocations',
      q: "Quelle est la durée de chacune de ces allocations du régime des APG ?",
      cols: ['2 semaines', '14 semaines'],
      rows: [
        "L'allocation de maternité",
        "L'allocation de paternité",
        "L'allocation de prise en charge",
        "L'allocation d'adoption"
      ],
      answer: [1, 0, 1, 0],
      explain: "Deux longues et deux courtes. Les quatre partagent le même taux de 80 % du revenu, plafonné à 220 fr. par jour, et le même financement par les APG. Ce qui change, ce sont les délais : six mois pour la paternité, dix-huit mois de délai-cadre pour la prise en charge, un an pour l'adoption."
    }),
    q({
      id: 'v332', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, allocation de maternité',
      q: "Que se passe-t-il si la mère reprend son travail à temps partiel avant la fin du congé maternité ?",
      choices: [
        "Son droit à l'allocation s'éteint entièrement",
        "L'allocation est réduite au prorata du taux d'activité",
        "Rien : l'allocation continue jusqu'au terme des 14 semaines",
        "L'allocation est suspendue puis reprend à l'arrêt du travail"
      ],
      answer: [0],
      explain: "Le droit s'éteint si la mère reprend son travail complètement ou partiellement. Une reprise même à 20 % fait tomber le droit entier — c'est un piège classique, et un point de conseil important avant toute reprise anticipée."
    }),
    q({
      id: 'v333', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, allocation de prise en charge',
      q: "L'enfant gravement atteint atteint sa majorité pendant le délai-cadre de 18 mois. Qu'advient-il du droit des parents ?",
      choices: [
        "Le droit ne prend pas fin prématurément",
        "Le droit s'éteint le jour de ses 18 ans",
        "Le droit est réduit de moitié",
        "Le droit se poursuit jusqu'à ses 25 ans"
      ],
      answer: [0],
      explain: "La minorité est une condition d'entrée, exigée au moment de la maladie ou de l'accident, et non une condition continue. Le droit s'éteint en revanche si l'enfant n'est plus gravement atteint, s'il décède, ou si les 98 indemnités sont épuisées."
    }),

    /* ═════════ c4 — 2e pilier ═════════ */
    q({
      id: 'v420', chap: 'c4', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, exceptions au régime obligatoire',
      q: "Qui n'est pas soumis au régime obligatoire de la prévoyance professionnelle ?",
      choices: [
        "Les salariés engagés pour une durée limitée de trois mois au maximum",
        "Les salariés exerçant une activité accessoire déjà assurés pour leur activité principale",
        "Les personnes invalides au sens de l'AI à raison d'au moins 70 %",
        "Les salariés de moins de 25 ans",
        "Les demandeurs d'emploi touchant des indemnités journalières"
      ],
      answer: [0, 1, 2],
      explain: "Trois exceptions liées à des rapports de travail particuliers. Les chômeurs sont au contraire assurés dès leur première indemnité, et les jeunes de 18 à 24 ans sont couverts pour les risques décès et invalidité, même sans épargne vieillesse."
    }),
    q({
      id: 'v421', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Caduff est licencié ; son dernier jour de travail est le 30 juin. Il part un mois en vacances, s'inscrit au chômage le 5 août et doit encore passer le délai d'attente.",
      theme: 'LPP, maintien temporaire',
      q: "Quelle est sa situation en matière de prévoyance professionnelle ?",
      choices: [
        "Il n'est plus couvert dès le 1er août, jusqu'à sa première indemnité journalière",
        "Il reste couvert jusqu'à son inscription au chômage le 5 août",
        "Il reste couvert pendant trois mois après la fin de son emploi",
        "Il n'a aucune lacune : l'institution de prévoyance de l'AC le couvre dès le 1er juillet"
      ],
      answer: [0],
      explain: "Le maintien temporaire couvre les risques décès et invalidité pendant un mois seulement après la fin de l'engagement, soit jusqu'au 31 juillet. Ce n'est pas l'inscription au chômage qui rétablit la couverture, mais le premier versement d'indemnité."
    }),
    q({
      id: 'v422', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, étendue de la protection',
      q: "Contre quels risques ces travailleurs sont-ils assurés ?",
      cols: ['Décès et invalidité seulement', 'Vieillesse, décès et invalidité'],
      rows: [
        "Dès le 1er janvier qui suit le 17e anniversaire",
        "Dès le 1er janvier qui suit le 24e anniversaire",
        "Les bénéficiaires d'indemnités journalières de l'assurance chômage",
        "Un salarié de 30 ans dont le salaire dépasse le seuil d'entrée"
      ],
      answer: [0, 1, 0, 1],
      explain: "Deux âges à ne pas confondre : 17 ans pour les risques, 24 ans pour l'épargne vieillesse. Entre les deux, le jeune travailleur est protégé mais ne constitue aucun capital. Pour les chômeurs, les cotisations sont d'ailleurs moins élevées."
    }),
    q({
      id: 'v423', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, montants charnières',
      q: "À quelle fraction de la rente AVS annuelle maximale correspond chacun de ces montants ?",
      cols: ['1/8', '6/8', '7/8', '3 fois'],
      rows: [
        "Le salaire coordonné minimal, 3 840 fr.",
        "Le seuil d'entrée LPP, 23 040 fr.",
        "La déduction de coordination, 26 880 fr.",
        "Le salaire maximal LPP, 92 160 fr."
      ],
      answer: [0, 1, 2, 3],
      explain: "Tout découle de 30 720 fr., la rente AVS maximale sur douze mois. Retenir les quatre fractions dispense de mémoriser les quatre montants, et permet de les recalculer n'importe quelle année."
    }),
    q({
      id: 'v424', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Mme Landry gagne 98 000 fr. par an.",
      theme: 'LPP, salaire coordonné',
      q: "Quel est son salaire coordonné en 2027 ?",
      choices: ["65 280 fr.", "71 120 fr.", "92 160 fr.", "98 000 fr."],
      answer: [0],
      explain: "Son salaire dépasse le plafond LPP : on part donc du salaire maximal et non du salaire réel. 92 160 − 26 880 = 65 280 fr. Les 5 840 fr. au-dessus du plafond n'existent tout simplement pas pour la LPP obligatoire."
    }),
    q({
      id: 'v425', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Gross gagne 25 000 fr. par an — plus que le seuil d'entrée, moins que la rente AVS maximale annuelle.",
      theme: 'LPP, salaire coordonné minimal',
      q: "Quel est le salaire coordonné de M. Gross en 2027 ?",
      choices: ["3 840 fr.", "0 fr.", "25 000 fr.", "Il n'est pas assuré"],
      answer: [0],
      explain: "C'est le troisième cas de calcul. Retrancher la déduction de coordination de 26 880 fr. donnerait un résultat négatif ; la LPP fixe donc un plancher égal à 1/8 de la rente maximale annuelle, soit 3 840 fr."
    }),
    q({
      id: 'v426', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, bonifications de vieillesse',
      q: "Quelle bonification de vieillesse s'applique à chaque tranche d'âge ?",
      cols: ['7 %', '10 %', '15 %', '18 %'],
      rows: ["Dès 25 ans", "Dès 35 ans", "Dès 45 ans", "Dès 55 ans jusqu'à l'âge de référence"],
      answer: [0, 1, 2, 3],
      explain: "Une progression en quatre paliers, calculée en pourcentage du salaire coordonné et non du salaire brut. C'est elle qui explique pourquoi un travailleur de plus de 55 ans coûte plus cher à son employeur — et ce que la réforme LPP rejetée voulait aplatir."
    }),
    q({
      id: 'v427', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, assiette des cotisations',
      q: "Sur quelle base le pourcentage de cotisation LPP est-il prélevé ?",
      choices: [
        "Sur le salaire coordonné",
        "Sur le salaire brut",
        "Sur le salaire AVS",
        "Sur le salaire net après déductions sociales"
      ],
      answer: [0],
      explain: "C'est l'erreur la plus fréquente. Le salaire coordonné est la partie obligatoirement assurée, obtenue après déduction de coordination. Calculer une cotisation LPP sur le salaire brut est la faute la plus facile à sanctionner dans une question."
    }),
    q({
      id: 'v428', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, prestations contre AVS',
      q: "Quel pourcentage s'applique dans chaque régime ?",
      cols: ['20 %', '40 %', '60 %', '80 %'],
      rows: [
        "La rente pour enfant dans la prévoyance professionnelle",
        "La rente pour enfant dans l'AVS",
        "La rente de viduité dans la prévoyance professionnelle",
        "La rente de veuve dans l'AVS"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les pourcentages diffèrent d'un pilier à l'autre et c'est presque systématiquement testé. Retenir le couple : AVS 80 et 40, PP 60 et 20. La PP met en revanche veufs et veuves sur pied d'égalité, contrairement au premier pilier."
    }),
    q({
      id: 'v429', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, prestation en capital',
      q: "Quelle part de son avoir de vieillesse l'assuré peut-il exiger sous forme de capital ?",
      choices: [
        "Au moins un quart, le reste étant versé en rentes réduites en proportion",
        "La moitié au maximum",
        "La totalité, sur simple demande",
        "Rien : la prestation est obligatoirement viagère"
      ],
      answer: [0],
      explain: "La prestation de vieillesse est en principe viagère, mais la loi garantit un droit minimal au retrait en capital d'un quart de l'avoir. Le règlement de la caisse peut aller au-delà ; il faut donc toujours le lire avant de conseiller."
    }),
    q({
      id: 'v430', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, avoir de vieillesse prévisionnel',
      q: "Comment se compose l'avoir de vieillesse prévisionnel servant à calculer une rente d'invalidité PP ?",
      choices: [
        "Le solde du compte avec les intérêts déjà crédités, plus les bonifications futures sans intérêts",
        "Le solde du compte et les bonifications futures, les deux avec intérêts",
        "Le solde du compte seulement, sans projection",
        "Les bonifications futures seulement, avec intérêts"
      ],
      answer: [0],
      explain: "La subtilité tient en une phrase : les intérêts comptent pour le passé, pas pour l'avenir. On prend le solde réel à la survenance de l'invalidité, intérêts compris, puis on y ajoute les bonifications extrapolées, elles sans intérêts."
    }),
    q({
      id: 'v431', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Le conjoint survivant d'un assuré décédé ne remplit ni la condition d'enfant à charge, ni celle des 45 ans et cinq ans de mariage.",
      theme: 'LPP, prestations de survivants',
      q: "Que reçoit-il ?",
      choices: [
        "Une indemnité en capital équivalant à trois fois la rente annuelle de viduité",
        "Rien du tout",
        "Une rente de viduité réduite de moitié",
        "Une indemnité en capital équivalant à une rente annuelle"
      ],
      answer: [0],
      explain: "La PP prévoit un lot de consolation que l'AVS ne connaît pas : trois annuités en capital. Les conditions de la rente sont alternatives — un enfant à charge suffit, ou bien plus de 45 ans et au moins cinq ans de mariage."
    }),
    q({
      id: 'v432', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, primauté des cotisations et des prestations',
      q: "Quel système chacune de ces caractéristiques décrit-elle ?",
      cols: ['Primauté des cotisations', 'Primauté des prestations'],
      rows: [
        "Les cotisations sont fixées en premier",
        "Le montant de la prestation est garanti à l'avance",
        "Une augmentation de salaire exige un rachat pour combler le trou",
        "Presque toutes les caisses de pension l'ont adopté"
      ],
      answer: [0, 1, 1, 0],
      explain: "La primauté des prestations offre un avantage sécuritaire à l'employé mais crée des trous de financement dès que le salaire augmente ou que l'assuré change de caisse. C'est pourquoi elle est devenue rare."
    }),
    q({
      id: 'v433', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, financement',
      q: "Selon quel système la prévoyance professionnelle est-elle financée ?",
      choices: [
        "La capitalisation : un capital de couverture est constitué pour chaque assuré",
        "La répartition : les actifs financent les rentes en cours",
        "La couverture des besoins, comme l'assurance-accidents",
        "Un mélange de répartition et d'impôts affectés"
      ],
      answer: [0],
      explain: "C'est la différence structurelle la plus importante entre le premier et le deuxième pilier. Le capital de couverture est formé des cotisations versées à parts égales par les assurés et les employeurs, complétées par le rendement du capital."
    }),
    q({
      id: 'v434', chap: 'c4', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, garanties contre la faillite',
      q: "Quelles mesures la LPP prévoit-elle pour éviter qu'une caisse de pension ne puisse plus faire face à ses engagements ?",
      choices: [
        "Une surveillance cantonale ou fédérale",
        "Un organe de contrôle qui examine chaque année la gestion et le placement de la fortune",
        "Un expert agréé qui vérifie régulièrement le règlement et établit un rapport écrit",
        "L'affiliation obligatoire au fonds de garantie",
        "Une garantie de l'État sur les avoirs de vieillesse"
      ],
      answer: [0, 1, 2, 3],
      explain: "Quatre garde-fous, aucune garantie étatique. Le fonds de garantie protège les assurés en cas d'insolvabilité, verse des subsides aux caisses dont la structure d'âge est défavorable, fait office de Centrale du 2e pilier pour les avoirs oubliés et sert d'organisme de liaison avec l'UE."
    }),
    q({
      id: 'v435', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, taux de conversion',
      q: "Quel est le taux de conversion minimal en vigueur dans le régime obligatoire ?",
      choices: [
        "6,8 %, les trois tentatives de réduction ayant été rejetées en votation",
        "6,4 %, depuis la réforme de 2016",
        "6,0 %, depuis Prévoyance vieillesse 2020",
        "7,2 %, inchangé depuis 2004"
      ],
      answer: [0],
      explain: "Trois échecs populaires : 6,4 % refusé le 7 mars 2010, 6 % refusé avec Prévoyance vieillesse 2020 le 24 septembre 2017, et la réforme LPP rejetée le 22 septembre 2024. Le taux était de 7,2 % jusqu'à fin 2004 avant d'être ramené à 6,8 %."
    }),
    q({
      id: 'v436', chap: 'c4', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, libre passage',
      q: "Dans quels cas la prestation de sortie peut-elle être versée en espèces avant l'âge de la retraite ?",
      choices: [
        "L'assuré quitte définitivement la Suisse pour un pays hors UE et AELE",
        "L'assuré s'engage dans une activité lucrative indépendante",
        "La prestation de sortie est inférieure au montant des cotisations annuelles de l'assuré",
        "L'assuré est au chômage depuis plus de six mois",
        "L'assuré veut rembourser des dettes"
      ],
      answer: [0, 1, 2],
      explain: "Trois cas, et trois seulement. Dans tous les autres, l'argent doit rester affecté à la prévoyance : transféré à la caisse du nouvel employeur, ou placé sur une police de libre passage auprès d'une assurance ou un compte de libre passage auprès d'une banque."
    }),
    q({
      id: 'v437', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, surobligatoire',
      q: "Le surobligatoire de la prévoyance professionnelle : vrai ou faux ?",
      cols: VF,
      rows: [
        "Le taux de conversion de 6,8 % ne s'y applique pas.",
        "Il relève de la LCA et non de la LPP.",
        "Le salaire assurable y est plafonné à dix fois le plafond LPP.",
        "La partie du salaire inférieure au seuil d'entrée en est exclue."
      ],
      answer: [0, 0, 0, 1],
      explain: "C'est au contraire l'un de ses domaines : le surobligatoire couvre la part sous le seuil d'entrée et celle au-dessus du plafond LPP. Sa limite est de 10 × 92 160 = 921 600 fr. en 2027 ; au-delà, plus rien ne peut passer par la prévoyance du personnel."
    }),
    q({
      id: 'v438', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, organisation du surobligatoire',
      q: "Comment distinguer une caisse enveloppante d'une solution splitting ?",
      choices: [
        "L'enveloppante délivre une seule attestation, le splitting en délivre deux",
        "L'enveloppante ne couvre que l'obligatoire",
        "Le splitting est réservé aux entreprises de plus de 50 employés",
        "L'enveloppante est interdite depuis la réforme LPP"
      ],
      answer: [0],
      explain: "Une attestation et un règlement pour l'enveloppante, qui réunit minimum légal et surobligatoire dans un seul contrat ; deux de chaque pour le splitting, qui les sépare. Le splitting est choisi quand seule une catégorie d'employés est privilégiée, le plus souvent les cadres — d'où le nom d'assurance Bel-étage."
    }),
    q({
      id: 'v439', chap: 'c4', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, travailleurs âgés',
      q: "Quelles mesures la LPP prévoit-elle en faveur des travailleurs âgés ?",
      choices: [
        "Dès 58 ans, maintenir le salaire assuré en cas de réduction du taux d'activité",
        "Continuer à cotiser jusqu'à 70 ans après l'âge ordinaire de la retraite",
        "Une bonification de vieillesse portée à 25 % dès 60 ans",
        "Une exonération totale de cotisation dès 62 ans"
      ],
      answer: [0, 1],
      explain: "Deux mesures seulement, destinées à favoriser le maintien sur le marché du travail. La réduction de salaire ne doit pas dépasser 50 % pour que le salaire assuré puisse être maintenu au niveau antérieur. La bonification plafonne à 18 %."
    }),

    /* ═════════ c5 — LAA ═════════ */
    q({
      id: 'v520', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, seuil d\'entrée',
      q: "Quel seuil d'entrée la LAA fixe-t-elle pour le salaire et pour l'âge ?",
      choices: [
        "Aucun : tout salarié est assuré, quel que soit son salaire et son âge",
        "Le même que la LPP : 23 040 fr. et 17 ans",
        "23 040 fr. pour le salaire, mais pas de seuil d'âge",
        "17 ans pour l'âge, mais pas de seuil de salaire"
      ],
      answer: [0],
      explain: "Le support le souligne lui-même : contrairement à la PP, la LAA ne fixe pas de seuil d'entrée, ni pour le salaire ni pour l'âge. C'est la différence la plus simple à retenir entre les deux régimes du deuxième pilier."
    }),
    q({
      id: 'v521', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, horaire et couverture',
      q: "Contre quoi chacun de ces assurés est-il couvert ?",
      cols: ['AP et MP seulement', 'AP, MP et ANP', 'ANP seulement'],
      rows: [
        "Un salarié travaillant 8 heures et plus par semaine chez le même employeur",
        "Un salarié travaillant moins de 8 heures par semaine chez le même employeur",
        "Un demandeur d'emploi touchant des indemnités journalières de l'AC",
        "Un apprenti à plein temps"
      ],
      answer: [1, 0, 2, 1],
      explain: "La règle des huit heures hebdomadaires décide de la couverture des accidents non professionnels. En dessous, le travailleur n'a que les risques professionnels — et doit couvrir le reste par son assurance-maladie obligatoire."
    }),
    q({
      id: 'v522', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, chemin du travail',
      q: "Comment qualifier un accident survenu sur le chemin du travail ?",
      cols: ['Accident professionnel', 'Accident non professionnel'],
      rows: [
        "Pour un assuré couvert uniquement contre les AP et les MP",
        "Pour un assuré couvert aussi contre les ANP",
        "Pour un accident survenu sur le lieu de travail d'un assuré couvert contre les ANP",
        "Pour un accident survenu dans la sphère privée d'un assuré couvert contre les ANP"
      ],
      answer: [0, 1, 0, 1],
      explain: "La même chute sur le même trottoir ne reçoit pas la même qualification. Pour le travailleur à temps très partiel, le trajet est assimilé à un accident professionnel, sans quoi il ne serait couvert nulle part. Pour les autres, c'est un accident non professionnel."
    }),
    q({
      id: 'v523', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Brun donne son congé le 20 avril. Son contrat prévoit un délai de résiliation de trois mois : son engagement prend fin le 31 juillet.",
      theme: 'LAA, fin de l\'assurance',
      q: "Jusqu'à quand est-il couvert contre les accidents non professionnels ?",
      choices: [
        "Jusqu'au 31 août à minuit",
        "Jusqu'au 31 juillet, à son retour à domicile après le travail",
        "Jusqu'au 30 septembre",
        "Jusqu'au 1er août, premier jour sans rapport de travail"
      ],
      answer: [0],
      explain: "L'assurance des accidents non professionnels s'éteint 31 jours après la fin des rapports de travail — c'est la couverture temporaire. Celle des maladies et accidents professionnels s'éteint, elle, le 31 juillet au retour à domicile."
    }),
    q({
      id: 'v524', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, assurance par convention',
      q: "L'assurance par convention : vrai ou faux ?",
      cols: VF,
      rows: [
        "Elle prolonge la couverture des accidents non professionnels de 6 mois au maximum.",
        "Elle doit être conclue avant l'échéance des 31 jours.",
        "La prime doit être payée intégralement.",
        "Elle est ouverte à tous les anciens salariés, quel que soit leur horaire."
      ],
      answer: [0, 0, 0, 1],
      explain: "Seules peuvent la conclure les personnes qui étaient assurées contre les accidents professionnels et non professionnels dans leur précédent emploi, donc celles dont l'horaire atteignait 8 heures hebdomadaires. On ne prolonge pas une couverture qu'on n'avait pas."
    }),
    q({
      id: 'v525', chap: 'c5', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LAA, lésions corporelles assimilées',
      q: "Quelles lésions figurent sur la liste exhaustive des lésions corporelles assimilées à un accident ?",
      choices: [
        "Les fractures",
        "Les déchirures du ménisque",
        "Les lésions de ligaments",
        "Les lésions du tympan",
        "Les hernies discales"
      ],
      answer: [0, 1, 2, 3],
      explain: "La liste en compte huit : fractures, déboîtements d'articulations, déchirures du ménisque, déchirures et élongations de muscles, déchirures de tendons, lésions de ligaments et lésions du tympan. Elles sont couvertes même sans cause extérieure extraordinaire."
    }),
    q({
      id: 'v526', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Ramuz joue au football avec son fils. En pivotant sur ses talons, il se déchire les ligaments de la cheville.",
      theme: 'LAA, lésions assimilées',
      q: "L'assurance-accidents doit-elle intervenir ?",
      choices: [
        "Oui : ce n'est pas un accident au sens strict, mais une lésion corporelle assimilée",
        "Non : il n'y a aucune cause extérieure extraordinaire",
        "Oui : le sol du terrain constitue une cause extérieure extraordinaire",
        "Non : les accidents de loisirs sont exclus"
      ],
      answer: [0],
      explain: "Il manque bien la cause extérieure extraordinaire exigée par la définition de l'accident, mais les déchirures de ligaments figurent sur la liste des huit lésions assimilées. L'assureur ne peut se libérer que si le dommage est principalement dû à l'usure ou à la maladie."
    }),
    q({
      id: 'v527', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, primes',
      q: "Qui supporte chacune de ces primes ?",
      cols: ['L\'employeur obligatoirement', 'Répercutable sur le travailleur'],
      rows: [
        "La prime pour les accidents professionnels",
        "La prime pour les maladies professionnelles",
        "La prime pour les accidents non professionnels",
        "Les frais administratifs de l'assureur-accidents"
      ],
      answer: [0, 0, 1, 0],
      explain: "L'employeur est le seul débiteur envers l'assurance, mais il peut répercuter les primes des accidents non professionnels sur ses travailleurs. S'il les assume lui-même, il le fait volontairement, en faveur de ses employés."
    }),
    q({
      id: 'v528', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, indemnités journalières',
      q: "Quelle est l'indemnité journalière maximale de l'assurance-accidents en 2027 ?",
      choices: ["324,80 fr.", "406 fr.", "220 fr.", "148,20 fr."],
      answer: [0],
      explain: "Le calcul se reconstruit entièrement : 148 200 ÷ 365 = 406 fr. de gain journalier maximal, dont 80 % font 324,80 fr. L'indemnité est due pour chaque jour, dimanches et jours fériés compris, dès le troisième jour après l'accident."
    }),
    q({
      id: 'v529', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, rente d\'invalidité',
      q: "La rente d'invalidité de l'assurance-accidents : vrai ou faux ?",
      cols: VF,
      rows: [
        "Elle est versée à partir d'un degré d'invalidité de 10 %.",
        "Elle atteint 80 % du salaire assuré en cas d'invalidité totale.",
        "Elle connaît des quarts de rente et des demi-rentes comme l'AI.",
        "L'accident doit s'être produit avant l'âge de référence."
      ],
      answer: [0, 0, 1, 0],
      explain: "Pas de paliers dans l'assurance-accidents : l'assuré reçoit exactement le pourcentage de son invalidité. Pour 46 % d'invalidité, la rente vaut 46 % de la rente entière. Le seuil de 10 % est par ailleurs bien plus bas que les 40 % de l'AI et de la PP."
    }),
    q({
      id: 'v530', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, ordre des rentes d\'invalidité',
      q: "Dans quel ordre les rentes d'invalidité se combinent-elles après un accident ?",
      cols: ['Versée en premier, toujours en totalité', 'Complète jusqu\'à 90 % du gain assuré', 'Vient en dernier, si 90 % n\'est pas atteint'],
      rows: [
        "La rente AI",
        "La rente d'invalidité de l'assurance-accidents",
        "La rente d'invalidité de la prévoyance professionnelle"
      ],
      answer: [0, 1, 2],
      explain: "L'AI paie tout, l'AA complète jusqu'à 90 % du gain annuel assuré — d'où son nom de rente complémentaire — et la PP bouche ce qui manque encore, par exemple lorsque le revenu dépassait le salaire maximal LAA."
    }),
    q({
      id: 'v531', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Poulin meurt dans un accident. Il laisse une veuve et quatre enfants âgés de 4 à 15 ans.",
      theme: 'LAA, prestations aux survivants',
      q: "Les rentes devront-elles être réduites, et pourquoi ?",
      choices: [
        "Oui : 4 × 15 % + 40 % = 100 %, ce qui dépasse la limite de 70 %",
        "Non : le total reste en dessous de 90 %",
        "Oui, mais seulement parce qu'un conjoint divorcé s'y ajoute",
        "Non : les rentes d'orphelin ne comptent pas dans la limite"
      ],
      answer: [0],
      explain: "La limite de 70 % s'applique au total des rentes de veuve ou veuf et d'orphelin. Celle de 90 % n'intervient que si un conjoint divorcé s'y ajoute. Ne pas confondre avec les 90 % de la coordination entre AVS, AA et PP, qui est une étape distincte."
    }),
    q({
      id: 'v532', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, réduction et refus des prestations',
      q: "Quelle conséquence pour chacune de ces situations ?",
      cols: ['Aucune réduction', 'Réduction des seules indemnités journalières', 'Refus de toute prestation sauf frais funéraires'],
      rows: [
        "Une négligence légère de l'assuré",
        "Une négligence grave lors d'un accident non professionnel",
        "Un accident causé par la faute de l'assuré, par exemple un suicide",
        "Un excès de vitesse de 130 km/h sur une route limitée à 80"
      ],
      answer: [0, 1, 2, 1],
      explain: "Trois degrés de faute, trois conséquences. La réduction pour négligence grave ne touche que les indemnités journalières, pendant les deux premières années au plus et de moitié au maximum ; les frais de soins restent intégralement pris en charge."
    }),
    q({
      id: 'v533', chap: 'c5', type: 'single', pts: 1, cx: 'Simple',
      theme: 'LAA, assurances complémentaires',
      q: "Qui peut offrir des assurances complémentaires à la LAA ?",
      choices: [
        "Les assureurs privés seulement : la Suva n'en a pas le droit",
        "La Suva seule",
        "La Suva et les assureurs privés indifféremment",
        "Les caisses de compensation AVS"
      ],
      answer: [0],
      explain: "C'est une limite nette du monopole de la Suva : elle détient l'obligatoire dans les branches à risque, mais le complémentaire lui est fermé. Ces complémentaires relèvent d'ailleurs de la LCA et non de la LAA."
    }),

    /* ═════════ c6 — assurance vie ═════════ */
    q({
      id: 'v620', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, bases légales',
      q: "Quelle loi régit chacun de ces aspects de l'assurance vie ?",
      cols: ['LCA', 'LPP', 'CC', 'LBA'],
      rows: [
        "Les rapports juridiques entre le client et l'assureur",
        "Les avantages fiscaux du pilier 3a",
        "Les questions de droit successoral",
        "Le devoir de diligence lors de l'acceptation des fonds"
      ],
      answer: [0, 1, 2, 3],
      explain: "Six lois en tout avec la LSA, pour les assurances vie qualifiées, et la législation fiscale de la Confédération et des cantons. Le devoir de diligence de la LBA vise en particulier les assurances de capitaux du pilier 3b."
    }),
    q({
      id: 'v621', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, CGA',
      q: "Un assureur modifie ses conditions générales. Qu'advient-il des contrats en cours ?",
      choices: [
        "Rien : les nouvelles règles ne s'appliquent qu'aux nouveaux contrats",
        "Les nouvelles règles s'appliquent dès la prochaine échéance de prime",
        "Les nouvelles règles s'appliquent après un préavis de trois mois",
        "L'assuré peut choisir entre l'ancienne et la nouvelle version"
      ],
      answer: [0],
      explain: "L'assurance vie se conclut pour vingt, trente ans ou plus, et l'assureur est tenu de fournir la prestation convenue pendant toute cette durée : il ne peut ni se départir du contrat ni le modifier avant terme."
    }),
    q({
      id: 'v622', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, clause bénéficiaire standard',
      q: "Dans quel ordre la clause bénéficiaire standard d'une assurance risque décès du pilier 3b désigne-t-elle les bénéficiaires ?",
      choices: [
        "Conjoint survivant, puis enfants, puis parents, puis frères et sœurs, puis autres héritiers",
        "Enfants, puis conjoint survivant, puis parents, puis autres héritiers",
        "Parents, puis conjoint, puis enfants, puis frères et sœurs",
        "Conjoint survivant, puis parents, puis enfants, puis autres héritiers"
      ],
      answer: [0],
      explain: "Cette clause figure en principe dans toutes les propositions d'assurance vie et fait foi si le preneur n'en a pas disposé autrement. Dans le pilier 3a en revanche, la marge de manœuvre est limitée par les dispositions légales."
    }),
    q({
      id: 'v623', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Pilier 3a, bénéficiaires dès 2027',
      q: "Qu'apporte l'adaptation entrant en vigueur début juin 2027 pour les titulaires d'un compte 3a ?",
      choices: [
        "Ils pourront désigner leurs enfants comme premiers bénéficiaires même s'ils sont mariés",
        "Ils pourront désigner une personne morale comme bénéficiaire",
        "Ils pourront retirer leur capital dès 50 ans",
        "Ils pourront cumuler les déductions fiscales de deux années"
      ],
      answer: [0],
      explain: "C'est une entorse à l'ordre bénéficiaire rigide du pilier 3a, motivée par les familles recomposées. Elle vaut aussi pour les personnes vivant en partenariat enregistré, qui pourront elles aussi privilégier leurs enfants."
    }),
    q({
      id: 'v624', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, union libre',
      q: "Pourquoi l'assurance de risque pur protège-t-elle particulièrement bien un partenaire vivant en union libre ?",
      choices: [
        "Parce que la clause bénéficiaire ne s'aligne pas sur l'ordre du droit successoral",
        "Parce que les héritiers légaux n'ont pas de réserve héréditaire",
        "Parce que le capital décès est exonéré d'impôt dans tous les cantons",
        "Parce que le partenaire est assimilé au conjoint par la LCA"
      ],
      answer: [0],
      explain: "Les héritiers du défunt ne peuvent donc pas contester le droit du partenaire à recevoir le capital décès. C'est le seul instrument qui met le concubin à l'abri de façon incontestable, là où un testament resterait exposé aux réserves héréditaires."
    }),
    q({
      id: 'v625', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, éléments de la prime',
      q: "À quel élément de la prime chacune de ces fonctions correspond-elle ?",
      cols: ['Prime de risque', 'Prime d\'épargne', 'Prime de frais'],
      rows: [
        "Couvrir les risques assurés d'après les tables de probabilités",
        "Former le capital versé à l'expiration du contrat",
        "Payer les frais d'acquisition, d'encaissement et d'administration",
        "Être rémunérée au taux technique approuvé par la FINMA"
      ],
      answer: [0, 1, 2, 1],
      explain: "La prime de risque dépend surtout de l'âge et du sexe de l'assuré ainsi que du montant de la prestation. La prime d'épargne et les intérêts produits au taux technique forment la réserve mathématique, qui doit égaler la somme d'assurance à l'échéance."
    }),
    q({
      id: 'v626', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, taux technique',
      q: "Pourquoi le taux technique est-il en général inférieur aux taux du marché des capitaux ?",
      choices: [
        "Parce que l'assureur doit le garantir pour toute la durée du contrat sans pouvoir prévoir l'évolution des taux",
        "Parce que la FINMA plafonne la rémunération des assurés",
        "Parce que les assureurs vie placent uniquement en obligations d'État",
        "Parce que la LCA interdit de dépasser 2 %"
      ],
      answer: [0],
      explain: "C'est une prudence calculée : l'assureur s'engage pour vingt ou trente ans sur un taux qu'il ne pourra plus modifier. De cette marge de sécurité naissent les excédents, qui sont ensuite redistribués aux clients."
    }),
    q({
      id: 'v627', chap: 'c6', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, excédents',
      q: "De quelles sources les excédents d'un assureur vie peuvent-ils provenir ?",
      choices: [
        "Un cours du risque plus favorable que prévu dans la tarification",
        "Un taux du marché supérieur au taux technique",
        "Des frais effectifs inférieurs à ceux qui avaient été prévus",
        "Une augmentation du nombre de contrats conclus",
        "Une hausse décidée par la FINMA"
      ],
      answer: [0, 1, 2],
      explain: "Les trois sources correspondent aux trois éléments de la prime : risque, épargne, frais. La participation n'est jamais garantie, mais ce qui a été donné ne peut être repris : les parts redistribuées appartiennent définitivement aux clients."
    }),
    q({
      id: 'v628', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, répartition des excédents',
      q: "Quel mode de répartition des excédents chacun de ces mécanismes décrit-il ?",
      cols: ['Bonus ou accumulation', 'Bonification d\'épargne', 'Réduction de la prime'],
      rows: [
        "Les excédents s'accumulent sur un compte séparé productif d'intérêts",
        "La somme d'assurance est augmentée — mode plutôt rare",
        "Le client paie l'année suivante une prime diminuée de sa part",
        "L'avoir final est versé en même temps que la somme d'assurance"
      ],
      answer: [0, 1, 2, 0],
      explain: "M. Tille illustre l'accumulation : 100 000 fr. de somme assurée plus 15 000 fr. d'excédents, versés ensemble à l'échéance. M. Valois illustre la réduction : une prime de 1 000 fr. ramenée à 920 fr. après une part de 80 fr."
    }),
    q({
      id: 'v629', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, conclusion du contrat',
      q: "À partir de quelle somme assurée un examen médical est-il en général exigé dans les assurances risque décès ?",
      choices: ["250 000 fr. environ", "100 000 fr. environ", "500 000 fr. environ", "Un examen est toujours exigé"],
      answer: [0],
      explain: "La limite dépend du type d'assurance et de la politique de l'entreprise, mais l'ordre de grandeur à citer est de 250 000 fr. En dessous, l'assureur s'en tient aux déclarations écrites du proposant."
    }),
    q({
      id: 'v630', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, délai de réponse',
      q: "De combien de temps l'assureur dispose-t-il pour se prononcer sur une proposition d'assurance vie ?",
      choices: [
        "14 jours, porté à 4 semaines si un examen médical est exigé",
        "14 jours dans tous les cas",
        "4 semaines dans tous les cas",
        "30 jours, porté à 60 jours si un examen médical est exigé"
      ],
      answer: [0],
      explain: "Le doublement du délai en cas d'examen médical s'explique par le temps nécessaire au rapport du médecin. Passé ce délai, l'assureur doit avoir fait connaître sa décision : accepter, accepter sous condition, ou refuser."
    }),
    q({
      id: 'v631', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, réserve, exclusion et surprime',
      q: "Quelle mesure chacune de ces descriptions désigne-t-elle ?",
      cols: ['Réserve', 'Exclusion', 'Surprime'],
      rows: [
        "Une maladie ne doit pas se déclarer dans les cinq premières années du contrat",
        "Un risque donné n'est pas couvert pendant toute la durée du contrat",
        "Un supplément de prime est perçu pour un risque de santé prévisible",
        "La couverture n'est amputée d'aucune manière"
      ],
      answer: [0, 1, 2, 2],
      explain: "La réserve est temporaire et conditionnelle, l'exclusion vaut toute la durée du contrat, et la surprime ne retire rien à la couverture : elle la fait simplement payer plus cher. Les trois peuvent se combiner dans une même acceptation."
    }),
    q({
      id: 'v632', chap: 'c6', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, rachat',
      q: "Quelles assurances peuvent faire l'objet d'un rachat ?",
      choices: [
        "Les assurances de capitaux",
        "Les assurances de rentes viagères avec restitution",
        "Les assurances risque décès pur",
        "Les assurances pour incapacité de gain"
      ],
      answer: [0, 1],
      explain: "Le rachat n'est possible que pour les assurances dont les prestations sont financées par la réserve mathématique. La valeur de rachat correspond à cette réserve, moins les frais d'acquisition non amortis — d'où son faible montant en début de contrat."
    }),
    q({
      id: 'v633', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Rostand meurt en laissant une femme, deux enfants et des dettes dépassant largement son avoir. Sa famille répudie la succession.",
      theme: 'Assurance vie, privilège successoral',
      q: "Que touchent sa femme et ses enfants, bénéficiaires d'une assurance vie qu'il avait conclue ?",
      choices: [
        "La somme d'assurance, immédiatement après le décès",
        "Rien : la répudiation emporte aussi l'assurance vie",
        "La somme d'assurance, après désintéressement des créanciers",
        "La seule valeur de rachat de la police"
      ],
      answer: [0],
      explain: "Grâce au privilège de droit successoral, la renonciation à la succession n'affecte pas les assurances vie. L'assurance est le seul bien que l'office des poursuites ne réalisera pas, dès lors que les bénéficiaires sont le conjoint, les enfants, les parents ou les frères et sœurs."
    }),
    q({
      id: 'v634', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Faro a conclu une assurance de capitaux avec clause bénéficiaire pour sa femme et ses deux enfants. Mis en poursuite, il voit l'office saisir son salaire et ses valeurs patrimoniales.",
      theme: 'Assurance vie, privilège en droit des poursuites',
      q: "La valeur de rachat de la police sera-t-elle réalisée ?",
      choices: [
        "Non : le conjoint et les enfants désignés bénéficiaires prioritaires sont privilégiés par la LCA",
        "Oui : la valeur de rachat est une valeur patrimoniale comme une autre",
        "Oui, mais seulement à concurrence de la moitié",
        "Non, parce que la police n'a pas encore atteint sa valeur de rachat"
      ],
      answer: [0],
      explain: "La LCA privilégie le conjoint et les enfants du preneur lorsqu'ils ont été désignés comme bénéficiaires prioritaires : la police ne peut alors être ni saisie ni tomber dans la masse en faillite. Elle reste dans les mains de la famille."
    }),
    q({
      id: 'v635', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Invalidité, trois barèmes',
      q: "Quel seuil d'entrée s'applique dans chaque régime pour ouvrir le droit à une rente d'invalidité ?",
      cols: ['10 %', '25 %', '40 %'],
      rows: [
        "L'assurance-invalidité AI",
        "La prévoyance professionnelle",
        "L'assurance-accidents LAA",
        "L'assurance vie privée selon les CGA"
      ],
      answer: [2, 2, 0, 1],
      explain: "Trois barèmes à ne pas confondre. L'AI et la PP démarrent à 40 % et versent la rente entière dès 70 %. La LAA démarre à 10 % sans paliers. L'assurance vie privée démarre à 25 % et verse la rente complète dès 66 %."
    }),
    q({
      id: 'v636', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, incapacité de gain',
      q: "À partir de quand le délai d'attente d'une assurance pour incapacité de gain commence-t-il à courir ?",
      choices: [
        "Au moment où l'invalidité a été reconnue",
        "Au premier jour de l'incapacité de travail",
        "À la conclusion du contrat",
        "Au moment où l'AI rend sa décision"
      ],
      answer: [0],
      explain: "Le délai peut être choisi librement et se situe en général entre 3 et 24 mois. Plus il est long, plus la prime est basse — M. Sali, qui peut financer lui-même douze mois, le fixe à douze mois et fait coïncider la fin du contrat avec sa rente AVS."
    }),
    q({
      id: 'v637', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, capital constant ou décroissant',
      q: "Quelle forme d'assurance risque décès convient à chaque situation ?",
      cols: ['Capital constant', 'Capital décroissant'],
      rows: [
        "Le besoin de fortune du bénéficiaire reste le même pendant la durée du contrat",
        "Le besoin diminue régulièrement, par exemple avec l'amortissement d'une hypothèque",
        "Protéger de jeunes enfants dont le coût ira croissant",
        "Garantir une dette hypothécaire réduite de 15 000 fr. par année"
      ],
      answer: [0, 1, 0, 1],
      explain: "La courbe de l'assurance épouse la courbe du besoin. Le capital décroissant permet en outre d'économiser sur les primes. Les époux Hess, qui amortissent 15 000 fr. par an, choisissent une somme qui décroît exactement du même montant."
    }),
    q({
      id: 'v638', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, assurance liée à un fonds',
      q: "Qui porte le risque et qu'est-il garanti dans chacune de ces formes ?",
      cols: ['Assurance de capitaux traditionnelle', 'Assurance vie liée à un fonds'],
      rows: [
        "L'assureur place la prime à ses risques et périls",
        "Le preneur décide lui-même du placement de sa prime d'épargne",
        "Un montant minimal rémunéré au taux technique est garanti",
        "Aucune somme n'est garantie, ou tout au plus un faible montant"
      ],
      answer: [0, 1, 0, 1],
      explain: "Tout le contrat bascule sur cette question. Dans le fonds, l'assuré peut espérer une plus-value si les marchés tiennent — il sera gagnant — mais il sera perdant dans le cas contraire. En cas de décès, le capital décès convenu reste cependant garanti en tout cas."
    }),
    q({
      id: 'v639', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, excédents dans l\'assurance liée à un fonds',
      q: "Sur quels éléments de la prime une assurance mixte liée à un fonds dégage-t-elle des excédents ?",
      choices: [
        "Sur la prime de risque et la prime de frais seulement",
        "Sur les trois éléments, comme une mixte classique",
        "Sur la prime d'épargne seulement",
        "Elle ne dégage jamais d'excédents"
      ],
      answer: [0],
      explain: "La prime d'épargne n'est plus rémunérée au taux technique mais placée en fonds : il ne peut donc y avoir d'excédent sur elle. Ces excédents sont en général réinvestis en parts de fonds, et la prestation en cas de vie n'ouvre aucune participation."
    }),
    q({
      id: 'v640', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, prestations selon la forme',
      q: "Que reçoit l'assuré encore en vie à l'échéance du contrat ?",
      cols: ['Rien', 'La somme d\'assurance et les excédents', 'La contre-valeur des parts de fonds, sans excédents'],
      rows: [
        "Une assurance risque décès",
        "Une assurance en cas de survie avec restitution",
        "Une assurance vie mixte",
        "Une assurance vie liée à un fonds"
      ],
      answer: [0, 1, 1, 2],
      explain: "L'assurance de risque ne verse rien à qui survit — c'est sa définition, et c'est pourquoi sa prime est faible. En contrepartie, les trois autres formes comportent une part d'épargne, que le fonds place sur le marché au lieu de la rémunérer au taux technique."
    }),
    q({
      id: 'v641', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, les quatre axes',
      q: "Sur quel axe de variation chacune de ces distinctions se situe-t-elle ?",
      cols: ['Début du versement', 'Durée du versement', 'Personnes assurées', 'Restitution'],
      rows: [
        "Rente immédiate ou rente différée",
        "Rente viagère ou rente temporaire",
        "Rente sur une tête ou sur deux têtes",
        "Avec ou sans remboursement du capital restant"
      ],
      answer: [0, 1, 2, 3],
      explain: "Quatre axes combinables : un produit de rente se décrit entièrement par ses quatre coordonnées. Pour répondre à un cas pratique, il suffit de reconstruire les quatre réglages à partir du besoin exprimé par le client."
    }),
    q({
      id: 'v642', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, viagère et temporaire',
      q: "À capital de départ identique, comment se comparent une rente temporaire et une rente viagère ?",
      choices: [
        "La rente temporaire est plus élevée, le capital étant réparti sur moins d'années",
        "La rente viagère est plus élevée, car elle est garantie",
        "Les deux sont équivalentes",
        "La rente temporaire est plus faible, car elle comporte une restitution"
      ],
      answer: [0],
      explain: "D'où la stratégie décrite par le support : concentrer le revenu sur les années où l'on peut encore en profiter. Nombreuses sont les personnes qui planifient une vie active jusqu'à 80 ans et préfèrent une rente temporaire plus généreuse."
    }),
    q({
      id: 'v643', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, restitution',
      q: "La restitution dans une rente de vieillesse : vrai ou faux ?",
      cols: VF,
      rows: [
        "Avec restitution, le capital restant échoit aux bénéficiaires au décès de l'assuré.",
        "La prestation de restitution est d'autant plus faible que l'assuré vit longtemps.",
        "Sans restitution, la rente est un peu plus élevée à capital de départ identique.",
        "Les rentes sans restitution conviennent aux personnes qui ont des proches à protéger."
      ],
      answer: [0, 0, 0, 1],
      explain: "C'est l'inverse : les personnes qui ont des proches optent le plus souvent pour la restitution, même au prix d'une rente moins élevée. Les rentes sans restitution conviennent à celles qui ne veulent pas désigner de bénéficiaires."
    }),
    q({
      id: 'v644', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, prêt sur police et nantissement',
      q: "Qu'est-ce qui distingue le prêt sur police du nantissement de la police ?",
      choices: [
        "Dans le prêt sur police, le prêteur est l'assureur lui-même ; dans le nantissement, c'est un tiers",
        "Le prêt sur police ne porte pas d'intérêts",
        "Le nantissement n'est possible que dans le pilier 3a",
        "Le prêt sur police éteint le contrat d'assurance"
      ],
      answer: [0],
      explain: "Dans le nantissement, la police ne fait que garantir le crédit d'une banque, et l'argent revient au créancier gagiste quand la prestation devient exigible. Dans les deux cas, la prestation finale est amputée d'autant."
    }),
    q({
      id: 'v645', chap: 'c6', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurances vie qualifiées, protection de la clientèle',
      q: "Quelles obligations s'imposent avant la conclusion d'une assurance vie qualifiée ?",
      choices: [
        "Remettre gratuitement une feuille d'information de base",
        "Procéder à une vérification du caractère approprié",
        "Documenter l'assurance conclue et les constatations faites",
        "Informer le preneur des rémunérations acceptées de tiers",
        "Obtenir l'autorisation préalable de la FINMA pour chaque contrat"
      ],
      answer: [0, 1, 2, 3],
      explain: "L'élément déterminant de l'assujettissement est le risque de perte potentiel dans le processus d'épargne. La vérification du caractère approprié n'est pas nécessaire lorsque le contrat est conclu à la demande du preneur sans conseil personnalisé préalable."
    })
  );
})();
