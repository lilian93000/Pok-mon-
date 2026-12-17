/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Les encadrés « À retenir » de chaque chapitre.

   Se charge en dernier, après tous les fichiers de cours.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const set = (id, pts) => { const c = M.chapters.find(x => x.id === id); if (c) c.keypoints = pts; };

  set('c1', [
    "Huit risques assurés : vieillesse, décès, accident, maladie, invalidité, chômage, service, maternité. La faillite de l'entreprise n'en fait pas partie.",
    "Trois profils de conséquences : perte de revenu seule ; frais + perte de revenu (accident, maladie) ; frais durables en plus (invalidité).",
    "Incapacité de travail = temporaire. Incapacité de gain = impossibilité d'exercer une activité lucrative, complète ou partielle.",
    "Survivants au sens de la prévoyance : le conjoint et les enfants pas encore actifs. Ni le frère adulte ni l'employeur.",
    "Assurance sociale : la loi impose l'affiliation, l'admission est garantie, la cotisation suit le salaire. Assurance privée : contrat, refus possible, prime selon le risque.",
    "Deux limites du social : c'est une protection de base, pas un rétablissement du patrimoine, et son intensité varie d'un risque à l'autre.",
    "Monopoles de l'État : 1er pilier et chômage (plus les APG). La PP et l'assurance-maladie sont des marchés réglementés.",
    "Autorités : OFAS pour le 1er pilier, Seco pour le chômage, OFSP pour la LAMal, FINMA pour les assureurs privés.",
    "La LPGA définit les notions communes et coordonne les régimes ; elle évite qu'un même dommage soit indemnisé deux fois.",
    "Les assurances accidents hors LAA (visiteurs, occupants) relèvent de la LCA.",
    "Indemnités journalières maladie collectives : souvent 80 % du salaire pendant 720 ou 730 jours, le temps du délai d'attente de l'AI."
  ]);

  set('c2', [
    "Obligation de cotiser : dès l'année qui suit 17 ans pour les actifs, dès celle qui suit 20 ans pour tout le monde.",
    "Taux AVS/AI/APG 2027 : 10,6 % (5,3 % chacun). Frais d'administration à la charge de l'employeur, 5 % au maximum.",
    "Indépendants : barème dégressif de 10 300 à 61 500 fr., taux fixe de 10 % au-delà, cotisation minimale 541 fr.",
    "Non-actifs : fortune fictive = fortune + 20 × les rentes, les rentes AI, les PC et les prestations transitoires exclues.",
    "Conjoint au foyer libéré si le partenaire verse plus de 1 082 fr. par an, soit le double de la cotisation minimale.",
    "Rente de vieillesse 2027 : minimale 1 280 fr., maximale 2 560 fr., plafond de couple 3 840 fr. par mois.",
    "Attention aux deux rentes annuelles : 33 280 fr. réellement versés (13 mois), mais 30 720 fr. pour toutes les charnières LPP.",
    "Rente partielle = rente complète × années payées ÷ années dues. Trois moyens de combler une lacune : années de jeunesse (3 ans), mois d'appoint (avant 1979), rattrapage (5 ans).",
    "BTE et BTA valent le triple de la rente minimale annuelle, ne sont jamais cumulables, et les BTA exigent une demande écrite annuelle.",
    "Seules les rentes de vieillesse sont versées 13 fois. Survivants et invalidité : 12 fois.",
    "Génération transitoire : femmes nées de 1961 à 1969 ; le supplément culmine à 100 % pour les cohortes 1964 et 1965.",
    "Franchise après l'âge de référence : 1 400 fr. par mois, que l'on peut désormais choisir de ne pas déduire.",
    "Rente de veuve sans enfant : 45 ans révolus ET cinq ans de mariage, cumulativement.",
    "Jamais deux rentes du 1er pilier : on verse la plus élevée, majorée de 20 % si le maximum n'est pas atteint.",
    "AI : quatre conditions (incapacité de gain, 18 ans, un an de délai d'attente à 40 %, trois ans de cotisations) et le principe « la réadaptation prime la rente ».",
    "Système linéaire depuis 2022 : rien sous 40 %, 25 % à 40 %, +2,5 points par point, la rente égale le degré de 50 à 69 %, 100 % dès 70 %.",
    "Le médecin constate l'incapacité de travail, les autorités AI l'incapacité de gain.",
    "La rente AI ajoute un supplément de carrière que l'AVS ne connaît pas.",
    "Allocation pour impotent : AVS sur la rente minimale (256/640/1 024), AI sur la maximale (jusqu'à 2 048). Délai de carence de six mois.",
    "Les PC sont financées uniquement par les pouvoirs publics et s'obtiennent sur demande écrite."
  ]);

  set('c3', [
    "L'indépendant ne peut pas s'assurer contre le chômage, ni obligatoirement ni facultativement.",
    "Plafond AC = plafond LAA : 148 200 fr. par an, 12 350 fr. par mois, taux 2,2 % partagé par moitié.",
    "L'employeur est le seul débiteur et verse à la caisse de compensation AVS, pas à la caisse de chômage.",
    "Les frontaliers cotisent en Suisse et touchent les prestations de leur pays de domicile.",
    "Cinq indemnités par semaine : 260 par an, 520 sur le délai-cadre de deux ans. 90 pour les personnes libérées des conditions.",
    "Délai d'attente général : 5 jours. Indemnité : 70 % sans enfant, 80 % avec. Gain journalier = salaire mensuel ÷ 21,7.",
    "Les allocations familiales s'ajoutent ; AVS/AI/APG, demi-prime AA et cotisations PP se déduisent — mais la PP ne couvre que décès et invalidité, pas la vieillesse.",
    "Suspension du droit : de 1 à 60 jours selon la faute, privation définitive possible en cas de récidive.",
    "Réduction de l'horaire : 80 % versés à l'employeur. Intempéries : 80 % versés au travailleur.",
    "Insolvabilité : les quatre derniers mois de salaire, jusqu'au montant-limite.",
    "LPtra depuis le 1.7.2021 : prestations transitoires pour les chômeurs exclus de l'AC dès 60 ans.",
    "La LAPG parle de payeurs de cotisations et d'ayants droit, jamais de personnes assurées.",
    "Les APG ne reçoivent aucune subvention des pouvoirs publics, contrairement à l'AVS et à l'AI.",
    "Quatre allocations, même taux de 80 % plafonné à 220 fr./jour : maternité 14 semaines, paternité 2 semaines (6 mois pour la prendre), prise en charge 14 semaines (délai-cadre 18 mois), adoption 2 semaines (dans l'année).",
    "Maternité : reprendre le travail même partiellement éteint le droit entier."
  ]);

  set('c4', [
    "Trois exceptions au régime obligatoire : contrats de 3 mois au plus, activité accessoire déjà assurée, invalidité AI d'au moins 70 %.",
    "Maintien temporaire : un mois après la fin de l'engagement, pour les seuls risques décès et invalidité.",
    "Deux âges : 17 ans pour les risques, 24 ans pour l'épargne vieillesse.",
    "Tout découle de 30 720 fr. : seuil d'entrée 6/8 (23 040), déduction de coordination 7/8 (26 880), plancher 1/8 (3 840), plafond ×3 (92 160).",
    "Trois cas de salaire coordonné : au-dessus du plafond on part de 92 160 ; entre les deux on part du salaire brut ; sous la rente AVS maximale, le plancher de 3 840 s'applique.",
    "La cotisation se prélève sur le salaire coordonné, jamais sur le salaire brut.",
    "Bonifications de vieillesse : 7 % dès 25 ans, 10 % dès 35, 15 % dès 45, 18 % dès 55.",
    "2027 : taux d'intérêt minimal 2,0 %, taux de conversion 6,8 % pour les deux sexes.",
    "Pourcentages PP : viduité 60 %, enfant et orphelin 20 %. Dans l'AVS c'est 80 % et 40 %.",
    "La PP met veufs et veuves à égalité, contrairement au 1er pilier.",
    "Droit de retirer au moins un quart de l'avoir en capital ; le reste en rentes réduites en proportion.",
    "Rente d'invalidité : avoir prévisionnel = solde avec intérêts crédités + bonifications futures sans intérêts.",
    "Surindemnisation : les prestations PP peuvent être réduites au-delà de 90 % du gain, si le règlement le prévoit.",
    "Sans enfant à charge ni 45 ans et 5 ans de mariage, le conjoint survivant reçoit trois annuités en capital.",
    "Primauté des cotisations presque partout ; la primauté des prestations crée des trous de financement à chaque hausse de salaire.",
    "Financement par capitalisation, et quatre garde-fous : surveillance, organe de contrôle annuel, expert agréé, fonds de garantie.",
    "Taux de conversion toujours à 6,8 % : les trois réformes (2010, 2017, 2024) ont été rejetées en votation.",
    "Libre passage : versement en espèces dans trois cas seulement — départ hors UE/AELE, activité indépendante, prestation inférieure aux cotisations annuelles.",
    "Jusqu'à 50 ans, tout l'avoir peut servir au logement ; au-delà, restrictions.",
    "Surobligatoire : hors LPP, régi par la LCA, plafonné à 10 × le plafond LPP (921 600 fr.). Une attestation = enveloppante, deux = splitting."
  ]);

  set('c5', [
    "La LAA ne fixe aucun seuil d'entrée, ni de salaire ni d'âge — à l'inverse de la PP.",
    "Règle des 8 heures : en dessous, pas de couverture des accidents non professionnels.",
    "Le chemin du travail est un accident professionnel pour celui qui n'a pas les ANP, un accident non professionnel pour les autres.",
    "Fin de couverture : professionnels à la fin des rapports de travail, non professionnels 31 jours plus tard.",
    "Assurance par convention : 6 mois de plus, à conclure avant l'échéance des 31 jours, réservée à ceux qui avaient les ANP.",
    "Accident = atteinte dommageable, soudaine et involontaire, par une cause extérieure extraordinaire.",
    "Huit lésions assimilées, couvertes sans cause extérieure extraordinaire ; l'assureur ne se libère que si l'usure ou la maladie domine.",
    "Maladie professionnelle sur la liste de l'annexe 1 OLAA : reconnue d'office. Hors liste : à l'assuré de prouver.",
    "Primes en pour mille. AP et MP à la charge exclusive de l'employeur ; ANP répercutables sur le travailleur.",
    "Soins : pas de franchise, pas de quote-part.",
    "Indemnité journalière : 80 % dès le 3e jour (délai d'attente de 2 jours). 2027 : 148 200 ÷ 365 = 406 fr., dont 80 % = 324,80 fr.",
    "Rente d'invalidité dès 10 % d'invalidité, sans paliers : la rente suit exactement le degré.",
    "Ordre des rentes : l'AI paie tout, l'AA complète jusqu'à 90 %, la PP comble le reste.",
    "Allocation pour impotent : 2, 4 ou 6 fois le gain journalier maximal, versée mensuellement.",
    "Indemnité pour atteinte à l'intégrité : versement unique, calculé sur le plafond et non sur le salaire de l'assuré.",
    "Survivants : veuve et veuf 40 %, orphelin 15 % (25 % de père et mère), conjoint divorcé 20 % au plus. Réduction au-delà de 70 %, ou 90 % avec le conjoint divorcé.",
    "Faute : refus de toute prestation sauf frais funéraires. Négligence grave : réduction des seules indemnités journalières. Négligence légère : rien.",
    "Financement mixte : couverture des besoins pour le court terme, capitalisation pour les rentes en cours. L'assureur paie d'abord et se retourne ensuite (recours).",
    "Suva obligatoire pour le bâtiment, l'industrie, les transports, le travail temporaire, la Confédération. Caisse supplétive en cas d'insolvabilité.",
    "Les complémentaires AA relèvent de la LCA et ne peuvent être offertes que par les assureurs privés : la Suva n'en a pas le droit."
  ]);

  set('c6', [
    "Le 3e pilier et l'assurance vie ne se confondent pas : l'assurance vie est un instrument parmi d'autres, et elle sert aussi hors prévoyance comme outil de crédit.",
    "Six bases légales : LCA, LPP, LSA, CC pour les successions, législation fiscale, LBA.",
    "Une modification des CGA ne vaut que pour les nouveaux contrats.",
    "Personne assurée, preneur et bénéficiaire sont trois rôles distincts ; l'assurance peut porter sur une ou deux têtes.",
    "Clause bénéficiaire standard du 3b : conjoint, puis enfants, puis parents, puis frères et sœurs, puis autres héritiers.",
    "Dès juin 2027, le 3a permet de désigner ses enfants comme premiers bénéficiaires même si l'on est marié.",
    "En union libre, la clause bénéficiaire d'une assurance de risque pur échappe à l'ordre successoral : les héritiers ne peuvent pas la contester.",
    "Prime = prime de risque + prime d'épargne + prime de frais. Le taux technique est approuvé par la FINMA et garanti pour toute la durée.",
    "Réserve mathématique = primes d'épargne + intérêts au taux technique ; elle doit égaler la somme d'assurance à l'échéance.",
    "Excédents : trois sources (risque, épargne, frais), jamais garantis, mais jamais repris. Trois modes : accumulation, bonification d'épargne, réduction de prime.",
    "Conclusion : examen médical dès 250 000 fr. environ, réponse en 14 jours, portée à 4 semaines avec examen médical.",
    "Réserve (temporaire, 5 ans), exclusion (toute la durée), surprime (le prix monte sans que la couverture baisse).",
    "Rachat possible seulement là où il y a une réserve mathématique : capitaux et rentes viagères avec restitution.",
    "Privilège successoral : les bénéficiaires touchent même s'ils ont répudié la succession. Privilège des poursuites : la police n'est ni saisie ni dans la masse si conjoint et enfants sont bénéficiaires prioritaires.",
    "Barème de l'assurance vie privée selon les CGA : rien sous 25 %, rente partielle dès 25 %, rente complète dès 66 %. À ne pas confondre avec l'AI (40/70) ni la LAA (10 %).",
    "Risque décès : capital constant si le besoin reste stable, décroissant s'il diminue — la courbe de l'assurance épouse celle du besoin.",
    "Assurance liée à un fonds : le preneur porte le risque de placement, aucune somme garantie, et pas d'excédents sur la prime d'épargne.",
    "Rentes de vieillesse : quatre axes combinables — immédiate ou différée, viagère ou temporaire, une ou deux têtes, avec ou sans restitution.",
    "À capital égal, la rente temporaire est plus élevée que la viagère, et la rente sans restitution plus élevée que celle avec.",
    "Assurances vie qualifiées : feuille d'information de base gratuite, vérification du caractère approprié et documentation, avant la conclusion."
  ]);
})();
