/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Questions, cinquième série — chapitre c2, premier pilier

   43 sections de cours : le chapitre le plus fourni du module.
   Cette série descend dans le détail des calculs — lacunes de
   cotisations, bonifications, échelle 44, 13e rente, splitting,
   système linéaire de l'AI, allocation pour impotent — et dans
   celui du financement.
   Montants valables dès le 1er janvier 2027.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const q = (o) => Object.assign({ lvl: 'off', chap: 'c2' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ───────── But et montants de référence ───────── */
    q({
      id: 'v2001', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Premier pilier, objectif de couverture',
      q: "Quel niveau de couverture le premier pilier vise-t-il ?",
      choices: [
        "Les besoins vitaux, c'est-à-dire une base d'existence",
        "Le maintien du niveau de vie antérieur",
        "Environ 60 % du dernier salaire",
        "La totalité du revenu perdu"
      ],
      answer: [0],
      explain: "L'expression est à prendre à la lettre : l'AVS et l'AI doivent couvrir les besoins vitaux, et les prestations complémentaires interviennent quand elles n'y suffisent pas. Le maintien du niveau de vie est l'objectif du deuxième pilier."
    }),
    q({
      id: 'v2002', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, rapport entre rente maximale et revenu déterminant',
      q: "Quel rapport lie la rente de vieillesse maximale annuelle au revenu annuel moyen qui y donne droit ?",
      choices: [
        "Le revenu vaut trois fois la rente : 3 × 30 720 = 92 160 fr.",
        "Le revenu vaut deux fois la rente : 2 × 30 720 = 61 440 fr.",
        "Le revenu vaut quatre fois la rente : 4 × 30 720 = 122 880 fr.",
        "Les deux montants sont égaux"
      ],
      answer: [0],
      explain: "Ce chiffre de 92 160 fr. est aussi la limite supérieure du salaire annuel LPP — c'est le pont entre le premier et le deuxième pilier, et le piège d'examen fonctionne dans les deux sens."
    }),
    q({
      id: 'v2003', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, montants mensuels de référence 2027',
      q: "À quoi correspond chacun de ces montants mensuels en 2027 ?",
      cols: ['1 280 fr.', '2 560 fr.', '3 840 fr.', '7 680 fr.'],
      rows: [
        "La rente de vieillesse minimale",
        "La rente de vieillesse maximale",
        "Le plafond des deux rentes d'un couple marié",
        "Le revenu moyen mensuel donnant droit à la rente maximale"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les quatre se déduisent les uns des autres : la maximale vaut le double de la minimale, le plafond du couple vaut 150 % de la maximale, et le revenu déterminant en vaut le triple. Un seul chiffre retenu suffit à reconstruire les autres."
    }),
    q({
      id: 'v2004', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS et AI, pourquoi elles s\'étudient ensemble',
      q: "Qu'est-ce que l'AVS et l'AI ont en commun ?",
      choices: [
        "Les mêmes caisses, les mêmes cotisations et la même échelle de rentes",
        "Le même cercle de bénéficiaires",
        "Le même mode de financement que les prestations complémentaires",
        "Les mêmes prestations"
      ],
      answer: [0],
      explain: "Les différences se rencontrent surtout au niveau des prestations : l'AVS couvre la vieillesse et le décès, l'AI l'invalidité. Tout le reste — affiliation, cotisations, calcul du revenu déterminant, échelle 44 — est commun."
    }),
    q({
      id: 'v2005', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS/AI, nombre de versements annuels',
      q: "Combien de fois par an chacune de ces rentes est-elle versée ?",
      cols: ['12 fois', '13 fois'],
      rows: [
        "La rente de vieillesse AVS",
        "La rente d'invalidité AI",
        "La rente de veuve AVS",
        "La rente d'orphelin AVS"
      ],
      answer: [1, 0, 0, 0],
      explain: "La 13e rente, introduite en 2026, ne concerne que les rentes de vieillesse. Les rentes de survivants et d'invalidité restent à douze versements — c'est une distinction que l'examen teste volontiers."
    }),

    /* ───────── Lacunes de cotisations ───────── */
    q({
      id: 'v2006', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, années de jeunesse',
      q: "Combien d'années de cotisations les années de jeunesse permettent-elles au maximum de récupérer ?",
      choices: ["Trois", "Deux", "Cinq", "Une seule"],
      answer: [0],
      explain: "Il faut avoir versé des cotisations AVS entre 18 et 20 ans, ce qui vise typiquement les apprentis. C'est l'un des trois moyens de combler une lacune, avec les mois d'appoint et le rattrapage."
    }),
    q({
      id: 'v2007', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, mois d\'appoint, condition',
      q: "À quelle condition les mois d'appoint peuvent-ils combler une lacune de cotisations ?",
      choices: [
        "La lacune doit être antérieure au 1er janvier 1979, et la personne devait être assurée ou pouvoir le devenir",
        "La lacune doit dater de moins de cinq ans",
        "La personne doit avoir cotisé entre 18 et 20 ans",
        "La personne doit avoir vécu dix ans en Suisse"
      ],
      answer: [0],
      explain: "Les mois d'appoint ne concernent donc que des carrières anciennes, ce qui les rend de plus en plus rares. Chacun des trois moyens a sa condition propre, et elles ne se confondent pas."
    }),
    q({
      id: 'v2008', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, barème des mois d\'appoint',
      q: "Combien de mois d'appoint selon le total des années entières de cotisation ?",
      cols: ['Jusqu\'à 12 mois', 'Jusqu\'à 24 mois', 'Jusqu\'à 36 mois'],
      rows: [
        "De 20 à 26 années de cotisation",
        "De 27 à 33 années de cotisation",
        "34 années et plus"
      ],
      answer: [0, 1, 2],
      explain: "Le barème récompense la longueur de la carrière : plus l'assuré a cotisé, plus il peut combler. Rappel : un an de lacune coûte environ 2,3 % de la rente complète, puisqu'elle se calcule sur 44 années."
    }),
    q({
      id: 'v2009', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, rattrapage des cotisations',
      q: "Sur quelle période un assuré peut-il rattraper des cotisations dues et non versées ?",
      choices: [
        "Les cinq dernières années, pas davantage",
        "Les dix dernières années",
        "Toute sa carrière, sans limite",
        "Les trois dernières années"
      ],
      answer: [0],
      explain: "Au-delà, la lacune est définitive et pèse sur la rente à vie. C'est pourquoi il vaut la peine de demander un extrait de compte individuel bien avant la retraite : passé cinq ans, plus rien ne se répare."
    }),
    q({
      id: 'v2010', type: 'grid', pts: 2, cx: 'Moyenne',
      ctx: "M. Fric a étudié à Genève de 1982 à 1986 en payant les cotisations des personnes non actives, a fait un tour du monde de douze mois en 1988 sans cotiser, puis une seconde formation aux États-Unis de 1995 à 1997.",
      theme: 'AVS, origine des lacunes de cotisations',
      q: "Ces périodes créent-elles une lacune de cotisations ?",
      cols: ['Lacune', 'Pas de lacune'],
      rows: [
        "Les années d'études à Genève, de 1982 à 1986",
        "Le tour du monde de 1988",
        "La formation aux États-Unis, de 1995 à 1997"
      ],
      answer: [1, 0, 0],
      explain: "Les années d'études en Suisse ne créent aucune lacune puisqu'il a cotisé comme personne non active : ce sont les années passées à l'étranger qui coûtent. Au total, quatre années manquent, soit environ 10 % de la rente complète."
    }),
    q({
      id: 'v2011', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, formule de la rente partielle',
      q: "Comment calcule-t-on une rente partielle ?",
      choices: [
        "Rente complète × années de cotisations payées ÷ années de cotisations dues",
        "Rente complète − 2,3 % par année manquante",
        "Rente complète × années de cotisations dues ÷ années payées",
        "Rente complète ÷ nombre d'années manquantes"
      ],
      answer: [0],
      explain: "La formule est une simple règle de trois. Elle n'a rien à voir avec le revenu : les lacunes réduisent la rente lue dans l'échelle 44, quel que soit le niveau de ce revenu."
    }),
    q({
      id: 'v2012', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Fric totalise 40 années de cotisations au lieu de 44. Sur un revenu annuel moyen de 60 000 fr., l'échelle 44 de 2027 lui donnerait 2 130 fr.",
      theme: 'AVS, calcul chiffré de la rente partielle',
      q: "Quelle rente touchera-t-il, et que lui coûtent ses lacunes ?",
      choices: [
        "1 936 fr., soit 194 fr. de moins par mois",
        "1 936 fr., soit 94 fr. de moins par mois",
        "2 030 fr., soit 100 fr. de moins par mois",
        "1 740 fr., soit 390 fr. de moins par mois"
      ],
      answer: [0],
      explain: "2 130 × 40 ÷ 44 = 1 936 fr. Les quatre années manquantes lui coûtent 194 fr. par mois, et cela à vie — un rappel utile de ce que représente une année de cotisation non versée."
    }),

    /* ───────── Revenu déterminant et bonifications ───────── */
    q({
      id: 'v2013', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS, composition du revenu annuel moyen déterminant',
      q: "Qu'entre-t-il dans le revenu annuel moyen déterminant d'une personne non mariée ?",
      choices: [
        "La somme de tous les revenus annuels inscrits sur les comptes individuels",
        "Le facteur de revalorisation, qui multiplie cette somme",
        "Les bonifications pour tâches éducatives ou pour tâches d'assistance",
        "Le nombre d'années de cotisations, par lequel on divise le tout",
        "Le rendement de la fortune de l'assuré"
      ],
      answer: [0, 1, 2, 3],
      explain: "La fortune n'intervient jamais dans le calcul d'une rente ; elle ne joue que pour fixer les cotisations des personnes sans activité lucrative et pour les prestations complémentaires."
    }),
    q({
      id: 'v2014', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, nature des bonifications',
      q: "Que sont exactement les bonifications pour tâches éducatives ou d'assistance ?",
      choices: [
        "Des majorations du revenu, prises en compte uniquement lors du calcul de la rente",
        "Des prestations en espèces versées chaque mois",
        "Des réductions de cotisations accordées aux parents",
        "Des années de cotisations fictives ajoutées à la carrière"
      ],
      answer: [0],
      explain: "Personne ne les touche sur son compte en banque : elles gonflent le revenu déterminant, donc la position dans l'échelle 44, et c'est tout. Confondre majoration de revenu et prestation en espèces est l'erreur classique sur ce point."
    }),
    q({
      id: 'v2015', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, conditions de la bonification pour tâches éducatives',
      q: "Qui a droit à une bonification pour tâches éducatives ?",
      choices: [
        "Celui qui a exercé l'autorité parentale sur un ou plusieurs enfants de moins de 16 ans, pour chaque année concernée",
        "Celui qui a eu des enfants, quel que soit leur âge",
        "Celui qui a cessé de travailler pour élever ses enfants",
        "Celui qui a des enfants de moins de 20 ans en formation"
      ],
      answer: [0],
      explain: "C'est l'autorité parentale qui compte, pas la garde ni l'interruption d'activité : un parent qui a travaillé à plein temps y a droit comme un autre. La bonification est accordée automatiquement, sans démarche."
    }),
    q({
      id: 'v2016', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, démarche selon le type de bonification',
      q: "Quelle démarche chaque bonification exige-t-elle ?",
      cols: ['Accordée automatiquement', 'Demande écrite, renouvelable chaque année'],
      rows: [
        "La bonification pour tâches éducatives",
        "La bonification pour tâches d'assistance"
      ],
      answer: [0, 1],
      explain: "La bonification pour tâches d'assistance vise celui qui prend en charge des parents nécessitant des soins. Elle doit être demandée chaque année auprès de la caisse cantonale de compensation — un oubli se traduit par une année perdue."
    }),
    q({
      id: 'v2017', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, cumul des bonifications',
      q: "Une même personne peut-elle cumuler, pour une même année, une bonification pour tâches éducatives et une bonification pour tâches d'assistance ?",
      choices: [
        "Non : les deux bonifications ne sont pas cumulables",
        "Oui, sans restriction",
        "Oui, mais la seconde est réduite de moitié",
        "Oui, à condition d'en faire la demande écrite"
      ],
      answer: [0],
      explain: "Celui qui élève un enfant de moins de 16 ans tout en s'occupant d'un parent dépendant ne touche qu'une bonification. C'est l'un des trois pièges classiques de cette leçon."
    }),
    q({
      id: 'v2018', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, années comptées pour la bonification éducative',
      q: "Ces années comptent-elles pour la bonification pour tâches éducatives ?",
      cols: ['Comptée', 'Pas comptée'],
      rows: [
        "L'année de naissance de l'enfant",
        "L'année où l'enfant atteint 16 ans",
        "L'année des 10 ans de l'enfant"
      ],
      answer: [1, 0, 0],
      explain: "L'année de naissance n'est pas comptée, mais celle des 16 ans l'est en totalité, et non au pro rata : la bonification porte donc sur seize années civiles au plus, quel que soit le mois de naissance."
    }),
    q({
      id: 'v2019', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, bonifications des personnes mariées',
      q: "Comment la bonification est-elle attribuée aux personnes mariées ?",
      choices: [
        "Répartie par moitié entre les deux conjoints, en fonction de la durée du mariage",
        "Attribuée entièrement au conjoint qui a le revenu le plus faible",
        "Attribuée entièrement à la mère",
        "Attribuée entièrement au conjoint qui exerce l'autorité parentale"
      ],
      answer: [0],
      explain: "Le partage suit la même logique que le splitting des revenus, et s'effectue d'ailleurs en même temps. Pour les années hors mariage, la bonification revient en entier au parent qui exerçait l'autorité parentale."
    }),
    q({
      id: 'v2020', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, montant de la bonification',
      q: "À combien se monte une bonification pour tâches éducatives ou d'assistance ?",
      choices: [
        "Au triple de la rente de vieillesse annuelle minimale en vigueur à la naissance du droit à la rente",
        "Au double de la rente annuelle minimale",
        "Au montant de la rente annuelle minimale",
        "À 40 % de la rente annuelle maximale"
      ],
      answer: [0],
      explain: "En 2027, la rente minimale annuelle sur douze mois étant de 15 360 fr., la bonification annuelle approche 46 000 fr. de revenu fictif. Elle se détermine au moment où le droit à la rente naît, pas année par année."
    }),

    /* ───────── Échelle 44 ───────── */
    q({
      id: 'v2021', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, échelle 44',
      q: "L'échelle 44 : vrai ou faux ?",
      cols: VF,
      rows: [
        "Elle est publiée par l'OFAS.",
        "Il faut toujours utiliser la version la plus récente, les rentes étant adaptées au renchérissement.",
        "Sa première colonne donne la rente de vieillesse complète.",
        "Elle donne directement le montant d'une rente partielle."
      ],
      answer: [0, 0, 0, 1],
      explain: "L'échelle ne donne que la rente complète : la réduction pour lacunes se calcule ensuite, par une règle de trois. Les autres colonnes — veuve, orphelin, rente majorée — se déduisent toutes de la première."
    }),
    q({
      id: 'v2022', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Deux assurés ont respectivement un revenu annuel moyen déterminant de 92 160 fr. et de 150 000 fr.",
      theme: 'AVS, plafonnement de l\'échelle 44',
      q: "Quelle différence de rente cela fait-il ?",
      choices: [
        "Aucune : les deux touchent 2 560 fr., la rente plafonnant dès 92 160 fr.",
        "Le second touche environ 4 100 fr.",
        "Le second touche 10 % de plus",
        "Le second touche 3 840 fr., le plafond du couple"
      ],
      answer: [0],
      explain: "Au-delà de 92 160 fr., un revenu plus élevé n'apporte plus rien dans le premier pilier. C'est précisément la raison d'être du deuxième et du troisième pilier pour les hauts revenus."
    }),
    q({
      id: 'v2023', type: 'grid', pts: 2, cx: 'Moyenne',
      ctx: "Un assuré a un revenu annuel moyen déterminant de 46 080 fr. et une carrière complète. L'échelle 44 de 2027 lui attribue une rente de vieillesse de 1 946 fr.",
      theme: 'AVS, lecture des colonnes de l\'échelle 44',
      q: "Quels montants l'échelle donne-t-elle pour ce même revenu ?",
      cols: ['778 fr.', '1 556 fr.', '1 946 fr.'],
      rows: [
        "La rente de vieillesse",
        "La rente de veuve ou de veuf, à 80 %",
        "La rente d'orphelin ou pour enfant, à 40 %"
      ],
      answer: [2, 1, 0],
      explain: "1 946 × 80 % = 1 556 fr. et 1 946 × 40 % = 778 fr. Toutes les colonnes de l'échelle se calculent ainsi à partir de la première : il suffit de retenir les deux pourcentages."
    }),

    /* ───────── 13e rente ───────── */
    q({
      id: 'v2024', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, 13e rente, date et modalité',
      q: "Quand la 13e rente de vieillesse est-elle versée ?",
      choices: [
        "Chaque année en décembre, en même temps que la rente de ce mois, depuis 2026",
        "En deux fois, en juin et en décembre, depuis 2025",
        "En janvier de l'année suivante, depuis 2026",
        "À la date anniversaire du départ à la retraite, depuis 2027"
      ],
      answer: [0],
      explain: "Le premier versement a eu lieu en décembre 2026. Elle correspond à un douzième de la rente de vieillesse annuelle et revient à qui a droit à une rente de vieillesse ce mois-là."
    }),
    q({
      id: 'v2025', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS, 13e rente, éléments exclus du calcul',
      q: "Qu'est-ce qui n'est pas pris en compte dans le calcul de la 13e rente ?",
      choices: [
        "Les rentes pour enfants",
        "Les rentes complémentaires",
        "Les suppléments de rente des femmes de la génération transitoire AVS 21",
        "La rente de vieillesse elle-même"
      ],
      answer: [0, 1, 2],
      explain: "La 13e rente se calcule sur la seule rente de vieillesse de base. Les suppléments de la génération transitoire sont donc versés douze fois, alors que la rente à laquelle ils s'ajoutent l'est treize fois."
    }),
    q({
      id: 'v2026', type: 'single', pts: 1, cx: 'Simple',
      theme: 'AVS, 13e rente, démarche',
      q: "Faut-il demander la 13e rente de vieillesse ?",
      choices: [
        "Non : elle est versée automatiquement",
        "Oui, par formulaire officiel chaque année",
        "Oui, une seule fois, lors de la demande de rente",
        "Oui, auprès de la caisse cantonale de compensation"
      ],
      answer: [0],
      explain: "C'est l'une des rares prestations du premier pilier qui ne suppose aucune démarche — à la différence de la rente elle-même, de l'allocation pour impotent, de la bonification pour tâches d'assistance et des prestations complémentaires."
    }),
    q({
      id: 'v2027', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, base de calcul des montants charnières',
      q: "Sur quel montant les charnières de la LPP se calculent-elles ?",
      cols: ['30 720 fr., soit 12 mois', '33 280 fr., soit 13 mois'],
      rows: [
        "Le seuil d'entrée LPP, trois quarts de la rente",
        "La déduction de coordination, sept huitièmes de la rente",
        "La limite supérieure du salaire annuel LPP, trois fois la rente"
      ],
      answer: [0, 0, 0],
      explain: "Les trois se calculent toujours sur douze mois : 23 040, 26 880 et 92 160 fr. Appliquer le chiffre de la 13e rente aux calculs LPP est le piège le plus coûteux du module — il fausse tout le salaire coordonné."
    }),
    q({
      id: 'v2028', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, montants annuels 13e rente comprise',
      q: "À quoi correspond chacun de ces montants annuels dès 2027 ?",
      cols: ['16 640 fr.', '33 280 fr.', '49 920 fr.'],
      rows: [
        "La rente minimale annuelle, 13e comprise",
        "La rente maximale annuelle, 13e comprise",
        "La rente maximale annuelle d'un couple marié, 13e comprise"
      ],
      answer: [0, 1, 2],
      explain: "1 280 × 13, 2 560 × 13 et 3 840 × 13. Ces trois montants sont ceux qui sont effectivement versés ; ils ne servent jamais aux calculs de la prévoyance professionnelle."
    }),

    /* ───────── Départ à la retraite et couple ───────── */
    q({
      id: 'v2029', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, premier versement de la rente',
      q: "À partir de quand la rente de vieillesse est-elle versée ?",
      choices: [
        "Dès le mois qui suit celui où l'âge de référence est atteint",
        "Dès le mois où l'âge de référence est atteint",
        "Dès le 1er janvier qui suit l'âge de référence",
        "Dès le dépôt de la demande, avec effet rétroactif de six mois"
      ],
      answer: [0],
      explain: "M. Verdun, 65 ans le 3 mars 2025, reçoit sa rente dès le 1er avril 2025. La règle est la même pour l'anticipation et l'ajournement, AVS 21 permettant désormais de choisir librement le mois du départ."
    }),
    q({
      id: 'v2030', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Mme Verdun, née en 1961, a 64 ans le 10 octobre 2025.",
      theme: 'AVS 21, date d\'ouverture du droit',
      q: "Quand recevra-t-elle sa première rente de vieillesse ?",
      choices: [
        "Le 1er février 2026",
        "Le 1er novembre 2025",
        "Le 1er janvier 2026",
        "Le 1er mai 2026"
      ],
      answer: [0],
      explain: "L'âge de référence des femmes nées en 1961 est de 64 ans et 3 mois, atteint le 10 janvier 2026 ; la rente commence le mois suivant. Il faut donc combiner deux règles : le relèvement par cohorte et le décalage d'un mois."
    }),
    q({
      id: 'v2031', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, calcul du plafond du couple',
      q: "Comment obtient-on le plafond des deux rentes d'un couple marié ?",
      choices: [
        "150 % de la rente de vieillesse maximale simple, soit 2 560 × 150 % = 3 840 fr.",
        "200 % de la rente maximale simple, soit 5 120 fr.",
        "Le double de la rente minimale, soit 2 560 fr.",
        "Trois fois la rente minimale, soit 3 840 fr."
      ],
      answer: [0],
      explain: "Si le total des deux rentes individuelles dépasse ce plafond, elles sont réduites proportionnellement. Chaque conjoint reçoit néanmoins sa propre rente, versée au moment où il atteint individuellement l'âge de référence."
    }),
    q({
      id: 'v2032', type: 'single', pts: 1, cx: 'Simple',
      theme: 'AVS, partenariat enregistré',
      q: "Comment les personnes ayant conclu un partenariat enregistré sont-elles traitées dans l'AVS ?",
      choices: [
        "Elles sont assimilées aux couples mariés",
        "Elles sont traitées comme des personnes seules",
        "Elles sont assimilées aux couples en union libre",
        "Elles relèvent d'un régime spécial"
      ],
      answer: [0],
      explain: "Plafonnement et splitting leur sont donc applicables. En matière de survivants, le partenaire survivant prend la position d'un veuf — et donc, jusqu'à la révision en cours, le régime le moins favorable."
    }),
    q({
      id: 'v2033', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Mme Verdun n'a pas exercé d'activité lucrative pendant son mariage.",
      theme: 'AVS, effet du splitting',
      q: "Quel effet le splitting a-t-il sur sa rente ?",
      choices: [
        "Il lui crédite la moitié du revenu moyen de son mari et augmente donc sa rente",
        "Il n'a aucun effet, faute de revenu propre",
        "Il réduit sa rente au profit de celle de son mari",
        "Il lui attribue la totalité du revenu de son mari"
      ],
      answer: [0],
      explain: "Le splitting corrige le déséquilibre créé par une répartition inégale du travail rémunéré dans le couple. L'opération est réciproque : la moitié du revenu de l'épouse est créditée au compte du mari."
    }),
    q({
      id: 'v2034', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, étendue du splitting',
      q: "Sur quoi le partage porte-t-il, en plus des revenus du mariage ?",
      choices: [
        "Sur les bonifications pour tâches éducatives et pour tâches d'assistance",
        "Sur les avoirs de prévoyance professionnelle",
        "Sur les prestations complémentaires déjà perçues",
        "Sur les années de cotisations"
      ],
      answer: [0],
      explain: "Le partage des bonifications se fait en même temps que celui des revenus. Les avoirs LPP, eux, ne sont partagés qu'en cas de divorce, et selon un mécanisme propre au deuxième pilier."
    }),

    /* ───────── Rente pour enfant et impotence ───────── */
    q({
      id: 'v2035', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, durée de la rente pour enfant',
      q: "La rente pour enfant est-elle encore versée dans ces situations ?",
      cols: ['Versée', 'Plus versée'],
      rows: [
        "L'enfant a 16 ans et va à l'école",
        "L'enfant a 20 ans et suit un apprentissage",
        "L'enfant a 24 ans et termine ses études universitaires",
        "L'enfant a 26 ans et poursuit un doctorat"
      ],
      answer: [0, 0, 0, 1],
      explain: "La limite absolue est le 25e anniversaire révolu, quelle que soit la formation en cours. En l'absence de formation, la rente s'arrête au 18e anniversaire."
    }),
    q({
      id: 'v2036', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Bloc, 65 ans, touche une rente de vieillesse de 2 100 fr. Son fils, né alors qu'il avait 53 ans, a aujourd'hui 12 ans.",
      theme: 'AVS, montant de la rente pour enfant',
      q: "Quel montant s'ajoute à sa rente ?",
      choices: ["840 fr.", "1 680 fr.", "420 fr.", "1 050 fr."],
      answer: [0],
      explain: "2 100 × 40 % = 840 fr. La rente pour enfant est un pourcentage de la rente du parent retraité, pas de la rente maximale : deux retraités touchant des rentes différentes recevront des rentes pour enfant différentes."
    }),
    q({
      id: 'v2037', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, allocation pour impotent, barème 2027',
      q: "Quel pourcentage de la rente de vieillesse minimale chaque degré d'impotence donne-t-il ?",
      cols: ['20 %', '50 %', '80 %'],
      rows: ["Impotence légère", "Impotence moyenne", "Impotence grave"],
      answer: [0, 1, 2],
      explain: "Appliqués à la rente minimale de 1 280 fr., ces taux donnent 256, 640 et 1 024 fr. par mois en 2027. Le support imprime encore la fourchette « 252 à 1 008 », qui est celle de 2026 : seul l'exemple a été mis à jour."
    }),
    q({
      id: 'v2038', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, délai de carence de l\'allocation pour impotent',
      q: "Quel délai de carence s'applique à l'allocation pour impotent ?",
      choices: [
        "L'impotence doit avoir duré au moins six mois sans interruption",
        "Un an, comme pour la rente d'invalidité",
        "Trois mois",
        "Aucun délai de carence"
      ],
      answer: [0],
      explain: "S'y ajoute la condition du domicile en Suisse. L'impotence se définit par l'incapacité d'accomplir les actes ordinaires de la vie — se lever, s'habiller, se laver, manger — sans l'aide de tiers."
    }),
    q({
      id: 'v2039', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS/AI, base de calcul de l\'allocation pour impotent',
      q: "Sur quelle rente l'allocation pour impotent se calcule-t-elle ?",
      cols: ['La rente de vieillesse minimale', 'La rente de vieillesse maximale'],
      rows: [
        "L'allocation pour impotent de l'AVS",
        "L'allocation pour impotent de l'AI"
      ],
      answer: [0, 1],
      explain: "C'est pourquoi le même degré d'impotence vaut le double à l'AI : 80 % de 2 560 fr. font 2 048 fr., contre 1 024 fr. à l'AVS. La logique est qu'un invalide en âge de travailler supporte ces charges plus longtemps."
    }),
    q({
      id: 'v2040', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, allocation pour impotent en établissement',
      q: "Pourquoi l'allocation pour impotent de l'AI peut-elle descendre jusqu'à 128 fr. par mois ?",
      choices: [
        "Parce que les montants sont réduits au quart lorsque la personne vit en établissement",
        "Parce que le degré d'impotence est alors réduit d'office",
        "Parce que l'AVS prend le relais en établissement",
        "Parce que les frais de l'établissement sont déduits de l'allocation"
      ],
      answer: [0],
      explain: "Le quart de 512 fr., montant d'une impotence légère à domicile, donne 128 fr. L'allocation vise les dépenses d'aide et de surveillance : en foyer, l'essentiel de cette aide est déjà fourni et facturé autrement."
    }),

    /* ───────── Survivants ───────── */
    q({
      id: 'v2041', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, but de la rente de survivants',
      q: "Quel est le but de la rente de survivants ?",
      choices: [
        "Empêcher que le décès d'un conjoint ne mette financièrement en difficulté l'autre conjoint et ses enfants",
        "Rembourser les cotisations versées par le défunt",
        "Couvrir les frais funéraires",
        "Maintenir le niveau de vie antérieur du ménage"
      ],
      answer: [0],
      explain: "Comme toute prestation du premier pilier, elle ne vise que la base d'existence. Trois prestations la composent : la rente de veuve, la rente de veuf et la rente d'orphelin."
    }),
    q({
      id: 'v2042', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, coexistence de deux rentes du premier pilier',
      q: "Que reçoit une personne ayant droit en même temps à une rente de vieillesse et à une rente de veuve ?",
      choices: [
        "Seulement la rente la plus élevée des deux",
        "Les deux rentes cumulées",
        "Les deux rentes, réduites chacune de moitié",
        "La somme des deux, plafonnée à 150 % de la rente maximale"
      ],
      answer: [0],
      explain: "On ne cumule jamais deux rentes du premier pilier, et la même règle vaut entre une rente d'invalidité et une rente de survivant. Un correctif existe cependant en faveur des petites rentes."
    }),
    q({
      id: 'v2043', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Une veuve a un revenu annuel moyen déterminant de 61 440 fr., ce qui lui donne une rente ordinaire de 2 150 fr.",
      theme: 'AVS, majoration de 20 % pour veuves et veufs',
      q: "Quelle sera sa rente majorée ?",
      choices: [
        "2 560 fr., la majoration étant plafonnée à la rente maximale",
        "2 580 fr., soit exactement 20 % de plus",
        "2 150 fr. : la majoration ne s'applique pas à ce niveau de revenu",
        "3 840 fr., le plafond du couple"
      ],
      answer: [0],
      explain: "2 150 × 120 % donnerait 2 580 fr., mais la majoration cesse de produire son effet dès que le plafond de 2 560 fr. est atteint. C'est l'objet de la deuxième colonne de l'échelle 44."
    }),

    /* ───────── AI ───────── */
    q({
      id: 'v2044', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, principe directeur',
      q: "Que signifie le principe « la réadaptation prime la rente » ?",
      choices: [
        "L'invalide ne peut faire valoir son droit à la rente que lorsque les mesures de réhabilitation n'ont pas atteint leur but",
        "Les mesures de réadaptation sont financées sur le budget des rentes",
        "La rente est versée pendant la réadaptation, puis supprimée",
        "La réadaptation est obligatoire pour tout bénéficiaire de rente"
      ],
      answer: [0],
      explain: "L'idée de base est que toute personne en âge de travailler doit, dans toute la mesure du possible, pourvoir à son entretien. C'est la clé de toute question sur l'AI : la rente est un échec, pas un objectif."
    }),
    q({
      id: 'v2045', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AI, portée des mesures selon leur nature',
      q: "Jusqu'à quel âge l'AI accorde-t-elle chaque type de mesure ?",
      cols: ['Jusqu\'à 20 ans seulement', 'Sans limite d\'âge liée à la mesure'],
      rows: [
        "Les mesures d'ordre médical",
        "Les mesures d'ordre professionnel",
        "Les mesures d'ordre scolaire",
        "Les moyens et appareils auxiliaires"
      ],
      answer: [0, 1, 1, 1],
      explain: "Seul le volet médical est limité à 20 ans ; au-delà, c'est l'assurance obligatoire des soins qui prend le relais. Les moyens auxiliaires servent à développer l'autonomie du handicapé dans sa vie professionnelle et privée."
    }),
    q({
      id: 'v2046', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AI, les quatre conditions du droit à la rente',
      q: "Lesquelles de ces exigences font partie des quatre conditions légales de la rente AI ?",
      choices: [
        "Une incapacité de gain : l'assuré ne peut plus pourvoir à son entretien, ou qu'en partie",
        "Avoir 18 ans révolus",
        "Un délai d'attente d'une année avec une incapacité de travail d'au moins 40 % sans interruption notable",
        "Compter au moins trois années de cotisations",
        "Avoir épuisé son droit aux indemnités journalières de maladie"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les quatre sont cumulatives. Noter les deux chiffres du délai d'attente : une année de durée, et 40 % d'incapacité constante — en dessous de ce seuil, le délai ne court pas."
    }),
    q({
      id: 'v2047', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AI, incapacité de travail et incapacité de gain',
      q: "À quelle notion chaque élément se rattache-t-il ?",
      cols: ['Incapacité de travail', 'Incapacité de gain'],
      rows: [
        "C'est le médecin qui la constate, pendant le délai d'attente d'une année",
        "Ce sont les autorités AI qui la constatent, après l'expiration du délai d'attente",
        "Elle se mesure à l'atteinte à la santé",
        "Elle se mesure à la diminution de la capacité de gain"
      ],
      answer: [0, 1, 0, 1],
      explain: "La distinction décide du dossier. Mme Coray, calligraphe allergique à ses couleurs, est en incapacité de travail selon son médecin, mais pas en incapacité de gain : elle peut occuper un autre poste sans contact avec la peinture."
    }),
    q({
      id: 'v2048', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AI, mesure du degré d\'invalidité',
      q: "Comment le degré d'invalidité se mesure-t-il selon la personne ?",
      cols: ['À la perte de gain causée par le handicap', 'À la diminution de la capacité à accomplir les tâches habituelles'],
      rows: [
        "Une personne exerçant une activité lucrative",
        "Une personne sans activité lucrative"
      ],
      answer: [0, 1],
      explain: "Pour la personne active, on compare en pourcentage le revenu avant et après l'invalidité. Pour la personne non active — une femme au foyer par exemple — l'évaluation porte sur les travaux habituels du ménage."
    }),
    q({
      id: 'v2049', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Mme Rosier, femme au foyer, a subi une hémorragie cérébrale. Son degré d'invalidité est fixé à 45 %.",
      theme: 'AI, calcul dans la tranche 40 à 49 %',
      q: "Quelle fraction de la rente entière lui revient ?",
      choices: ["37,5 %", "45 %", "25 %", "50 %"],
      answer: [0],
      explain: "Dans la tranche 40 à 49 %, on part de 25 % à 40 % et on ajoute 2,5 points par point de degré : 25 + (5 × 2,5) = 37,5 %. C'est la seule tranche où un calcul est nécessaire."
    }),
    q({
      id: 'v2050', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AI, système linéaire par tranches',
      q: "Quelle fraction de rente correspond à chaque degré d'invalidité ?",
      cols: ['Pas de rente', '37,5 %', '58 %', '100 %'],
      rows: [
        "Un degré de 39 %",
        "Un degré de 45 %",
        "Un degré de 58 %",
        "Un degré de 72 %"
      ],
      answer: [0, 1, 2, 3],
      explain: "Quatre tranches à connaître : rien en dessous de 40 %, un calcul de 40 à 49 %, la rente égale au degré de 50 à 69 %, et la rente entière dès 70 %. M. Adan, menuisier à 58 %, touche donc 58 % de la rente."
    }),
    q({
      id: 'v2051', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, révision du degré d\'invalidité',
      q: "Quand une modification du degré d'invalidité a-t-elle un effet sur une rente AI en cours ?",
      choices: [
        "Lorsque le degré varie d'au moins 5 % ou augmente à 100 %",
        "Lorsque le degré varie d'au moins 10 %",
        "À chaque variation, si minime soit-elle",
        "Seulement lors de la révision quinquennale d'office"
      ],
      answer: [0],
      explain: "C'est l'art. 17 al. 2 LPGA. Le seuil évite de recalculer une rente pour une variation insignifiante, et il joue dans les deux sens : une amélioration de 3 % ne fait pas baisser la rente."
    }),
    q({
      id: 'v2052', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, ce que le degré d\'invalidité détermine',
      q: "Que le degré d'invalidité indique-t-il exactement ?",
      choices: [
        "Quel pourcentage de la rente complète l'assuré reçoit, sans rien dire du montant de celle-ci",
        "Le montant en francs de la rente",
        "La durée pendant laquelle la rente sera versée",
        "Le nombre d'années de cotisations prises en compte"
      ],
      answer: [0],
      explain: "Le montant se calcule exactement comme une rente de vieillesse, en trois étapes : revenu annuel moyen déterminant, lecture dans l'échelle 44, réduction éventuelle pour lacunes — et seulement ensuite application du degré."
    }),
    q({
      id: 'v2053', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, supplément de carrière',
      q: "Qu'est-ce que le supplément de carrière, propre au calcul de la rente AI ?",
      choices: [
        "Une majoration qui compense la progression de salaire qu'une personne devenue invalide jeune n'a pas pu réaliser",
        "Une majoration accordée après vingt ans de rente",
        "Un supplément pour les assurés ayant changé plusieurs fois de métier",
        "Une bonification pour les années d'apprentissage"
      ],
      answer: [0],
      explain: "Sans ce correctif, le revenu déterminant resterait figé sur des salaires de début de carrière et la rente en souffrirait toute la vie. Il n'existe pas dans l'AVS, dont les assurés ont eu le temps de faire leur carrière."
    }),
    q({
      id: 'v2054', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, extinction de la rente à l\'âge de référence',
      q: "Que devient la rente AI lorsque son bénéficiaire atteint l'âge de référence ?",
      choices: [
        "Elle est remplacée par la rente de vieillesse",
        "Elle est supprimée sans contrepartie",
        "Elle continue d'être versée en parallèle de la rente AVS",
        "Elle est convertie en prestations complémentaires"
      ],
      answer: [0],
      explain: "Le bénéficiaire ne perd rien, il change de régime. Les trois causes d'extinction restent le décès, la disparition de l'invalidité et l'âge de référence — et aucune autre."
    }),
    q({
      id: 'v2055', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un bénéficiaire de rente AI reçoit une rente entière de 1 900 fr. et a deux enfants mineurs.",
      theme: 'AI, rente pour enfant',
      q: "Quel montant de rentes pour enfant s'ajoute à sa rente AI ?",
      choices: ["1 520 fr., soit 760 fr. par enfant", "760 fr. en tout", "1 140 fr., plafonnés à 60 %", "1 900 fr., soit une rente par enfant"],
      answer: [0],
      explain: "Chaque enfant donne droit à 40 % de la rente AI, soit 1 900 × 40 % = 760 fr. Le plafond de 60 % de la rente maximale ne vise que le cas de deux parents retraités ou de deux rentes d'orphelin, pas plusieurs enfants d'un même bénéficiaire."
    }),

    /* ───────── Financement et PC ───────── */
    q({
      id: 'v2056', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS/AI, logique de la répartition',
      q: "Que signifie le financement par répartition de l'AVS et de l'AI ?",
      choices: [
        "Les cotisants d'aujourd'hui financent les rentes de ceux qui les reçoivent aujourd'hui, rien n'étant capitalisé pour soi-même",
        "Chaque assuré capitalise ses propres cotisations",
        "Les cotisations sont réparties entre l'AVS, l'AI et les PC",
        "Les rentes sont réparties entre les cantons selon leur population"
      ],
      answer: [0],
      explain: "C'est l'opposé exact du deuxième pilier, où chacun épargne pour lui-même. D'où la sensibilité du système au rapport entre actifs et retraités — et tout le problème démographique qui s'annonce."
    }),
    q({
      id: 'v2057', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS/AI, impôts affectés',
      q: "Quelles recettes fiscales la Confédération affecte-t-elle à l'AVS et à l'AI ?",
      choices: [
        "L'imposition du tabac",
        "L'imposition des eaux distillées",
        "L'imposition des maisons de jeux",
        "1,6 % de la TVA",
        "L'impôt fédéral direct dans son ensemble"
      ],
      answer: [0, 1, 2, 3],
      explain: "La Confédération verse la totalité des recettes du tabac, des eaux distillées et des maisons de jeux, mais seulement une part de celles de la TVA. Avec les cotisations des assurés et celles des employeurs, cela fait trois sources de financement."
    }),
    q({
      id: 'v2058', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, horizon financier',
      q: "Jusqu'à quand les recettes annuelles de l'AVS suffiront-elles à payer les rentes, selon les experts ?",
      choices: [
        "Jusqu'en 2030 environ, la réforme AVS 21 n'ayant pas déplacé cet horizon",
        "Jusqu'en 2040, grâce à AVS 21",
        "Jusqu'en 2050",
        "Les recettes ne suffisent déjà plus"
      ],
      answer: [0],
      explain: "L'AVS est solide à court terme mais pas à long terme : l'allongement de l'espérance de vie et la baisse des naissances creusent un déséquilibre croissant. C'est l'AI, elle, qui est déjà dans les chiffres rouges."
    }),
    q({
      id: 'v2059', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AI, causes de la hausse des nouvelles rentes',
      q: "D'où viennent principalement les hausses de nouvelles rentes AI constatées depuis 2023 ?",
      choices: [
        "Des rentes de personnes travaillant à temps partiel",
        "Des personnes souffrant d'une addiction",
        "Des personnes souffrant d'une maladie psychique, en particulier chez les jeunes",
        "Des accidents professionnels graves"
      ],
      answer: [0, 1, 2],
      explain: "Les accidents relèvent de la LAA et ne pèsent pas sur cette évolution. Les causes sont âprement discutées : abus pour les uns, climat de travail délétère pour les autres, report des entreprises sur l'AI pour d'autres encore."
    }),
    q({
      id: 'v2060', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Prestations complémentaires, calcul',
      q: "Dans quelle colonne du calcul des prestations complémentaires chaque élément se range-t-il ?",
      cols: ['Dépenses reconnues', 'Revenus déterminants'],
      rows: [
        "Les besoins vitaux",
        "Le loyer du logement",
        "Les primes de l'assurance-maladie",
        "Les rentes et la fortune"
      ],
      answer: [0, 0, 0, 1],
      explain: "L'écart entre les deux colonnes donne la prestation complémentaire. La loi fixe les dépenses maximales autorisées, et les autorités en tiennent compte dans l'établissement du budget de l'ayant droit."
    }),
    q({
      id: 'v2061', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Prestations complémentaires, financement',
      q: "Qui finance les prestations complémentaires ?",
      choices: [
        "Uniquement les pouvoirs publics : Confédération, cantons et, au besoin, communes",
        "Les cotisations des assurés, comme l'AVS",
        "Les cotisations des employeurs et les impôts affectés",
        "Le fonds de compensation de l'AVS"
      ],
      answer: [0],
      explain: "C'est ce qui les distingue radicalement de l'AVS et de l'AI, alors qu'elles appartiennent au même premier pilier : aucune cotisation d'assuré, aucune répartition, aucun fonds de compensation."
    })
  );
})();
