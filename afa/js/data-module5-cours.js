/* =============================================================
   AFA – Module 5, Vie et prévoyance
   LE COURS

   Reconstruction du support officiel AFA du profil Vie, Circle par
   Circle, à partir des pages de myAFA. Les montants sont ceux
   valables dès le 1er janvier 2027 (voir reference-montants-2027.md).

   Ce fichier ne contient aucune question : il remplit les `sections`
   des chapitres de m5. Il se charge après data-module5-vie.js.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const ch = (id) => M.chapters.find(c => c.id === id);
  const put = (id, sections) => { const c = ch(id); if (c) c.sections = (c.sections || []).concat(sections); };

  /* ═══════════════════════════════════════════════════════════
     c1 — Bases et réseau des assurances sociales
     Leçon « Réseau d'assurances en bref »
     ═══════════════════════════════════════════════════════════ */
  put('c1', [
    {
      h: "Assurances sociales et assurances privées : la ligne de partage",
      html: `
        <p>Tout le système suisse de prévoyance repose sur une distinction qu'il faut
        pouvoir énoncer sans hésiter : <b>d'où vient le lien d'assurance</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Assurance sociale</th><th>Assurance privée</th></tr>
          <tr><td><b>Origine du lien</b></td><td>La <b>loi</b> — l'affiliation est imposée</td><td>Un <b>contrat</b> librement conclu</td></tr>
          <tr><td><b>Prestations</b></td><td>Fixées par la loi</td><td>Fixées par les CGA et la police</td></tr>
          <tr><td><b>Admission</b></td><td><b>Garantie</b> : personne ne peut être exclu</td><td>L'assureur est <b>libre</b> de refuser</td></tr>
          <tr><td><b>Prime / cotisation</b></td><td>Suit le <b>salaire</b> (solidarité)</td><td>Suit le <b>risque</b> : âge, sexe, profession, état de santé</td></tr>
          <tr><td><b>Loi applicable</b></td><td>Une <b>loi spéciale</b> par régime (LAVS, LAI, LPC, LPP, LAA, LAMal, LACI, LAPG)</td><td>La <b>LCA</b></td></tr>
        </table></div>
        <p>C'est l'<b>orientation sociale</b>, fondée sur la solidarité, qui explique toute
        la colonne de gauche. Le 3<sup>e</sup> pilier n'a pas de loi spéciale : il relève
        de la LCA comme n'importe quelle assurance privée.</p>`
    },
    {
      h: "Les deux limites de la protection sociale",
      html: `
        <p>Les assurances sociales ne promettent pas de tout réparer. Deux restrictions
        découlent de leur principe même :</p>
        <ul>
          <li>Elles garantissent une <b>protection de base</b>, et non le rétablissement
          du patrimoine dans son état d'avant le sinistre ;</li>
          <li>Tous les risques ne sont <b>pas couverts avec la même intensité</b>.</li>
        </ul>
        <p>D'où des lacunes, que l'assurance privée vient combler — c'est tout le sens du
        mot <b>complémentaire</b>. Deux exemples qui reviennent constamment :</p>
        <ul>
          <li><b>L'assurance maladie sociale paie les soins, pas le salaire perdu.</b>
          La couverture de la perte de gain en cas de maladie n'est pas obligatoire.</li>
          <li><b>L'indépendant n'est pas soumis au 2<sup>e</sup> pilier.</b> Il garde la
          couverture des besoins vitaux et perd le maintien du niveau de vie.</li>
        </ul>
        <p>On conclut donc une assurance de personnes complémentaire pour <b>étendre</b> la
        protection de base sur un ou plusieurs risques, ou pour <b>combler</b> les lacunes
        qui découlent de la situation personnelle de l'assuré. Jamais pour remplacer.</p>`
    },
    {
      h: "Le système des trois piliers",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>1<sup>er</sup> pilier<br>prévoyance étatique</th><th>2<sup>e</sup> pilier<br>prévoyance professionnelle</th><th>3<sup>e</sup> pilier<br>prévoyance individuelle</th></tr>
          <tr><td><b>Pour qui</b></td><td>Obligatoire pour <b>toute la population</b></td><td>Obligatoire pour les <b>travailleurs dépendants</b></td><td><b>Facultative</b></td></tr>
          <tr><td><b>Objectif</b></td><td>Couverture des <b>besoins vitaux</b></td><td><b>Maintien de manière appropriée du niveau de vie antérieur</b> (= protection de base avec le 1<sup>er</sup> pilier)</td><td><b>Extension</b> de la protection de base (compléments individuels au 1<sup>er</sup> et 2<sup>e</sup> pilier)</td></tr>
          <tr><td><b>Contenu</b></td><td>AVS, AI, prestations complémentaires (PC)</td><td>Prévoyance professionnelle (PP), assurance-accidents (AA)</td><td>Prévoyance liée (3a), prévoyance libre (3b)</td></tr>
          <tr><td><b>Prestations</b></td><td>Indemnité journalière (AI), rentes (AVS et AI), allocation pour impotent (AVS et AI)</td><td>Indemnité journalière (AA), rentes (PP et AA), frais de traitement et de guérison (AA)</td><td>Capital ou rente selon la solution d'assurance</td></tr>
        </table></div>
        <p><b>Les autres assurances sociales</b>, hors tableau : assurance maladie sociale,
        assurance chômage, allocations pour perte de gain, allocation de maternité, de
        paternité, de prise en charge et d'adoption.</p>
        <div class="keybox"><h4>La LPGA</h4>
          <p>La loi fédérale sur la <b>partie générale du droit des assurances sociales</b>
          est la grammaire commune du système : elle définit les notions valables partout
          (invalidité, incapacité de gain, gain assuré) et pose les <b>règles de
          coordination</b> qui évitent qu'un même dommage soit indemnisé deux fois.</p>
        </div>`
    },
    {
      h: "Monopoles de l'État et autorités de surveillance",
      html: `
        <p>Contrairement à une idée reçue, l'État ne détient pas le monopole de toutes les
        assurances sociales. Il n'en détient que deux — trois avec les APG.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Régime</th><th>Monopole ?</th><th>Autorité suprême</th></tr>
          <tr><td>1<sup>er</sup> pilier : AVS, AI, PC</td><td><b>Oui</b></td><td><b>OFAS</b> — Office fédéral des assurances sociales</td></tr>
          <tr><td>Assurance-chômage</td><td><b>Oui</b></td><td><b>Seco</b> — caisses cantonales et ORP pour l'exécution</td></tr>
          <tr><td>Prévoyance professionnelle</td><td>Non</td><td>Autorités de surveillance LPP</td></tr>
          <tr><td>Assurance-maladie sociale</td><td>Non</td><td>OFSP</td></tr>
          <tr><td>Assureurs privés</td><td>Non</td><td>FINMA</td></tr>
        </table></div>
        <p>L'absence de monopole ne signifie pas l'absence d'obligation : l'employeur
        <b>doit</b> affilier son personnel à la prévoyance professionnelle, mais il
        <b>choisit</b> l'institution. C'est la différence entre un marché réglementé et un
        monopole.</p>`
    },
    {
      h: "La gamme des produits des assureurs privés",
      html: `
        <ul>
          <li><b>Assurance vie individuelle</b> — protège contre la vieillesse, le décès et
          l'invalidité. Conclue surtout dans le cadre du <b>3<sup>e</sup> pilier</b>. Quatre
          familles : assurances de risque (décès, incapacité de gain), assurances de
          capitaux (avec part d'épargne, surtout les mixtes), assurances de rentes viagères,
          formes spéciales (assurance vie liée à un fonds).</li>
          <li><b>Assurance vie collective</b> — conclue par les entreprises ou leurs
          institutions de prévoyance pour garantir la PP vieillesse, survivants et
          invalidité. C'est le domaine de la <b>fondation collective</b>.</li>
          <li><b>Assurance accidents</b> — collective (protection de base obligatoire du
          2<sup>e</sup> pilier, extensible par des complémentaires) ; <b>facultative selon
          la LAA</b> pour les employeurs, les indépendants et les membres de la famille qui
          collaborent sans être assurés obligatoirement ; <b>individuelle hors cadre
          LAA</b> pour les personnes sans activité lucrative, les visiteurs d'une entreprise
          et les occupants d'un véhicule.</li>
          <li><b>Assurance maladie</b> — les assureurs privés se limitent pour l'essentiel
          aux <b>indemnités journalières en cas de maladie</b> : collectives pour les
          entreprises, individuelles pour les privés.</li>
        </ul>
        <div class="keybox"><h4>Deux réflexes de conseil</h4>
          <ul>
            <li>Les assurances accidents <b>hors cadre LAA</b> (visiteurs, occupants) sont
            des produits d'assurance privée, régis par la <b>LCA</b>.</li>
            <li>La plupart des salariés sont assurés <b>deux fois</b> contre l'accident :
            par la LAA et par la LAMal. On fait <b>rayer la couverture accident de la
            police maladie</b> plutôt que de payer deux fois.</li>
          </ul>
        </div>`
    },
    {
      h: "Indemnités journalières en cas de maladie",
      html: `
        <p>La loi oblige l'employeur à verser le salaire entier pendant une certaine
        période — <b>trois semaines la première année de service</b>, puis une durée qui
        croît avec l'ancienneté. C'est insuffisant en cas de maladie de longue durée, et
        plus encore pour les travailleurs qui ont peu d'années de service.</p>
        <ul>
          <li><b>Assurance collective pour entreprises.</b> Conclue le plus souvent
          volontairement, parfois imposée par une <b>convention collective de travail</b>.
          Les formules les plus répandues garantissent <b>un certain pourcentage du salaire
          — p. ex. 80 % — pendant 720 ou 730 jours</b>. Cette durée d'environ deux ans
          couvre le délai d'attente de l'AI, qui exige une incapacité d'un an avant
          d'ouvrir le droit à la rente.</li>
          <li><b>Assurance individuelle.</b> Pour qui n'est pas affilié à une collective.
          Au choix : <b>selon la LAMal</b> auprès d'une caisse maladie — seule assurance
          sociale dont l'affiliation soit <b>facultative</b>, et où l'assureur <b>ne peut
          pas refuser</b> un mauvais risque — ou <b>selon la LCA</b> auprès d'un assureur
          privé, qui peut alors sélectionner.</li>
        </ul>`
    }
  ]);

  /* ═══════════════════════════════════════════════════════════
     c2 — 1er pilier : AVS, AI et PC
     Leçons « AVS, AI et PC en bref » et « Personnes assurées et cotisations »
     ═══════════════════════════════════════════════════════════ */
  put('c2', [
    {
      h: "Le but du premier pilier",
      html: `
        <p>L'AVS, l'AI et les PC forment le premier pilier de la prévoyance
        <b>vieillesse, décès et invalidité</b>. C'est la prévoyance étatique.</p>
        <ul>
          <li><b>L'AVS</b> couvre les risques de <b>vieillesse</b> et de <b>décès</b> ;</li>
          <li><b>L'AI</b> couvre le risque d'<b>invalidité</b> ;</li>
          <li><b>Les PC</b> interviennent quand les deux premières ne suffisent pas.</li>
        </ul>
        <p>Le premier pilier vise à garantir une <b>base d'existence</b> aux personnes
        âgées, aux invalides et aux survivants. L'expression est à prendre <b>à la
        lettre</b> : l'AVS et l'AI doivent couvrir les « besoins vitaux ». Si leurs
        prestations n'y suffisent pas, l'État verse des <b>prestations complémentaires</b>.
        Grâce à cette manne supplémentaire du premier pilier, les assurés dans le besoin
        disposent du <b>minimum vital</b>.</p>
        <div class="keybox"><h4>Pourquoi AVS et AI s'étudient ensemble</h4>
          <p>Elles sont étroitement liées et fonctionnent en grande partie de la même
          manière — mêmes caisses, mêmes cotisations, même échelle de rentes. Les
          différences se rencontrent surtout au niveau des <b>prestations</b>.</p>
        </div>`
    },
    {
      h: "La rente maximale et le revenu qui y donne droit (2027)",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année 2027</th><th>par mois (CHF)</th><th>par année (CHF)</th></tr>
          <tr><td>Rente de vieillesse maximale</td><td><b>2 560</b></td><td><b>30 720</b></td></tr>
          <tr><td>Revenu annuel moyen pour l'obtenir</td><td>7 680</td><td><b>92 160</b></td></tr>
        </table></div>
        <p>Deux rapports à mémoriser, parce qu'ils relient le 1<sup>er</sup> et le
        2<sup>e</sup> pilier :</p>
        <ul>
          <li>Le revenu annuel moyen qui donne droit à la rente maximale vaut
          <b>trois fois</b> la rente maximale annuelle : 3 × 30 720 = <b>92 160</b>.</li>
          <li>Ce même chiffre de 92 160 fr. est la <b>limite supérieure du salaire annuel
          LPP</b>. Le piège d'examen fonctionne dans les deux sens.</li>
        </ul>
        <p>Rente de vieillesse <b>minimale</b> : 1 280 fr. par mois. Plafond pour un couple
        (deux rentes individuelles) : 3 840 fr. par mois. La rente de vieillesse est versée
        <b>13 fois</b> ; la rente AI reste à 12 versements.</p>`
    },
    {
      h: "Qui fait partie du cercle des personnes assurées",
      html: `
        <p><b>Sont obligatoirement assurés :</b></p>
        <ul>
          <li>Les personnes <b>non actives</b> qui ont leur <b>domicile en Suisse</b> —
          surtout les enfants, les étudiants et les personnes au foyer. <b>La nationalité
          ne joue aucun rôle.</b></li>
          <li>Les personnes qui <b>habitent et / ou travaillent en Suisse</b>, salariés
          comme indépendants, quelle que soit leur nationalité. Les <b>frontaliers</b> —
          qui travaillent en Suisse mais sont domiciliés à l'étranger — sont en principe
          également soumis à l'AVS.</li>
          <li>Les <b>citoyens suisses qui travaillent à l'étranger</b> :
            <ul>
              <li>au service de la <b>Confédération</b> (p. ex. le personnel des ambassades suisses) ;</li>
              <li>au service d'<b>organisations internationales</b> avec lesquelles le Conseil fédéral a conclu un accord (CICR, Croissant-Rouge) ;</li>
              <li>au service d'<b>organisations d'entraide de la DDC</b>, la Direction du développement et de la coopération (Caritas, Helvetas, EPER, Swissaid, Terre des Hommes).</li>
            </ul>
          </li>
        </ul>
        <p><b>Ne sont pas assurées</b>, bien qu'elles aient leur domicile ou leur lieu de
        travail en Suisse :</p>
        <ul>
          <li>les <b>diplomates étrangers</b>, surtout le personnel des ambassades ;</li>
          <li>les <b>fonctionnaires étrangers des organisations internationales</b>,
          libérés de l'obligation de s'assurer en vertu d'un accord conclu avec le Conseil
          fédéral — p. ex. les collaborateurs étrangers de l'ONU, de l'OIT ou de l'OMS à
          Genève.</li>
        </ul>`
    },
    {
      h: "Quitter la Suisse : maintien, détachement, assurance facultative",
      html: `
        <p><b>Principe :</b> les personnes qui quittent la Suisse ne sont en principe plus
        soumises à l'AVS. Trois exceptions :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation</th><th>Conditions</th></tr>
          <tr>
            <td><b>Assurés détachés à l'étranger</b><br>— restent soumis à l'AVS</td>
            <td>Travail <b>temporaire</b> à l'étranger, <b>24 mois au maximum</b> en
            général, pour le compte d'un employeur <b>en Suisse</b>, avec retour en Suisse
            une fois le travail terminé.</td>
          </tr>
          <tr>
            <td><b>Maintien de l'affiliation</b><br>— travailleurs qui s'installent à
            l'étranger et y travaillent</td>
            <td>Continuer à être payé par un employeur en Suisse ; avoir été soumis à
            l'obligation de cotiser pendant <b>5 ans au moins</b> avant le départ ; et
            <b>l'accord de l'employeur</b>.<br>Peuvent aussi rester affiliées les personnes
            qui séjournent temporairement à l'étranger <b>pour faire des études</b> et qui
            n'ont pas dépassé <b>30 ans</b>.</td>
          </tr>
          <tr>
            <td><b>Assurance facultative</b></td>
            <td>Réservée aux ressortissants <b>suisses et de l'UE / AELE</b> ; avoir cotisé
            <b>au moins 5 ans</b> à l'AVS avant de quitter la Suisse ; et le nouveau
            domicile doit se trouver <b>en dehors de l'UE et de l'AELE</b>.</td>
          </tr>
        </table></div>
        <p>Pour les <b>mineurs</b> et les <b>personnes mariées sans activité lucrative</b>
        qui étaient libérés du paiement des cotisations pour une raison quelconque, les
        années de domicile en Suisse comptent comme <b>années d'assurance</b>.</p>
        <div class="keybox"><h4>Accords internationaux</h4>
          <p>Avant un long voyage ou un séjour à l'étranger, il faut vérifier ses droits.
          La Suisse a conclu de nombreux accords contenant des règles spéciales ; le plus
          important est l'<b>accord sur la libre circulation des personnes</b> avec l'UE.
          Son détail n'est pas exigé à l'examen. Ce qu'il faut retenir : les <b>services
          d'information des caisses de compensation cantonales AVS</b> sont compétents pour
          toute question d'assurances sociales liée à un séjour à l'étranger.</p>
        </div>`
    },
    {
      h: "Qui est soumis à l'obligation de cotiser",
      html: `
        <p>Tous les assurés doivent cotiser, mais la <b>durée</b> de cette obligation
        n'est pas la même pour tous.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>De la naissance au 31 décembre de l'année du <b>17<sup>e</sup></b> anniversaire</th>
            <th>Dès le 1<sup>er</sup> janvier qui suit le <b>17<sup>e</sup></b> anniversaire, jusqu'au 31 décembre de l'année des <b>20 ans</b></th>
            <th>Dès le 1<sup>er</sup> janvier qui suit le <b>20<sup>e</sup></b> anniversaire, jusqu'à l'<b>âge de référence</b></th>
            <th>Après l'<b>âge de référence</b></th>
          </tr>
          <tr>
            <td><b>Pas d'obligation de cotiser</b></td>
            <td>Obligation <b>seulement</b> pour les personnes exerçant une <b>activité lucrative</b> (principale ou accessoire)</td>
            <td>Obligation pour les personnes exerçant une activité lucrative <b>et</b> pour les personnes <b>sans activité lucrative</b></td>
            <td>Obligation <b>uniquement</b> pour qui continue à exercer une activité lucrative, à l'exclusion des montants-limites non soumis à l'AVS</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Deux exemples du support</h4>
          <ul>
            <li><b>Remo Vinet</b> commence son apprentissage le 5 août 2026 et aura 16 ans
            le 3 novembre. Il devra cotiser <b>à partir du 1<sup>er</sup> janvier 2028</b>,
            premier jour de l'année qui suit celle de son 17<sup>e</sup> anniversaire.</li>
            <li><b>Julianne Mollet</b> a eu 19 ans le 3 mars 2025. Elle étudie à HEC, ses
            cours sont payés par ses parents, elle n'a pas d'activité lucrative. Elle devra
            cotiser <b>à partir du 1<sup>er</sup> janvier 2027</b> : les personnes non
            actives cotisent dès l'année qui suit celle de leur 20<sup>e</sup>
            anniversaire.</li>
          </ul>
        </div>
        <p>Les salariés ne sont pas les seuls à devoir cotiser : les <b>employeurs</b> y
        sont également tenus. <b>Travailleur et employeur paient chacun la moitié</b> ; les
        <b>indépendants</b> s'acquittent de la totalité. Les cotisations des <b>chômeurs</b>
        sont partagées à parts égales entre le chômeur et la caisse de chômage, la part du
        chômeur étant déduite de l'indemnité.</p>`
    },
    {
      h: "L'âge de référence (AVS 21)",
      html: `
        <p>La réforme <b>AVS 21</b> est entrée en vigueur le <b>1<sup>er</sup> janvier
        2024</b>. Le terme « âge de la retraite » y est remplacé par <b>« âge de
        référence »</b>.</p>
        <p>L'âge de référence des femmes est augmenté progressivement de <b>trois mois par
        an</b>. L'augmentation a débuté <b>un an après</b> l'entrée en vigueur, soit en
        <b>2025</b>. Les femmes nées en <b>1960</b> avaient 64 ans en 2024 et ne sont donc
        pas concernées.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année de naissance</th><th>Âge de référence</th></tr>
          <tr><td>1961</td><td>64 ans + 3 mois</td></tr>
          <tr><td>1962</td><td>64 ans + 6 mois</td></tr>
          <tr><td>1963</td><td>64 ans + 9 mois</td></tr>
          <tr><td>1964 et suivantes</td><td>65 ans</td></tr>
        </table></div>
        <p>À partir de <b>2028</b>, l'âge de référence des femmes est le même que celui des
        hommes : <b>65 ans</b>. Le même âge de référence s'applique à la <b>prévoyance
        professionnelle</b>.</p>`
    },
    {
      h: "Cotisations des salariés : le salaire déterminant et les taux",
      html: `
        <p>La cotisation AVS se calcule au prorata du <b>revenu du travail</b> — on parle de
        <b>salaire déterminant</b> ou de <b>revenu AVS</b>. Le taux et l'assiette diffèrent
        selon qu'il s'agit de travailleurs dépendants, d'indépendants ou de personnes sans
        activité lucrative.</p>
        <p>Pour les salariés, le revenu AVS correspond au <b>salaire brut tel qu'il figure
        sur le certificat de salaire</b> : le salaire de base <b>augmenté des
        indemnités</b> — commissions, 13<sup>e</sup> mois, gratifications, cadeaux pour
        années de service, participations au bénéfice, primes de fidélité. Les
        <b>prestations en nature</b> (nourriture, logement) en font également partie et
        doivent être converties en numéraire.</p>
        <p>Les cotisations sont versées à la <b>caisse de compensation AVS</b>.
        L'<b>employeur est responsable du prélèvement</b> : il déduit la part de l'employé
        à chaque paiement de salaire. Comme les caisses de compensation gèrent aussi l'AI et
        les APG, les cotisations de ces <b>trois</b> assurances sont prélevées <b>en
        bloc</b>, moitié par l'employeur et moitié par le travailleur.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Taux 2027 (du salaire AVS)</th><th>Total</th><th>dont ½ travailleur</th><th>dont ½ employeur</th></tr>
          <tr><td>AVS</td><td>8,70 %</td><td>4,35 %</td><td>4,35 %</td></tr>
          <tr><td>AI</td><td>1,40 %</td><td>0,70 %</td><td>0,70 %</td></tr>
          <tr><td>APG</td><td>0,50 %</td><td>0,25 %</td><td>0,25 %</td></tr>
          <tr><th>Total</th><th>10,6 %</th><th>5,3 %</th><th>5,3 %</th></tr>
        </table></div>
        <p>Les <b>frais d'administration</b> des caisses sont facturés aux
        <b>employeurs</b>. Ils varient selon la caisse de compensation mais ne dépassent pas
        <b>5 % de la somme des cotisations AVS/AI/APG</b> (part employeur et part
        travailleur réunies).</p>
        <div class="keybox"><h4>Exemple</h4>
          <p>Cotisations AVS, AI et APG = 19 825 fr. → frais d'administration de 5 % =
          <b>991,25 fr.</b></p>
        </div>`
    },
    {
      h: "Cotisations des indépendants : le barème dégressif",
      html: `
        <p>Les travailleurs indépendants versent la <b>totalité</b> des cotisations à la
        caisse de compensation <b>de leur canton</b> ou à celle de <b>leur association
        professionnelle</b>. Le taux dépend du <b>revenu net soumis à cotisation</b>,
        déterminé sur la base des <b>impôts sur le revenu</b>.</p>
        <p>Pour l'année en cours, la caisse perçoit des <b>cotisations provisoires</b>
        fondées sur les revenus actuels. Dès que les autorités fiscales lui communiquent le
        montant définitif de l'impôt sur le revenu, elle calcule les <b>cotisations
        définitives</b> et, selon le cas, demande un supplément ou procède à un
        remboursement.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Revenu AVS/AI/APG 2027</th><th>Taux</th></tr>
          <tr><td>Revenu supérieur à <b>61 500 fr.</b> (taux fixe)</td><td><b>10 %</b></td></tr>
          <tr><td>59 000 à 61 500 fr.</td><td>9,321 %</td></tr>
          <tr><td>…</td><td>…</td></tr>
          <tr><td>10 300 à 17 700 fr.</td><td>5,371 %</td></tr>
          <tr><td>0 à 10 300 fr.</td><td><b>541 fr. par année</b> (cotisation minimale)</td></tr>
        </table></div>
        <p>C'est un <b>barème dégressif</b> : plus le revenu est faible, plus le taux
        baisse, jusqu'à la cotisation minimale. Les deux bornes à retenir sont
        <b>10 300</b> et <b>61 500</b> fr.</p>`
    },
    {
      h: "Cotisations des personnes sans activité lucrative : la fortune fictive",
      html: `
        <p>Même ceux qui n'ont pas de revenu professionnel doivent cotiser. L'obligation
        commence le <b>1<sup>er</sup> janvier de l'année qui suit le 20<sup>e</sup>
        anniversaire</b>. Comme les indépendants, ils versent leurs cotisations à la
        <b>caisse cantonale de compensation</b>.</p>
        <p>Le calcul se fonde sur deux éléments : la <b>fortune</b> et le <b>revenu sous
        forme de rente</b> (revenu de remplacement ou de substitution).</p>
        <div class="keybox"><h4>Ce qui ne compte pas comme revenu sous forme de rente</h4>
          <ul>
            <li>les prestations de l'<b>AI</b> ;</li>
            <li>les <b>prestations complémentaires</b> à l'AVS et à l'AI ;</li>
            <li>les <b>prestations transitoires</b> pour chômeurs âgés.</li>
          </ul>
        </div>
        <p>Le <b>tableau synoptique des taux de cotisations</b> établi par l'OFAS fixe la
        cotisation ; il est <b>contraignant</b>. Le revenu AVS est calculé sur une
        <b>fortune technique, dite fictive</b> :</p>
        <p style="text-align:center"><b>Fortune (déclaration fiscale) + 20 × revenu annuel
        sous forme de rentes (sauf rentes AI) = fortune fictive</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Fortune fictive 2027</th><th>Cotisations AVS/AI/APG par année</th></tr>
          <tr><td>9 160 000 fr. et plus</td><td>maximum <b>27 050 fr.</b></td></tr>
          <tr><td>…</td><td>…</td></tr>
          <tr><td>460 000 à 510 000 fr.</td><td>869,20 fr.</td></tr>
          <tr><td>410 000 à 460 000 fr.</td><td>763,20 fr.</td></tr>
          <tr><td>360 000 à 410 000 fr.</td><td>657,20 fr.</td></tr>
          <tr><td>inférieure à 360 000 fr.</td><td>minimum <b>541 fr.</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Les deux exemples du support</h4>
          <ul>
            <li><b>Mme Bluche</b>, 22 ans, étudiante, sans fortune, ses études payées par
            ses parents. L'aide des parents <b>n'est pas un revenu de substitution</b> :
            elle paie la cotisation minimale, <b>541 fr.</b></li>
            <li><b>M. Dulac</b>, invalide depuis un accident de voiture, perçoit une rente
            AI de 21 600 fr. et une rente AA de 21 240 fr. par année ; sa déclaration
            fiscale fait état d'une fortune de 55 000 fr.<br>
            Fortune fictive = 55 000 + (20 × 21 240) = <b>479 800 fr.</b> → cotisation
            <b>869,20 fr.</b> La rente AI de 21 600 fr. <b>n'entre pas</b> dans le
            calcul.</li>
          </ul>
          <p>S'y ajoutent les frais d'administration de la caisse, <b>5 % au maximum</b>.</p>
        </div>`
    },
    {
      h: "Cas spécial : le conjoint au foyer",
      html: `
        <p>Lorsque, dans un couple marié ou en partenariat enregistré, <b>les deux
        conjoints travaillent</b>, chacun est soumis à cotisations et paie celles qui
        correspondent à son propre revenu — peu importe qu'il soit salarié ou
        indépendant.</p>
        <p>Il en va autrement lorsque l'un des conjoints <b>renonce à son activité
        lucrative</b>. Celui qui reste au foyer <b>remplit automatiquement son devoir de
        cotiser</b> si son partenaire verse <b>au moins le double de la cotisation minimale
        AVS des personnes sans activité lucrative</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année 2027 — libération de l'obligation de cotiser</th></tr>
          <tr><td>Cotisations AVS du conjoint actif supérieures à <b>1 082 fr. par
          année</b> (= 2 × le montant minimal de 541 fr.)</td></tr>
        </table></div>
        <div class="keybox"><h4>Exemple</h4>
          <p><b>M. Vuillaume</b> est homme au foyer : il s'occupe du ménage et des enfants.
          Sa femme est cheffe de service dans une fiduciaire. En tant que salariée, ses
          cotisations AVS sont déduites directement de son salaire.</p>
          <p>Mme Vuillaume gagne <b>76 000 fr. par an</b> (salaire AVS). Avec son employeur,
          elle verse annuellement <b>8 056 fr.</b> de cotisations AVS/AI/APG — soit
          exactement 76 000 × 10,6 %. Sa contribution dépassant largement le double de la
          cotisation minimale des personnes non actives, <b>son mari ne devra rien
          payer</b>.</p>
        </div>`
    },
    {
      h: "Récapitulation — personnes assurées et cotisations",
      html: `
        <p><b>Personnes assurées à l'AVS</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Régime obligatoire</th>
            <td>
              <ul>
                <li>Personnes non actives domiciliées en Suisse</li>
                <li>Personnes actives habitant et travaillant en Suisse</li>
                <li>Frontaliers travaillant en Suisse mais domiciliés à l'étranger</li>
                <li>Citoyens suisses travaillant à l'étranger au service de la Confédération, de certaines organisations internationales et des œuvres d'entraide reconnues par la Confédération</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>Ne sont pas assurés</th>
            <td>
              <ul>
                <li>Les diplomates étrangers en Suisse</li>
                <li>Les fonctionnaires étrangers d'organisations internationales basées en Suisse</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>Maintien de l'affiliation à l'AVS / assurance facultative</th>
            <td>Dans certains cas, les ressortissants suisses séjournant à l'étranger peuvent rester affiliés à l'AVS ou s'assurer facultativement.</td>
          </tr>
        </table></div>

        <p><b>Personnes soumises à cotisation</b></p>
        <ul>
          <li>Les cotisations des <b>salariés</b> sont payées pour <b>moitié par
          l'employeur et moitié par l'employé</b>.</li>
          <li>Les <b>indépendants</b> et les <b>personnes sans activité lucrative</b>
          paient les cotisations <b>de leur propre poche</b>.</li>
        </ul>

        <p><b>Âge de référence</b> — à partir de 2025, l'âge de référence des femmes passe
        de 64 à 65 ans par tranches successives de <b>3 mois</b>. L'augmentation concerne
        pour la première fois les femmes nées en <b>1961</b> (âge de référence : 64 ans
        + 3 mois). À partir de <b>2028</b>, l'âge de référence est le même pour les femmes
        et pour les hommes : <b>65 ans</b>.</p>

        <p><b>Montant des cotisations</b> — les cotisations AVS/AI/APG sont perçues
        <b>en bloc</b>.</p>
        <ul>
          <li><b>Salariés</b> : le <b>salaire brut</b> mentionné sur la fiche de salaire est
          déterminant. L'employeur déduit les cotisations des travailleurs à chaque
          paiement de salaire et les <b>reverse ensuite avec sa propre part</b> à la caisse
          de compensation compétente.</li>
          <li><b>Indépendants</b> : c'est le <b>revenu net AVS</b> qui fait foi. Les
          cotisations sont versées directement à la caisse de compensation AVS
          compétente.</li>
          <li><b>Personnes non actives</b> : le calcul s'effectue sur la base d'une
          <b>fortune fictive</b> ; le taux correspondant est fourni par le <b>tableau
          synoptique des taux de cotisations de l'OFAS</b>. L'époux ou l'épouse sans
          activité lucrative est <b>libéré(e)</b> de l'obligation de cotiser si son conjoint
          s'acquitte déjà du <b>double de la cotisation minimale</b> AVS des personnes non
          actives.</li>
        </ul>
        <p>Les barèmes officiels sont publiés sur <b>www.avs-ai.ch</b>.</p>

        <div class="keybox"><h4>Une nuance à connaître : cotiser après l'âge de référence</h4>
          <p>Le tableau principal précise que l'obligation ne subsiste que pour qui
          poursuit une activité lucrative, <b>à l'exclusion des montants-limites non soumis
          à l'AVS</b> (la franchise des rentiers). La récapitulation ajoute l'autre face de
          la règle : ces cotisations versées après l'âge de référence peuvent servir à
          <b>combler des années de cotisation manquantes</b>. Les deux formulations ne se
          contredisent pas — l'une porte sur ce qui est exonéré, l'autre sur ce que la
          cotisation rapporte.</p>
        </div>`
    }
  ]);
})();
