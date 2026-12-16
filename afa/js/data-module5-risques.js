/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Leçon « Les risques assurés » (Circle Garantie des revenus)

   Les huit risques couverts, leurs conséquences économiques, et
   la distinction entre incapacité de travail et incapacité de
   gain — que le support signale lui-même comme un piège.

   Réserve : le support imprime « 65 ans pour les hommes, 64 pour
   les femmes ». C'est l'ancien droit. Depuis AVS 21, l'âge de
   référence est de 65 ans pour tous, avec relèvement progressif
   pour les femmes nées de 1961 à 1969. Les questions suivent le
   droit en vigueur et le signalent.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const q = (o) => Object.assign({ lvl: 'off' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ═════════ Les huit risques ═════════ */
    q({
      id: 'v110', chap: 'c1', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, risques assurés, les risques couverts',
      q: "Quels risques les assurances sociales et les assurances de personnes complémentaires couvrent-elles ?",
      choices: [
        "La vieillesse et le décès", "L'accident et la maladie",
        "L'invalidité et le chômage",
        "Le service dans l'armée ou la protection civile, et la maternité",
        "La faillite de l'entreprise du preneur"
      ],
      answer: [0, 1, 2, 3],
      explain: "Huit risques, qui ont tous le même dénominateur : ils privent une personne de son revenu ou lui imposent des frais qu'elle ne peut porter seule. La faillite d'une entreprise n'en fait pas partie — l'indépendant répond seul du succès de son affaire."
    }),
    q({
      id: 'v111', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, risques assurés, conséquence économique',
      q: "Quelle est la conséquence économique principale de chacun de ces risques ?",
      cols: ['Perte de revenu', 'Frais de guérison et perte de revenu', 'Frais de réinsertion et de moyens auxiliaires'],
      rows: [
        "L'âge", "La maladie", "L'invalidité", "Le chômage"
      ],
      answer: [0, 1, 2, 0],
      explain: "L'invalidité se distingue des autres : elle ne se contente pas de couper le revenu, elle engendre des frais durables — recyclage, fauteuil roulant, réaménagement du logement, véhicule adapté. C'est le seul risque dont la facture continue après que la perte de gain a été compensée."
    }),

    /* ═════════ Vieillesse ═════════ */
    q({
      id: 'v112', chap: 'c1', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, vieillesse, pourquoi assurer plutôt qu\'épargner',
      q: "Pourquoi la prévoyance vieillesse ne peut-elle reposer sur la seule épargne individuelle ?",
      choices: [
        "Personne ne peut prévoir jusqu'à quand il vivra, donc combien épargner et pour combien de temps",
        "Les personnes à revenu moyen ou faible ne peuvent pas faire de grandes économies",
        "La loi interdit d'épargner pour sa retraite en dehors d'une institution",
        "L'épargne individuelle ne rapporte jamais d'intérêts"
      ],
      answer: [0, 1],
      explain: "Deux raisons, et la première est la plus profonde : c'est l'incertitude sur la durée de vie qui rend le calcul impossible pour un individu, alors qu'elle devient prévisible pour un groupe. La loi des grands nombres permet aux actuaires d'estimer l'espérance de vie moyenne et donc les fonds nécessaires."
    }),
    q({
      id: 'v113', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, vieillesse, âge de référence',
      q: "Quel est aujourd'hui l'âge de référence pour la rente de vieillesse AVS ?",
      choices: [
        "65 ans pour les hommes comme pour les femmes",
        "65 ans pour les hommes et 64 ans pour les femmes",
        "64 ans pour tous",
        "Il est fixé librement par chaque caisse de compensation"
      ],
      answer: [0],
      explain: "Depuis la réforme AVS 21, l'âge de référence est de 65 ans pour tout le monde ; les femmes nées de 1961 à 1969 y arrivent par paliers de trois mois. Attention : certains supports de cours impriment encore « 64 ans pour les femmes », qui est l'ancien droit. On peut toujours partir avant, par la retraite anticipée, ou après, par l'ajournement."
    }),

    /* ═════════ Décès ═════════ */
    q({
      id: 'v114', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, décès, notion de survivant',
      q: "Ces personnes sont-elles des survivants au sens de la prévoyance ?",
      cols: ['Survivant', 'Non'],
      rows: [
        "Le conjoint survivant",
        "Les enfants qui n'exercent pas encore d'activité lucrative",
        "Un frère adulte qui vivait sous le même toit",
        "Un employeur privé de son collaborateur"
      ],
      answer: [0, 1, 1, 1],
      explain: "La notion est étroite : le conjoint et les enfants pas encore entrés dans la vie active. Elle suit la dépendance financière créée par le lien familial, non la peine éprouvée ni le préjudice subi — un frère adulte ou un employeur n'ouvrent aucun droit."
    }),
    q({
      id: 'v115', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. et Mme Obrist ont 34 ans et trois enfants de 3, 6 et 9 ans. Il travaille à 80 % pour 6 000 francs par mois ; elle tient le ménage et travaille un jour par semaine pour 1 400 francs. M. Obrist décède brusquement d'une crise cardiaque.",
      theme: 'Vie, décès, conséquence économique',
      q: "En quoi consiste exactement le risque réalisé pour cette famille ?",
      choices: [
        "La perte du revenu du soutien de famille, alors que les besoins demeurent",
        "La seule perte affective, les besoins diminuant d'une personne",
        "Une perte de fortune, le patrimoine du défunt disparaissant",
        "Une perte limitée, les enfants pouvant travailler"
      ],
      answer: [0],
      explain: "Le défunt lui-même n'a plus besoin de rien : ce sont les survivants qui subissent la conséquence économique. Les 6 000 francs disparaissent quand le loyer, la nourriture et l'éducation de trois enfants restent à payer sur 1 400 francs. C'est la définition même du risque décès."
    }),

    /* ═════════ Accident et maladie ═════════ */
    q({
      id: 'v116', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, accident, nature du dommage',
      q: "S'agit-il d'un dommage corporel ou d'un dommage matériel ?",
      cols: ['Dommage corporel', 'Dommage matériel'],
      rows: [
        "Les deux jambes cassées du conducteur",
        "La voiture détruite dans la sortie de route",
        "Les frais de physiothérapie après l'accident"
      ],
      answer: [0, 1, 0],
      explain: "La prévoyance ne traite que du dommage corporel ; la voiture relève de l'assurance de choses, donc du module non-vie. Un même accident se répartit ainsi entre deux mondes — la casco pour la tôle, les assurances de personnes pour l'intégrité corporelle."
    }),
    q({
      id: 'v117', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, accident, catégories de frais',
      q: "À quelle catégorie chacun de ces frais appartient-il ?",
      cols: ['Sauvetage', 'Traitement', 'Réhabilitation'],
      rows: [
        "Le transport en ambulance jusqu'à l'hôpital",
        "Les honoraires du chirurgien et les médicaments",
        "Les séances de physiothérapie pour réapprendre à marcher"
      ],
      answer: [0, 1, 2],
      explain: "Trois temps qui se suivent : on secourt, on soigne, on rétablit la capacité fonctionnelle. Ce sont les coûts les plus directs de l'accident — et même un cas léger se chiffre en milliers de francs, avant toute perte de gain."
    }),
    q({
      id: 'v118', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, accident et maladie, situation de l\'indépendant',
      q: "Pourquoi une incapacité de travail est-elle plus lourde pour un indépendant que pour un salarié ?",
      choices: [
        "Sa perte de gain commence dès le premier jour, alors que le salarié continue de toucher son salaire un certain temps",
        "Les frais de traitement sont plus élevés pour un indépendant",
        "L'indépendant n'a droit à aucun remboursement de ses soins",
        "Le salarié est indemnisé à 100 % pendant toute son incapacité"
      ],
      answer: [0],
      explain: "Chez le salarié, l'incapacité de travail et l'incapacité de gain sont décalées : l'employeur doit continuer à verser le salaire pendant un certain temps, ce qui amortit le choc. Chez l'indépendant, les deux coïncident — pas de travail, pas de revenu, dès le premier jour."
    }),

    /* ═════════ Invalidité ═════════ */
    q({
      id: 'v119', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, invalidité, incapacité de travail ou de gain',
      q: "Chacune de ces situations relève-t-elle de l'incapacité de travail ou de l'incapacité de gain ?",
      cols: ['Incapacité de travail', 'Incapacité de gain'],
      rows: [
        "Un employé grippé est arrêté dix jours par son médecin",
        "Une cavalière paralysée du bassin ne peut plus exercer son métier",
        "Un vendeur est arrêté un mois pour dépression, puis reprend",
        "Après deux ans de dépression, le même vendeur est jugé incurable"
      ],
      answer: [0, 1, 0, 1],
      explain: "Le support signale lui-même le piège. L'incapacité de travail est **temporaire** : on est empêché de travailler pour un temps. L'incapacité de gain est l'impossibilité, complète ou partielle, d'exercer une activité lucrative. Le cas du vendeur montre le basculement : la première se transforme en la seconde quand elle dure."
    }),
    q({
      id: 'v120', chap: 'c1', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, invalidité, causes',
      q: "Quelles causes peuvent conduire à l'invalidité ?",
      choices: [
        "Une maladie physique grave", "Une maladie psychique grave",
        "Un accident", "Une infirmité congénitale",
        "Un licenciement économique"
      ],
      answer: [0, 1, 2, 3],
      explain: "Quatre causes, et la maladie psychique compte autant que la physique — la dépression grave invalide comme une myopathie. Le licenciement relève du chômage : il supprime le revenu sans toucher à la capacité de gain."
    }),
    q({
      id: 'v121', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, invalidité, conséquences économiques',
      q: "Les conséquences économiques de l'invalidité : vrai ou faux ?",
      cols: VF,
      rows: [
        "La perte de gain peut être complète ou partielle.",
        "L'impossibilité d'exercer son métier exclut toute réinsertion professionnelle.",
        "L'invalidité entraîne des dépenses supplémentaires durables.",
        "Les mesures de réinsertion sont en général onéreuses."
      ],
      answer: [0, 1, 0, 0],
      explain: "Ne plus pouvoir exercer son métier n'est pas ne plus pouvoir travailler : recyclage, apprentissage d'une nouvelle activité et moyens auxiliaires permettent souvent de retrouver tout ou partie de son indépendance économique. C'est la logique même du principe « la réadaptation prime la rente »."
    }),

    /* ═════════ Chômage ═════════ */
    q({
      id: 'v122', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, chômage, cercle des assurés',
      q: "Qui peut être admis dans la communauté des assurés contre le chômage ?",
      choices: [
        "Les seuls travailleurs dépendants, c'est-à-dire les salariés",
        "Tous les actifs, salariés comme indépendants",
        "Les indépendants, à titre facultatif",
        "Toute personne domiciliée en Suisse"
      ],
      answer: [0],
      explain: "L'indépendant répond seul du succès de son entreprise : de mauvaises affaires, voire la faillite, ne font pas de lui un demandeur d'emploi au sens des assurances sociales. C'est le trou le plus large de sa couverture, et il n'est comblé par aucune assurance facultative."
    }),
    q({
      id: 'v123', chap: 'c1', type: 'single', pts: 1, cx: 'Simple',
      theme: 'Vie, chômage, durée de l\'indemnisation',
      q: "Pourquoi les indemnités de chômage sont-elles limitées dans le temps ?",
      choices: [
        "Elles servent à combler le manque à gagner pendant la recherche d'un nouvel emploi",
        "Parce que le fonds de l'assurance-chômage est épuisé chaque année",
        "Parce que la loi limite toute prestation d'assurance à deux ans",
        "Parce que les cotisations sont elles aussi limitées dans le temps"
      ],
      answer: [0],
      explain: "L'indemnité accompagne une transition, elle ne remplace pas durablement un salaire. Sans limite de durée, l'incitation à retrouver un emploi disparaîtrait — c'est le raisonnement explicite du législateur."
    }),

    /* ═════════ Service et maternité ═════════ */
    q({
      id: 'v124', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, service, perte de gain',
      q: "Pourquoi un soldat subit-il une perte de gain pendant son service, bien qu'il soit nourri et logé ?",
      choices: [
        "Ses charges fixes continuent de courir alors que son salaire s'interrompt",
        "Il doit payer lui-même son équipement militaire",
        "La solde est imposée à un taux majoré",
        "Il perd son droit aux prestations de sa caisse de pension"
      ],
      answer: [0],
      explain: "Loyer, primes d'assurance, entretien de la famille : rien de tout cela ne s'arrête parce qu'on porte l'uniforme. La solde de quelques francs par jour n'y suffit pas, d'où le régime des allocations pour perte de gain."
    }),
    q({
      id: 'v125', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, APG, congés de la famille',
      q: "Quelle durée de congé chacune de ces situations ouvre-t-elle ?",
      cols: ['14 semaines', '14 jours'],
      rows: [
        "Le congé de maternité d'une femme active",
        "Le congé de paternité, à prendre dans les six mois suivant la naissance",
        "Le congé de prise en charge d'un enfant gravement atteint dans sa santé",
        "Le congé d'adoption pour l'accueil d'un enfant de moins de quatre ans"
      ],
      answer: [0, 1, 0, 1],
      explain: "Quatorze semaines quand il s'agit de soigner ou de relever une mère ; quatorze jours quand il s'agit d'accueillir. Le congé de paternité se prend dans les six mois suivant la naissance, le congé de prise en charge existe depuis le 1er juillet 2021 et celui d'adoption depuis le 1er janvier 2023."
    }),

    /* ═════════ Récapitulation ═════════ */
    q({
      id: 'v126', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, risques assurés, récapitulation',
      q: "Quel risque chacune de ces conséquences financières illustre-t-elle ?",
      cols: ['Âge', 'Décès', 'Accident', 'Service'],
      rows: [
        "La perte du revenu de l'activité lucrative au moment de la retraite",
        "La perte du revenu après la disparition du soutien de famille",
        "Les frais de sauvetage et de soins, puis la perte du revenu",
        "La perte du revenu pendant une affectation d'utilité publique"
      ],
      answer: [0, 1, 2, 3],
      explain: "La récapitulation du support tient en une idée : chaque risque se décrit par la perte de revenu qu'il provoque, à laquelle s'ajoutent parfois des frais. L'accident et la maladie cumulent les deux ; l'âge, le décès, le service et le chômage ne touchent que le revenu."
    })
  );
})();
