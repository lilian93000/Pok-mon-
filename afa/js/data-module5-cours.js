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
    },

    /* ----- Leçon « Prestations des assurances AVS et AI » ----- */
    {
      h: "Les prestations de l'AVS et de l'AI en bref",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Prestations AVS couvrant le risque de <b>vieillesse</b></th>
            <th>Prestations de l'AVS pour les <b>survivants</b></th>
            <th>Prestations de l'AI en cas d'<b>incapacité de gain</b></th>
          </tr>
          <tr>
            <td><ul><li>Rente de vieillesse</li><li>Rente pour enfant</li><li>Allocation pour impotent</li><li>Moyens auxiliaires</li></ul></td>
            <td><ul><li>Rente de veuve</li><li>Rente de veuf</li><li>Rente d'orphelin</li></ul></td>
            <td><ul><li>Mesures de réinsertion dans la vie active</li><li>Moyens auxiliaires</li><li>Rente AI</li><li>Rente pour enfant</li><li>Allocation pour impotent</li></ul></td>
          </tr>
        </table></div>
        <div class="keybox"><h4>La règle qu'on oublie</h4>
          <p>Lorsque l'âge de référence est atteint, le droit aux prestations de vieillesse
          commence — mais <b>la caisse de compensation ne paie pas d'elle-même</b>. Celui
          qui veut faire valoir ses droits doit adresser sa demande à la caisse sur un
          <b>formulaire officiel</b>.</p>
        </div>`
    },
    {
      h: "La rente de vieillesse : les deux facteurs",
      html: `
        <p>La rente de vieillesse est une somme d'argent versée <b>mensuellement</b> aux
        personnes qui ont atteint l'âge de référence. Son <b>montant</b> dépend de
        <b>deux facteurs</b>, et de deux seulement :</p>
        <ul>
          <li>la <b>somme des années de cotisations</b> ;</li>
          <li>le <b>revenu annuel moyen déterminant</b>.</li>
        </ul>
        <p>Le premier décide si la rente est <b>complète ou partielle</b>, le second
        <b>à quel niveau</b> de l'échelle 44 elle se situe. Les deux questions sont
        indépendantes : on peut avoir un revenu élevé et une rente réduite par des lacunes,
        comme l'inverse.</p>`
    },
    {
      h: "Durée de cotisation : rente complète ou rente partielle",
      html: `
        <p>Avec la réforme AVS 21, l'âge de référence des femmes est progressivement relevé
        de 64 à 65 ans. Les <b>hommes</b> doivent avoir cotisé <b>44 ans</b> comme
        auparavant ; les <b>femmes nées jusqu'en 1960</b>, <b>43 ans</b>, avec une
        augmentation de trois mois par an pour les années <b>1961 à 1964</b>. À partir de
        <b>2028, hommes et femmes doivent avoir 44 années de cotisation.</b></p>
        <ul>
          <li>Seuls les assurés qui ont payé leurs cotisations <b>pendant toute la durée</b>
          de leur assujettissement à l'AVS ont droit à une <b>rente complète</b>.</li>
          <li>Les autres reçoivent une <b>rente partielle</b>. Les cotisations non versées
          pendant des années de séjour ou d'études à l'étranger réduisent la rente complète
          d'un certain pourcentage.</li>
        </ul>
        <p><b>Formule de la rente partielle :</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Rente partielle</th><td>=</td><td>rente complète <b>×</b> nombre d'années de cotisations <b>payées</b><br><b>÷</b> nombre d'années de cotisations <b>dues</b></td></tr>
        </table></div>`
    },
    {
      h: "Les trois moyens de combler une lacune de cotisations",
      html: `
        <p>Il existe <b>peu</b> de moyens de combler les lacunes — trois exactement, et
        chacun a sa condition propre.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Moyen</th><th>Condition</th><th>Portée</th></tr>
          <tr>
            <td><b>Années de jeunesse</b></td>
            <td>Avoir versé des cotisations AVS <b>entre 18 et 20 ans</b> — typiquement les apprentis</td>
            <td><b>3 années</b> de cotisations au maximum</td>
          </tr>
          <tr>
            <td><b>Mois d'appoint</b></td>
            <td>Lacune <b>antérieure au 1<sup>er</sup> janvier 1979</b>, et la personne était assurée ou pouvait le devenir à ce moment-là</td>
            <td>Selon le total des années entières de cotisation :<br>• jusqu'à <b>12 mois</b> pour <b>20 à 26</b> années<br>• jusqu'à <b>24 mois</b> pour <b>27 à 33</b> années<br>• jusqu'à <b>36 mois</b> pour <b>34 et plus</b></td>
          </tr>
          <tr>
            <td><b>Rattrapage</b></td>
            <td>Des cotisations étaient <b>dues</b> et n'ont pas été versées</td>
            <td>Les <b>5 dernières années</b>, pas davantage</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Exemple : M. Fric</h4>
          <p>Né le 11 novembre 1961, 20 ans en 1981, l'année de sa maturité. Études à
          l'Université de Genève de 1982 à sa licence en 1986 — il paie régulièrement les
          cotisations des personnes non actives pendant toutes ses années d'études. Une
          année en entreprise, puis <b>12 mois de tour du monde : les cotisations de 1988
          ne sont pas payées</b>. Retour en Suisse en 1989, il y travaille jusqu'en 1994.
          <b>De 1995 à 1997, deuxième formation aux États-Unis.</b> Retour définitif en
          1998.</p>
          <p>Lacune : <b>4 années</b> (1988, puis 1995 à 1997), soit environ <b>10 % de la
          rente complète</b>. Noter que les années d'études en Suisse ne créent aucune
          lacune — il a cotisé comme personne non active ; ce sont les années <b>à
          l'étranger</b> qui coûtent.</p>
        </div>`
    },
    {
      h: "Le revenu annuel moyen déterminant et le compte individuel",
      html: `
        <p>Les revenus varient beaucoup sur 43 ou 44 ans. L'AVS en tient compte en prenant
        le <b>revenu annuel moyen</b> de l'activité lucrative comme base de calcul.</p>
        <p>La caisse de compensation tient un <b>compte individuel</b> pour chacun de ses
        affiliés et y inscrit les revenus pour lesquels des cotisations ont été payées. En
        changeant d'employeur on change souvent de caisse, et la nouvelle ouvre un autre
        compte : la plupart des gens ont donc <b>plusieurs comptes individuels</b>.</p>
        <p>Lorsqu'un cas d'assurance survient, <b>la dernière caisse</b> à laquelle l'assuré
        a adhéré doit rassembler tous les comptes individuels existants. Le registre de la
        <b>Centrale de compensation AVS</b> l'aide dans cette démarche.</p>
        <p><b>Formule (personne non mariée) :</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Revenu annuel moyen déterminant</th>
            <td>=</td>
            <td>Somme de tous les revenus annuels inscrits sur les comptes individuels<br>
            <b>×</b> le facteur de revalorisation<br>
            <b>÷</b> nombre d'années de cotisations</td>
            <td>+</td>
            <td>Bonifications pour tâches éducatives <b>ou</b> pour tâches d'assistance<br>
            <b>÷</b> nombre d'années de cotisations</td>
          </tr>
        </table></div>
        <p>Le <b>facteur de revalorisation</b> est un indice par lequel la somme des revenus
        est revalorisée pour compenser le <b>renchérissement</b> survenu pendant les années
        de cotisations. L'OFAS le calcule chaque année et le publie dans un tableau à
        <b>caractère obligatoire</b>.</p>`
    },
    {
      h: "Bonifications pour tâches éducatives et pour tâches d'assistance",
      html: `
        <p>Ce ne sont <b>pas des prestations en espèces</b> : ce sont des <b>majorations du
        revenu</b>, prises en considération lors du calcul de la rente <b>seulement</b>.
        Personne ne les touche sur son compte en banque.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Bonifications pour tâches éducatives (BTE)</th><th>Bonifications pour tâches d'assistance (BTA)</th></tr>
          <tr><td><b>Qui</b></td><td>Celui qui a exercé l'<b>autorité parentale</b> sur un ou plusieurs enfants de <b>moins de 16 ans</b>, pour chaque année concernée</td><td>Celui qui prend en charge des <b>parents nécessitant des soins</b></td></tr>
          <tr><td><b>Montant</b></td><td colspan="2"><b>Le triple de la rente de vieillesse annuelle minimale</b> en vigueur au moment de la naissance du droit à la rente</td></tr>
          <tr><td><b>Démarche</b></td><td><b>Automatique</b></td><td><b>Demande écrite, renouvelable chaque année</b>, auprès de la caisse cantonale de compensation</td></tr>
        </table></div>
        <div class="keybox"><h4>Les trois pièges</h4>
          <ul>
            <li><b>BTE et BTA ne sont pas cumulables.</b></li>
            <li>Pour les BTE, <b>l'année de naissance n'est pas comptée</b>, et l'année où
            l'enfant atteint 16 ans est comptée <b>en totalité</b>.</li>
            <li>Pour les personnes mariées, la bonification est <b>répartie par moitié</b>
            entre les deux conjoints, en fonction de la durée du mariage.</li>
          </ul>
        </div>`
    },
    {
      h: "L'échelle 44",
      html: `
        <p>Le revenu annuel moyen déterminant permet de lire la <b>rente de vieillesse
        complète</b> dans une liste publiée par l'OFAS : l'<b>échelle 44</b>. Les rentes
        étant périodiquement adaptées au renchérissement, il faut <b>toujours utiliser
        l'échelle la plus récente</b> — www.ahv-iv.ch → Formulaires → Listes diverses →
        Échelle de rentes 44.</p>
        <p>L'échelle comporte plusieurs colonnes ; <b>la première est la plus importante</b>
        pour le calcul de la rente de vieillesse. Quelques repères de l'échelle 2027
        (montants mensuels en francs) :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Revenu annuel moyen déterminant<br><i>jusqu'à</i></th><th>Rente de vieillesse<br>et d'invalidité</th><th>Rente de veuve / veuf</th><th>Rente d'orphelin<br>ou pour enfant</th></tr>
          <tr><td>15 360</td><td><b>1 280</b> <i>(minimum)</i></td><td>1 024</td><td>512</td></tr>
          <tr><td>30 720</td><td>1 613</td><td>1 290</td><td>645</td></tr>
          <tr><td>46 080</td><td>1 946</td><td>1 556</td><td>778</td></tr>
          <tr><td>59 904</td><td>2 130</td><td>1 704</td><td>852</td></tr>
          <tr><td>61 440</td><td>2 150</td><td>1 720</td><td>860</td></tr>
          <tr><td>76 800</td><td>2 355</td><td>1 884</td><td>942</td></tr>
          <tr><td>92 160 <i>et plus</i></td><td><b>2 560</b> <i>(maximum)</i></td><td>2 048</td><td>1 024</td></tr>
        </table></div>
        <p>À lire dans ce tableau : la rente de veuve ou de veuf vaut <b>80 %</b> de la
        rente de vieillesse, la rente d'orphelin ou pour enfant <b>40 %</b>. La rente
        plafonne à 2 560 fr. dès que le revenu déterminant atteint 92 160 fr. — au-delà, un
        revenu plus élevé n'apporte plus rien.</p>`
    },
    {
      h: "La 13e rente de vieillesse",
      html: `
        <p>Depuis <b>2026</b>, une <b>rente mensuelle supplémentaire</b> est versée chaque
        année <b>en décembre</b> ; le premier versement a eu lieu en décembre 2026. Elle
        correspond à <b>un douzième de la rente de vieillesse annuelle</b> et est versée
        <b>automatiquement</b>, en même temps que la rente de décembre, à qui a droit à une
        rente de vieillesse ce mois-là.</p>
        <p><b>Ne sont pas pris en compte</b> dans son calcul : les rentes pour enfants, les
        rentes complémentaires, et les suppléments de rente des femmes de la génération de
        transition AVS 21.</p>
        <div class="keybox"><h4>13 fois ou 12 fois ?</h4>
          <ul>
            <li><b>Seules les rentes de vieillesse</b> sont versées <b>13 fois</b> par an.</li>
            <li>Les rentes de <b>survivants</b> et d'<b>invalidité</b> restent à <b>12</b> versements.</li>
          </ul>
        </div>
        <p><b>Montants annuels des rentes AVS dès 2027, 13<sup>e</sup> rente comprise :</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><td>Rente minimale annuelle</td><td><b>16 640 fr.</b></td><td><i>1 280 × 13</i></td></tr>
          <tr><td>Rente maximale annuelle</td><td><b>33 280 fr.</b></td><td><i>2 560 × 13</i></td></tr>
          <tr><td>Rente maximale annuelle pour un couple marié</td><td><b>49 920 fr.</b></td><td><i>3 840 × 13</i></td></tr>
        </table></div>
        <div class="keybox"><h4>Attention au piège des deux « rentes annuelles »</h4>
          <p>La rente maximale annuelle <b>effectivement versée</b> est de <b>33 280 fr.</b>
          (13 mois). Mais les charnières de la <b>LPP</b> se calculent toujours sur
          <b>30 720 fr.</b> (12 mois) : seuil d'entrée = ¾ de 30 720 = 23 040, déduction de
          coordination = ⅞ de 30 720 = 26 880, limite supérieure = 3 × 30 720 = 92 160. Ne
          jamais appliquer le chiffre de la 13<sup>e</sup> rente aux calculs LPP.</p>
        </div>`
    },
    {
      h: "Flexibilisation de la retraite (AVS 21)",
      html: `
        <p>Depuis la réforme AVS 21, la rente de vieillesse peut être perçue <b>entre 63 et
        70 ans</b>, à partir d'un <b>mois librement choisi</b> — alors que jusque-là seuls
        un ou deux <b>années complètes</b> d'anticipation étaient possibles.</p>
        <ul>
          <li>Rente perçue <b>avant</b> l'âge de référence → elle est <b>réduite</b>.</li>
          <li>Rente perçue <b>après</b> l'âge de référence → l'assuré bénéficie d'un
          <b>supplément</b>.</li>
        </ul>
        <p>Il est en outre possible de demander une <b>retraite anticipée partielle et / ou
        un report partiel</b> : la retraite peut être anticipée ou reportée <b>entre 20 % et
        80 %</b>. L'anticipation ou le report à <b>100 %</b> reste également valable.</p>
        <div class="keybox"><h4>Exemple de combinaison</h4>
          <p>Perception anticipée de <b>20 %</b> de la rente, puis perception d'un nouveau
          <b>30 %</b> à l'atteinte de l'âge de référence, et <b>ajournement des 50 %
          restants</b>.</p>
        </div>
        <p><b>Taux de réduction ordinaires</b>, valables pour les hommes comme pour les
        femmes de la génération transitoire : <b>6,8 % pour un an</b> d'anticipation et
        <b>13,6 % pour deux ans</b>. En cas de perception anticipée au mois, ces taux sont
        appliqués <b>proportionnellement</b>.</p>`
    },
    {
      h: "Mesures de compensation pour la génération transitoire",
      html: `
        <p>La <b>génération transitoire</b> se compose des femmes <b>nées de 1961 à
        1969</b>. Elles profitent de <b>deux mesures de compensation</b> :</p>
        <ul>
          <li>celles qui perçoivent leur rente <b>à partir de l'âge de référence</b>
          touchent un <b>supplément à vie</b> sur leur rente de vieillesse ;</li>
          <li>celles qui la perçoivent <b>de manière anticipée</b> profitent de <b>taux de
          réduction inférieurs</b>.</li>
        </ul>
        <p><b>Le supplément de base</b> dépend du revenu annuel moyen :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><td>Revenu annuel moyen <b>bas</b> (≤ 61 440 fr.)</td><td><b>160 fr.</b></td></tr>
          <tr><td>Revenu annuel moyen <b>intermédiaire</b> (61 441 à 76 800 fr.)</td><td><b>100 fr.</b></td></tr>
          <tr><td>Revenu annuel moyen <b>élevé</b> (≥ 76 801 fr.)</td><td><b>50 fr.</b></td></tr>
        </table></div>
        <p>Le supplément effectivement versé est un <b>pourcentage de ce supplément de
        base</b>, qui dépend de l'année de naissance :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année de naissance</th><th>Âge de référence</th><th>Supplément mensuel<br>(en % du supplément de base)</th></tr>
          <tr><td>1961</td><td>64 ans + 3 mois</td><td>25 %</td></tr>
          <tr><td>1962</td><td>64 ans + 6 mois</td><td>50 %</td></tr>
          <tr><td>1963</td><td>64 ans + 9 mois</td><td>75 %</td></tr>
          <tr><td>1964</td><td>65 ans</td><td><b>100 %</b></td></tr>
          <tr><td>1965</td><td>65 ans</td><td><b>100 %</b></td></tr>
          <tr><td>1966</td><td>65 ans</td><td>81 %</td></tr>
          <tr><td>1967</td><td>65 ans</td><td>63 %</td></tr>
          <tr><td>1968</td><td>65 ans</td><td>44 %</td></tr>
          <tr><td>1969</td><td>65 ans</td><td>25 %</td></tr>
        </table></div>
        <p>La courbe monte jusqu'aux cohortes <b>1964 et 1965</b>, qui touchent 100 %, puis
        redescend : ce sont elles qui subissent le relèvement en entier sans avoir eu le
        temps de s'y préparer.</p>
        <p>Les femmes de la génération transitoire peuvent percevoir leur rente <b>dès
        62 ans</b>, avec des taux de réduction préférentiels :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Perception anticipée à l'âge de</th><th>Revenu annuel moyen bas</th><th>Revenu intermédiaire</th><th>Revenu élevé</th></tr>
          <tr><td>64 ans</td><td><b>0 %</b></td><td>2,5 %</td><td>3,5 %</td></tr>
          <tr><td>63 ans</td><td>2 %</td><td>4,5 %</td><td>6,5 %</td></tr>
          <tr><td>62 ans</td><td>3 %</td><td>6,5 %</td><td>10,5 %</td></tr>
        </table></div>
        <p>Les femmes nées en <b>1961 et 1962</b> pouvaient anticiper dès 2023 ou 2024, soit
        avant l'entrée en vigueur des mesures de compensation : elles ne bénéficient de
        <b>taux préférentiels qu'à partir de 2025</b>.</p>`
    },
    {
      h: "Activité lucrative après l'âge de référence",
      html: `
        <p>Qui exerce une activité lucrative après l'âge de référence et perçoit un salaire
        soumis à l'AVS bénéficie d'une <b>franchise de 1 400 fr. par mois</b>, soit
        <b>16 800 fr. par an</b>. Cette franchise était jusqu'ici déduite <b>dans tous les
        cas</b> ; <b>depuis 2024, il est possible de choisir de la déduire ou non</b>.</p>
        <p>À la fin de l'activité lucrative, un <b>nouveau calcul de la rente de
        vieillesse</b> peut être demandé sous certaines conditions, et il peut entraîner une
        <b>augmentation</b> : les revenus perçus après l'âge de référence et, le cas
        échéant, la durée de cotisation supplémentaire sont pris en compte. Avec une
        condition : <b>il ne faut pas déjà percevoir la rente complète maximale</b>
        (2027 : 2 560 fr.).</p>
        <div class="keybox"><h4>Pourquoi renoncer à la franchise</h4>
          <p>Renoncer à la franchise signifie cotiser sur la totalité du salaire — donc
          payer davantage, mais aussi inscrire davantage sur son compte individuel. Cela
          n'a d'intérêt que pour qui n'a <b>pas encore atteint la rente maximale</b> ou
          cherche à <b>combler des lacunes</b>. Pour quelqu'un qui touche déjà 2 560 fr., la
          renonciation ne rapporte rien.</p>
        </div>`
    },
    {
      h: "Rente partielle : l'exemple chiffré de M. Fric",
      html: `
        <p>M. Fric avait <b>4 années de lacunes</b> après son tour du monde et ses séjours à
        l'étranger : <b>40 années de cotisations au lieu de 44</b>.</p>
        <p>Hypothèse : la caisse calcule sa rente sur un revenu annuel moyen de
        <b>60 000 fr.</b> S'il bénéficiait d'une rente complète, il recevrait <b>2 130 fr.</b>
        selon l'échelle 44 de 2027. Mais ses lacunes ne lui donnent droit qu'à une rente
        partielle :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Rente partielle</th><td>=</td><td>2 130 <b>×</b> 40 <b>÷</b> 44</td><td>=</td><td><b>1 936 fr.</b></td></tr>
        </table></div>
        <p>Ces 4 années de cotisations manquantes lui coûtent en définitive <b>194 fr. par
        mois</b> — à vie.</p>`
    },
    {
      h: "La rente de vieillesse pour un couple",
      html: `
        <p>Les personnes mariées reçoivent <b>chacune leur propre rente</b>, versée au
        moment où elles atteignent individuellement l'âge de référence. Les personnes ayant
        conclu un <b>partenariat enregistré</b> sont assimilées aux couples mariés.</p>
        <div class="keybox"><h4>Exemple : M. et Mme Verdun</h4>
          <ul>
            <li><b>M. Verdun</b> a eu 65 ans le 3 mars 2025 → il reçoit sa rente dès le
            <b>1<sup>er</sup> avril 2025</b>.</li>
            <li><b>Mme Verdun</b> aura 64 ans le 10 octobre 2025 → elle recevra sa rente
            à partir du <b>1<sup>er</sup> février 2026</b>, l'âge de référence des femmes
            nées en 1961 étant de 64 ans + 3 mois.</li>
          </ul>
          <p>À retenir de ces deux dates : la rente commence le <b>mois qui suit</b> celui
          où l'âge de référence est atteint.</p>
        </div>
        <p>Le calcul présente deux particularités :</p>
        <ul>
          <li><b>Le plafonnement.</b> Le total des deux rentes d'un couple marié ne peut
          dépasser <b>150 % du montant maximal de la rente de vieillesse simple</b>. S'il
          est dépassé, les rentes sont réduites à ce pourcentage. En 2027 : 2 560 × 150 % =
          <b>3 840 fr. par mois</b>.</li>
          <li><b>Le splitting</b> (partage) du revenu acquis pendant les années de mariage.
          Les revenus réalisés durant le mariage sont <b>répartis par moitié</b> entre les
          deux conjoints : la moitié du revenu moyen du mari est créditée au compte AVS de
          sa femme, et la moitié de celui de l'épouse au compte AVS du mari. Le partage se
          fait <b>en même temps pour les bonifications</b> pour tâches éducatives et pour
          tâches d'assistance.</li>
        </ul>
        <div class="keybox"><h4>Ce que fait le splitting</h4>
          <p>Mme Verdun n'a pas exercé d'activité lucrative pendant son mariage : son revenu
          annuel moyen est faible. Le splitting lui crédite la moitié du revenu moyen de son
          mari, <b>ce qui augmente sa rente</b>. Le splitting corrige donc le déséquilibre
          créé par une répartition inégale du travail rémunéré dans le couple.</p>
        </div>`
    },
    {
      h: "La rente pour enfant",
      html: `
        <p>Le parent qui, à l'âge de la retraite, a encore des enfants <b>mineurs ou en
        formation</b> a droit à une <b>rente pour enfant</b>, qui <b>s'ajoute</b> à sa rente
        de vieillesse.</p>
        <p>Elle est d'une <b>durée limitée</b> : versée jusqu'au <b>18<sup>e</sup>
        anniversaire</b> de l'enfant, ou jusqu'à la <b>fin de la formation</b>, mais
        <b>jamais au-delà de ses 25 ans révolus</b>.</p>
        <p>Son montant correspond à <b>40 % de la rente de vieillesse</b> du parent
        retraité — c'est la colonne « rente d'orphelin ou pour enfant » de l'échelle 44.</p>
        <p>Lorsque <b>les deux parents sont à la retraite</b>, chacun des deux conjoints
        reçoit une rente pour enfant, mais d'un montant <b>réduit</b> : le total des deux
        rentes ne doit pas dépasser <b>60 % de la rente de vieillesse maximale</b>.</p>
        <div class="keybox"><h4>Exemple : M. Bloc</h4>
          <p>65 ans, à la retraite, il reçoit tous les mois sa rente de vieillesse. Il a eu
          un enfant à 53 ans ; son fils a aujourd'hui 12 ans. M. Bloc reçoit, <b>en plus</b>
          de sa rente AVS, une rente pour enfant de <b>40 % de sa rente de vieillesse</b>.</p>
        </div>`
    },
    {
      h: "L'allocation pour impotent de l'AVS",
      html: `
        <p>De nombreuses personnes ne sont plus, ou qu'imparfaitement, en mesure
        d'accomplir les <b>actes ordinaires de la vie</b> — se lever, s'habiller, se laver,
        manger — en raison de leur handicap. On parle alors d'<b>impotence</b>. Ces
        personnes <b>dépendent de l'aide de tiers</b> et habitent souvent dans des
        établissements spécialisés.</p>
        <ul>
          <li>L'impotence peut être <b>grave, moyenne ou légère</b> ;</li>
          <li>le bénéficiaire doit être <b>domicilié en Suisse</b> ;</li>
          <li>le droit est soumis à un <b>délai de carence de six mois</b> : l'impotence
          doit avoir duré au moins six mois <b>sans interruption</b>.</li>
        </ul>
        <div class="keybox"><h4>Montants 2027 — et une incohérence du support</h4>
          <p>Le texte de la leçon annonce une fourchette de <b>252 à 1 008 fr.</b> par
          mois, mais l'exemple de Mme Faure — hémiplégique, degré grave, en EMS — parle
          de <b>1 024 fr.</b> Les deux ne peuvent pas être justes en même temps.</p>
          <p>L'explication : l'allocation de l'AVS se calcule en pourcentage de la <b>rente
          de vieillesse minimale</b> — 20 % pour une impotence légère, 50 % pour une
          moyenne, 80 % pour une grave.</p>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th>Degré</th><th>% de la rente minimale</th><th>2026 (min. 1 260 fr.)</th><th><b>2027 (min. 1 280 fr.)</b></th></tr>
            <tr><td>Léger</td><td>20 %</td><td>252 fr.</td><td><b>256 fr.</b></td></tr>
            <tr><td>Moyen</td><td>50 %</td><td>630 fr.</td><td><b>640 fr.</b></td></tr>
            <tr><td>Grave</td><td>80 %</td><td>1 008 fr.</td><td><b>1 024 fr.</b></td></tr>
          </table></div>
          <p>La fourchette « 252 à 1 008 » est donc celle de <b>2026</b> : le support n'a
          pas été mis à jour sur cette phrase, alors que l'exemple l'a été. <b>Pour 2027,
          retenir 256 à 1 024 fr.</b></p>
        </div>`
    },
    {
      h: "Contribution aux frais des moyens auxiliaires",
      html: `
        <p>Les retraités vivant en Suisse ont droit à une contribution aux frais des
        <b>moyens auxiliaires</b> nécessaires pour développer leur <b>autonomie
        personnelle</b>. Ces moyens sont répertoriés dans une <b>liste</b> : on y trouve
        par exemple le coût de la <b>location</b> d'un fauteuil roulant non automobile, des
        appareils acoustiques, des chaussures orthopédiques, des lunettes-loupes, des
        perruques.</p>`
    },
    {
      h: "La rente de survivants AVS : le principe",
      html: `
        <p>La rente de survivants a pour but d'empêcher que le décès d'un conjoint ne mette
        <b>financièrement en difficulté</b> l'autre conjoint et ses enfants.</p>
        <p>Le <b>partenariat enregistré</b> est assimilé au mariage : le partenaire
        survivant prend la position d'un <b>veuf</b> — et donc, jusqu'à la révision en
        cours, le régime le moins favorable.</p>
        <p>Trois types de prestations : la <b>rente de veuve</b>, la <b>rente de veuf</b> et
        la <b>rente d'orphelin</b>.</p>`
    },
    {
      h: "La rente de veuve",
      html: `
        <p>Si le mari décède, son épouse reçoit une rente de veuve égale à <b>80 % de la
        rente du défunt</b>, si <b>l'une des deux</b> conditions suivantes est remplie :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Condition</th><th>Détail</th></tr>
          <tr>
            <td><b>Avec enfant</b> — durée illimitée</td>
            <td>Elle a <b>un ou plusieurs enfants au moment du veuvage</b>. Peu importe
            qu'il s'agisse d'enfants communs, de la veuve, du défunt ou d'enfants adoptés,
            et peu importe qu'ils soient <b>adultes et déjà indépendants</b>.</td>
          </tr>
          <tr>
            <td><b>Sans enfant</b> — durée illimitée</td>
            <td>Elle a <b>45 ans révolus</b> <u>et</u> est mariée depuis <b>au moins cinq
            ans</b> au moment du décès.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Deux cas opposés</h4>
          <ul>
            <li><b>M. Ramon</b> décède d'un accident. Il laisse une femme et deux enfants
            de 7 et 13 ans. Mme Ramon a droit à une rente de veuve <b>qui ne s'éteindra
            qu'à sa mort ou à son remariage</b>.</li>
            <li><b>M. Sodal</b> meurt subitement. Le mariage a duré 10 ans, mais Mme Sodal
            a <b>44 ans</b>. Les deux conditions sans enfant sont cumulatives : la durée du
            mariage est remplie, l'âge ne l'est pas. <b>Elle n'a pas droit à la rente de
            veuve.</b></li>
          </ul>
        </div>
        <p><b>L'épouse divorcée</b> a également droit à une rente de veuve, pour autant
        qu'elle remplisse les conditions sur la durée du mariage, l'âge au moment du décès
        et / ou la présence d'enfants.</p>
        <p><b>Extinction :</b> la rente de veuve s'éteint au <b>décès</b> de l'ayant droit
        ou à son <b>remariage</b>.</p>`
    },
    {
      h: "Coexistence d'une rente de survivant et d'une rente de vieillesse ou d'invalidité",
      html: `
        <p>S'il existe en même temps un droit à une rente de vieillesse <b>et</b> à une
        rente de veuve ou de veuf, <b>seule la rente la plus élevée est versée</b>. La même
        règle s'applique entre une rente d'invalidité et une rente de survivant : on ne
        cumule jamais deux rentes du premier pilier.</p>
        <p>Mais il y a un correctif en faveur des petites rentes : <b>la propre rente de
        vieillesse ou d'invalidité est augmentée de 20 %</b>, pour autant que la rente
        maximale ne soit pas atteinte. C'est l'objet de la deuxième colonne de l'échelle 44,
        intitulée « rente de vieillesse et d'invalidité pour veuves / veufs ».</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Revenu annuel moyen déterminant</th><th>Rente ordinaire</th><th>Rente majorée de 20 %</th></tr>
          <tr><td>jusqu'à 15 360</td><td>1 280</td><td><b>1 536</b></td></tr>
          <tr><td>jusqu'à 30 720</td><td>1 613</td><td><b>1 935</b></td></tr>
          <tr><td>jusqu'à 61 440</td><td>2 150</td><td><b>2 560</b> <i>(plafonné au maximum)</i></td></tr>
        </table></div>
        <p>La majoration de 20 % cesse donc de produire son effet dès que le plafond de
        2 560 fr. est atteint.</p>`
    },
    {
      h: "La rente de veuf et la révision en cours",
      html: `
        <p><b>Le régime ancien :</b> les veufs avaient droit à une rente de <b>80 %</b> de
        la rente du défunt, mais <b>uniquement s'ils avaient un enfant à charge de moins de
        18 ans</b>, et la rente était <b>limitée dans le temps</b> jusqu'au
        18<sup>e</sup> anniversaire du plus jeune enfant.</p>
        <p>Selon un jugement de la <b>Cour européenne des droits de l'homme</b>, cette
        différence de traitement par rapport aux veuves est <b>inadmissible</b>. Le
        législateur suisse doit éliminer cette inégalité.</p>
        <p>En attendant la révision de la loi, la <b>réglementation transitoire de
        l'OFAS</b>, en vigueur depuis le <b>11 octobre 2022</b>, s'applique aux veufs avec
        enfants :</p>
        <ul>
          <li>un homme veuf a droit à une rente de veuf — <b>tout comme une femme veuve</b>
          — si, au moment du veuvage, il a <b>un ou plusieurs enfants</b>,
          <b>indépendamment de l'âge de l'enfant</b> ;</li>
          <li>le droit ne s'éteint plus aux 18 ans du plus jeune enfant mais, comme pour la
          rente de veuve, <b>au remariage, au décès, ou au remplacement par une rente plus
          élevée</b>.</li>
        </ul>
        <div class="keybox"><h4>Où en est la révision</h4>
          <p>Le Conseil fédéral veut éliminer l'inégalité et adapter le système à
          l'évolution de la société. Le <b>23 octobre 2024</b>, il a pris connaissance des
          résultats de la consultation et adopté le message à l'attention du Parlement. Le
          <b>Conseil national a approuvé le projet à l'automne 2025</b>. Le Conseil des
          États doit encore achever l'examen, les divergences doivent être éliminées, et un
          référendum reste possible : la nouvelle réglementation <b>n'entrera en vigueur
          qu'en 2027 ou 2028 au plus tôt</b>.</p>
        </div>`
    },
    {
      h: "La rente d'orphelin",
      html: `
        <p>Les enfants dont le père ou la mère est décédé(e) reçoivent une rente d'orphelin
        qui se monte à <b>40 % de la rente de vieillesse</b>. Les <b>enfants adoptés et
        recueillis</b> sont ayants droit au même titre que les <b>enfants naturels</b>.</p>
        <p>La rente est d'une <b>durée limitée</b> :</p>
        <ul>
          <li>jusqu'au <b>18<sup>e</sup> anniversaire</b> de l'enfant ;</li>
          <li>et jusqu'à la <b>fin de la formation</b> si l'enfant ne l'avait pas encore
          terminée au moment du décès, <b>mais pas au-delà de son 25<sup>e</sup>
          anniversaire</b>.</li>
        </ul>
        <p>Lorsque <b>les deux parents décèdent</b>, les enfants reçoivent en principe
        <b>deux rentes</b>, dont la somme ne peut excéder <b>60 % de la rente de vieillesse
        maximale</b> — la même limite que pour la rente pour enfant de deux parents
        retraités.</p>
        <div class="keybox"><h4>Exemple</h4>
          <p>La petite <b>Sarah</b>, 6 ans, vient de perdre son père. Elle recevra une rente
          équivalant à <b>40 % de la rente de vieillesse de son père</b>.</p>
        </div>`
    },
    {
      h: "L'AI : « la réadaptation prime la rente »",
      html: `
        <p>C'est le principe directeur de l'assurance-invalidité, et la clé de toute
        question sur l'AI. Cette assurance a pour but de <b>rétablir la capacité de gain</b>
        des personnes handicapées. L'idée de base : toute personne en âge de travailler
        doit, dans toute la mesure du possible, <b>pourvoir à son entretien</b>.</p>
        <p>Les <b>mesures de réhabilitation</b> sont donc au cœur de l'action de l'AI. Un
        invalide ne peut faire valoir son droit à la rente d'invalidité ou, selon les cas, à
        l'allocation pour impotent, <b>que lorsque ces mesures n'ont pas atteint leur
        but</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th colspan="2">Mesures de réinsertion professionnelles et moyens auxiliaires</th></tr>
          <tr><td colspan="2">
            <ul>
              <li><b>Mesures d'ordre professionnel, scolaire et médical</b> (le médical jusqu'à l'âge de 20 ans seulement) pour permettre à l'assuré de retrouver sa capacité de gain</li>
              <li><b>Moyens et appareils auxiliaires</b> servant à développer l'autonomie personnelle du handicapé dans sa vie professionnelle et privée</li>
              <li><b>Indemnités journalières</b> pendant la durée de la période de réadaptation</li>
            </ul>
          </td></tr>
          <tr><th>Le but est atteint</th><th>Le but n'est pas ou n'est que partiellement atteint</th></tr>
          <tr>
            <td><b>Pas de rente</b><br>La personne handicapée peut pourvoir à son entretien.</td>
            <td><b>Rente AI</b> et éventuellement <b>rente pour enfant</b> :
              <ul>
                <li><b>Rente complète</b> en cas d'invalidité permanente (la personne n'est plus en mesure de gagner sa vie)</li>
                <li><b>Rente partielle</b> en cas d'invalidité partielle (elle est encore en partie capable de gagner sa vie)</li>
                <li><b>Rente pour enfant</b> jusqu'à 18 ans révolus, et jusqu'à 25 ans révolus s'il est en formation</li>
              </ul>
            </td>
          </tr>
          <tr><td colspan="2"><b>Droit éventuel à l'allocation pour impotent</b> — le montant varie : il est par exemple <b>plus élevé si la personne vit à la maison</b> et non dans un foyer.</td></tr>
        </table></div>`
    },
    {
      h: "Les mesures de réadaptation de l'AI",
      html: `
        <p><b>Personnes adultes.</b> Lorsqu'un adulte ne peut plus exercer son métier par
        suite de maladie ou d'accident, l'assurance évalue d'abord sa <b>capacité de gain
        résiduelle</b>.</p>
        <ul>
          <li>Les <b>offices AI</b> sont à la fois des <b>centres de conseils</b> et des
          <b>services de placement</b>. Le <b>reclassement professionnel</b> — apprentissage
          d'un nouveau métier — fait partie de ces mesures.</li>
          <li>Entre l'évaluation des aptitudes résiduelles et le recyclage proprement dit,
          l'invalide reçoit des <b>indemnités journalières</b>.</li>
          <li>L'AI prend en charge les <b>moyens auxiliaires</b> : fauteuils roulants,
          sièges et plates-formes de monte-escaliers, équipement spécial pour ordinateurs.</li>
        </ul>
        <div class="keybox"><h4>Les deux exceptions médicales</h4>
          <ul>
            <li><b>Assurés jusqu'à 20 ans</b> : l'AI prend en charge des <b>mesures
            médicales</b>, pour autant qu'elles servent à la réadaptation professionnelle et
            soient appropriées à l'amélioration durable de la capacité de gain ou à la
            prévention d'une incapacité de gain.</li>
            <li><b>Infirmités congénitales</b> : l'AI prend en charge les mesures médicales
            nécessaires jusqu'à 20 ans, <b>même si cela n'a aucun effet direct sur la
            capacité de gain future</b>. Après 20 ans, l'<b>assurance obligatoire des
            soins</b> prend le relais.</li>
          </ul>
        </div>
        <p><b>La 6<sup>e</sup> révision de l'AI</b> met en œuvre le principe « la
        réadaptation prime la rente ». Ses premières mesures sont en vigueur depuis le
        <b>1<sup>er</sup> janvier 2012</b> :</p>
        <ul>
          <li>les <b>prestations transitoires</b> compensent les pertes de revenu lorsqu'une
          personne a repris une activité lucrative ou augmenté son degré d'emploi mais que
          sa capacité de travail baisse à nouveau <b>dans les trois ans</b> pour des
          raisons sanitaires ;</li>
          <li>l'<b>emploi à l'essai</b> incite les entreprises à engager des bénéficiaires
          de rente à titre d'essai. Il dure <b>6 mois</b>, l'entreprise <b>n'est pas liée
          par un contrat de travail</b>, et le bénéficiaire continue de recevoir des
          indemnités journalières ou sa rente <b>au lieu d'un salaire</b>.</li>
        </ul>`
    },
    {
      h: "La réforme « Développement continu de l'AI » (2022)",
      html: `
        <p>Entrée en vigueur le <b>1<sup>er</sup> janvier 2022</b>, elle poursuit les
        efforts des 5<sup>e</sup> et 6<sup>e</sup> révisions : renforcer l'intégration et
        <b>prévenir</b> l'invalidité.</p>
        <p><b>Pour les personnes atteintes dans leur santé psychique :</b></p>
        <ul>
          <li>la <b>détection précoce</b> peut avoir lieu <b>avant même que le congé de
          maladie soit pris</b> ;</li>
          <li>allongement et individualisation des mesures d'insertion socioprofessionnelle ;</li>
          <li>introduction d'un <b>service de location de personnel</b>, pour que les
          employeurs rencontrent des employés potentiels ;</li>
          <li>après l'arrêt de la rente, la période de droit aux indemnités journalières de
          l'assurance-chômage est prolongée à <b>180 jours</b> (contre 90 auparavant) ;</li>
          <li><b>coopération accrue avec les médecins et les employeurs</b>, les offices AI
          étant libérés de l'obligation de confidentialité.</li>
        </ul>
        <p><b>Pour les enfants et les adolescents</b>, l'AI paie notamment une partie de
        l'<b>écolage</b> des écoles spécialisées et le coût des <b>mesures
        thérapeutiques</b> nécessaires (p. ex. logopédie), les <b>moyens auxiliaires</b>
        pour les actes quotidiens, et les <b>mesures médicales</b> liées à une infirmité
        congénitale <b>jusqu'à 20 ans révolus</b>.</p>
        <p>La réforme ajoute un suivi plus étroit des enfants atteints d'infirmités
        congénitales complexes. La <b>liste des infirmités congénitales</b> est actualisée :
        d'autres maladies rares y sont incluses, tandis que les infirmités traitables avec
        peu d'efforts passent à l'<b>assurance obligatoire des soins</b>.</p>
        <p>Pour les <b>adolescents et jeunes atteints dans leur santé psychique</b>, les
        rentes ne devraient être accordées qu'après épuisement de toutes les mesures
        d'intégration :</p>
        <ul>
          <li>détection précoce et mesures d'insertion socioprofessionnelle dès l'âge de
          <b>13 ans</b> ;</li>
          <li>au lieu des indemnités journalières de l'AI, les <b>apprentis</b> reçoivent de
          l'employeur une <b>allocation équivalente au salaire d'un apprenti</b> ;</li>
          <li>les mesures d'intégration médicale de l'AI sont accordées pendant l'intégration
          professionnelle, au maximum <b>jusqu'à 25 ans</b>.</li>
        </ul>`
    },
    {
      h: "Les quatre conditions du droit à une rente AI",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>1. Incapacité de gain</th><td>Les autorités de l'AI n'accordent des rentes que lorsque l'assuré <b>n'est plus en mesure de pourvoir à son entretien</b> : il ne peut plus gagner sa vie, ou qu'en partie seulement.</td></tr>
          <tr><th>2. Avoir 18 ans révolus</th><td>Les rentes AI ne sont versées qu'<b>après l'âge de 18 ans révolus</b>.</td></tr>
          <tr><th>3. Délai d'attente d'une année</th><td>Dans presque tous les cas, l'AI prescrit un <b>délai d'attente d'une année</b> pendant laquelle l'incapacité de travail doit avoir été constante d'<b>au moins 40 %</b>, sans interruption notable.</td></tr>
          <tr><th>4. Cotisations pendant 3 années</th><td>A droit à une rente ordinaire l'assuré qui compte <b>trois années au moins</b> de cotisations.</td></tr>
        </table></div>
        <div class="keybox"><h4>Incapacité de travail ≠ incapacité de gain</h4>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th></th><th>Incapacité de <b>travail</b></th><th>Incapacité de <b>gain</b></th></tr>
            <tr><td><b>Définition</b></td><td>La personne est empêchée de poursuivre son activité lucrative ou d'accomplir ses tâches habituelles en raison d'une atteinte à sa santé</td><td>La personne n'est <b>plus en mesure de travailler du tout</b> : elle ne peut même plus envisager d'exercer une <b>autre</b> activité, même après d'éventuelles mesures de réhabilitation</td></tr>
            <tr><td><b>Qui décide</b></td><td>Le <b>médecin</b>, pendant le délai d'attente d'une année</td><td>Les <b>autorités AI</b>, après l'expiration du délai d'attente d'une année</td></tr>
            <tr><td><b>Mesure</b></td><td>L'atteinte à la santé</td><td>La <b>diminution de la capacité de gain</b></td></tr>
          </table></div>
          <p><b>Exemple : Mme Coray</b>, calligraphe, souffre d'une allergie aux substances
          contenues dans ses couleurs. Son médecin lui signe un certificat d'arrêt de
          travail — <b>cela ne veut pas dire qu'elle est incapable de gagner sa vie</b> :
          elle peut occuper un autre poste sans contact direct avec la peinture. La
          situation serait différente si ses poumons étaient endommagés au point de ne lui
          permettre de travailler que quelques heures par jour : une <b>incapacité de gain
          partielle</b> lui serait alors reconnue.</p>
        </div>
        <p><b>Extinction de la rente AI</b> — trois cas, et trois seulement : au <b>décès</b>
        du bénéficiaire, à l'<b>ouverture du droit à la rente de vieillesse</b> (âge de
        référence), et à la <b>disparition de l'invalidité</b> (cas rares).</p>`
    },
    {
      h: "Degré d'invalidité et système de rentes linéaire",
      html: `
        <p>Le <b>degré d'invalidité</b> s'exprime en pourcentage et indique l'étendue de
        l'incapacité de gain. Il se mesure différemment selon la personne :</p>
        <ul>
          <li><b>Personnes actives</b> : à la <b>perte de gain causée par le handicap</b> —
          la différence en pourcentage entre le revenu avant et après l'invalidité ;</li>
          <li><b>Personnes non actives</b> : à la <b>diminution de leur capacité à accomplir
          les tâches habituelles</b>.</li>
        </ul>
        <p>Depuis le <b>1<sup>er</sup> janvier 2022</b>, un <b>système de rentes
        linéaire</b> est en vigueur, jugé plus juste et destiné à augmenter l'incitation à
        travailler :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Degré d'invalidité</th><th>Rente</th></tr>
          <tr><td>0 % – 39 %</td><td><b>0 %</b> — pas de rente</td></tr>
          <tr><td>40 %</td><td>25 %</td></tr>
          <tr><td>41 %</td><td>27,5 %</td></tr>
          <tr><td>42 %</td><td>30 %</td></tr>
          <tr><td>…</td><td><i>+ 2,5 points par point de degré</i></td></tr>
          <tr><td>49 %</td><td>47,5 %</td></tr>
          <tr><td>50 % – 69 %</td><td><b>rente = degré d'invalidité</b></td></tr>
          <tr><td>dès 70 %</td><td><b>100 %</b> — rente entière</td></tr>
        </table></div>
        <div class="keybox"><h4>Les deux exemples, et comment les retrouver</h4>
          <ul>
            <li><b>M. Adan</b>, menuisier, problèmes de dos, degré d'invalidité
            <b>58 %</b>. On est dans la tranche 50–69 % : la rente vaut le degré, soit
            <b>58 %</b>.</li>
            <li><b>Mme Rosier</b>, femme au foyer, hémorragie cérébrale, degré <b>45 %</b>
            (elle a perdu 45 % de sa capacité à exécuter ses travaux habituels). On est dans
            la tranche 40–49 % : 25 % + (5 × 2,5) = <b>37,5 %</b>.</li>
          </ul>
        </div>
        <p>Une rente AI en cours n'est adaptée que si la modification du degré d'invalidité
        a <b>un effet sur la rente</b> : le changement a un effet si le degré varie d'<b>au
        moins 5 %</b> ou augmente à 100 % (<b>art. 17 al. 2 LPGA</b>).</p>`
    },
    {
      h: "Dispositions transitoires du système linéaire",
      html: `
        <p>Le système linéaire s'applique à tous les droits à rente <b>nouvellement acquis
        à partir du 1<sup>er</sup> janvier 2022</b>. Pour les rentes qui existaient déjà, le
        législateur a prévu des règles transitoires, fondées sur l'<b>âge de l'assuré au
        moment de l'entrée en vigueur</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Âge au 1<sup>er</sup> janvier 2022</th><th>Règle</th></tr>
          <tr>
            <td><b>55 ans et plus</b><br>(nés en 1966 et avant)</td>
            <td><b>Pas de passage</b> au nouveau système : le droit précédent reste applicable.</td>
          </tr>
          <tr>
            <td><b>De 30 à 54 ans</b><br>(cohortes 1967 à 1991)</td>
            <td>Le droit précédent reste applicable <b>tant que le degré d'invalidité ne change pas avec un effet sur la rente</b>. En cas de modification, la rente est convertie au nouveau droit — <b>avec deux garde-fous</b> (voir ci-dessous).</td>
          </tr>
          <tr>
            <td><b>Moins de 30 ans</b><br>(nés en 1992 et après)</td>
            <td>Le nouveau système s'applique <b>après 10 ans au plus tard</b>. Si la nouvelle rente devait être <b>inférieure</b> à la précédente, le montant en francs de la rente précédente continue d'être versé jusqu'à ce que le degré change avec un effet sur la rente.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Les deux garde-fous : jamais d'effet pervers</h4>
          <ul>
            <li><b>Une augmentation du degré ne doit pas diminuer la rente.</b> Un degré de
            60 % donnait jusqu'ici une rente de 75 % ; sous la nouvelle loi, une augmentation
            à 65 % donnerait 65 %, soit <b>moins</b>. Le droit reste donc à <b>75 %</b>.</li>
            <li><b>Une diminution du degré ne doit pas augmenter la rente.</b> Un degré de
            59 % donnait une rente de 50 % ; sous la nouvelle loi, une diminution à 54 %
            donnerait 54 %, soit <b>plus</b>. Le droit reste donc à <b>50 %</b>.</li>
          </ul>
          <p>La logique est la même dans les deux cas : la transition ne doit jamais produire
          un résultat contraire au sens du changement.</p>
        </div>`
    },
    {
      h: "Le montant de la rente AI, la rente pour enfant et l'allocation pour impotent",
      html: `
        <p>Le degré d'invalidité indique <b>quel pourcentage de la rente complète</b> reçoit
        la personne handicapée — il ne dit rien de son <b>montant</b>. Celui-ci se calcule
        exactement comme la rente de vieillesse, en trois étapes :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>1. Fixation du revenu annuel moyen déterminant</th><td>Tous les revenus inscrits sur les comptes individuels pour lesquels des cotisations ont été payées, multipliés par le <b>facteur de revalorisation</b>, plus les éventuelles <b>bonifications</b> pour tâches éducatives ou d'assistance. La rente entière se lit ensuite dans l'<b>échelle 44</b>.</td></tr>
          <tr><th>2. Prise en compte des lacunes de cotisations</th><td>En cas de lacunes, la rente entière est réduite d'un pourcentage : l'assuré ne reçoit plus qu'une <b>rente partielle</b>.</td></tr>
          <tr><th>3. Prise en compte du degré d'invalidité</th><td>L'AI ne verse qu'<b>une</b> prestation. Selon le degré, l'assuré reçoit la rente entière ou un <b>pourcentage</b> de celle-ci.</td></tr>
        </table></div>
        <p><b>Rente pour enfant.</b> Les bénéficiaires d'une rente AI qui ont des enfants ont
        droit à une rente d'enfant de <b>40 % de leur rente AI</b>, pour <b>chacun des
        enfants</b> qui recevrait une rente d'orphelin s'ils venaient à manquer. Elle est
        versée jusqu'au <b>18<sup>e</sup> anniversaire</b>, et au-delà si la formation n'est
        pas terminée, <b>au maximum jusqu'à 25 ans révolus</b>.</p>
        <p><b>Allocation pour impotent de l'AI.</b> Même définition que dans l'AVS — une
        somme versée aux personnes handicapées qui dépendent de tiers pour les actes
        quotidiens de la vie. L'AI verse entre <b>128 et 2 048 fr. par mois</b>.</p>
        <div class="keybox"><h4>Pourquoi l'AI paie deux fois plus que l'AVS</h4>
          <p>L'allocation de l'<b>AI</b> se calcule sur la rente <b>maximale</b>
          (2 560 fr. en 2027) : 80 % pour une impotence grave à domicile = <b>2 048 fr.</b>
          Celle de l'<b>AVS</b> se calcule sur la rente <b>minimale</b> (1 280 fr.) :
          80 % = <b>1 024 fr.</b> Le même degré d'impotence vaut donc le double à l'AI qu'à
          l'AVS. En établissement, les montants de l'AI sont réduits au quart, d'où le
          plancher de 128 fr.</p>
        </div>`
    },
    {
      h: "Récapitulation — ce que la synthèse ajoute sur l'AI",
      html: `
        <p>La récapitulation de la leçon reprend l'essentiel, mais elle glisse <b>deux
        précisions</b> qui n'apparaissent pas dans le corps du cours.</p>
        <div class="keybox"><h4>1. Le supplément de carrière</h4>
          <p>Le revenu annuel déterminant de la <b>rente AI</b> n'est pas calculé tout à
          fait comme celui de la rente de vieillesse. À la somme des revenus des comptes
          individuels, multipliée par le facteur de revalorisation, s'ajoutent :</p>
          <ul>
            <li>les <b>bonifications pour tâches éducatives</b> ou <b>pour tâches
            d'assistance</b> — comme dans l'AVS ;</li>
            <li><b>et le supplément de carrière</b> — qui, lui, <b>n'existe pas dans
            l'AVS</b>.</li>
          </ul>
          <p>La logique : une personne devenue invalide jeune n'a pas pu réaliser la
          carrière, et donc la progression de salaire, qu'elle aurait connue. Sans
          correctif, son revenu déterminant serait figé sur ses salaires de début de
          carrière et sa rente en souffrirait toute sa vie.</p>
        </div>
        <div class="keybox"><h4>2. Ce qui remplace la rente AI à l'âge de référence</h4>
          <p>La rente AI s'éteint à l'ouverture du droit à la retraite — et la
          récapitulation précise ce que le corps du cours laissait implicite : <b>elle est
          remplacée par la rente de vieillesse</b>. Le bénéficiaire ne perd donc rien, il
          change de régime. Les trois causes d'extinction restent : le <b>décès</b>, la
          <b>disparition de l'invalidité</b>, et l'<b>âge de référence</b>.</p>
        </div>
        <p>Pour le reste, la synthèse confirme les montants et les règles déjà vus : rente
        de veuve et de veuf à <b>80 %</b>, rente d'orphelin à <b>40 %</b> avec le plafond
        de <b>60 % de la rente maximale</b> pour deux rentes, rente pour enfant de l'AI à
        <b>40 % de la rente AI</b>, droit à la rente AI pour les assurés de <b>plus de
        18 ans</b>, et rattrapage des cotisations dues sur une période maximale de
        <b>5 ans</b>.</p>`
    },
    /* ----- Leçon « Financement de l'AVS et de l'AI » ----- */
    {
      h: "Le financement par répartition",
      html: `
        <p>L'AVS et l'AI sont financées par le <b>système de la répartition</b> : les
        cotisants d'aujourd'hui financent les rentes de vieillesse, de survivants et
        d'invalidité de ceux qui les reçoivent. Rien n'est capitalisé pour soi-même — c'est
        l'opposé exact du 2<sup>e</sup> pilier.</p>
        <p>Trois sources alimentent le système :</p>
        <ul>
          <li>les <b>assurés</b> versent des cotisations ;</li>
          <li>leurs <b>employeurs</b> aussi ;</li>
          <li>les <b>pouvoirs publics</b> versent des contributions.</li>
        </ul>
        <p>Au niveau fédéral, ces contributions proviennent des recettes de l'imposition
        sur le <b>tabac</b>, sur les <b>eaux distillées</b>, sur les <b>maisons de jeux</b>,
        et de <b>1,6 % de la TVA</b>. La Confédération verse à l'AVS/AI une <b>part</b> des
        recettes de la TVA, mais la <b>totalité</b> de celles qui proviennent du tabac, des
        eaux distillées et des maisons de jeux.</p>
        <div class="keybox"><h4>Les fonds de compensation</h4>
          <p>L'AVS et l'AI gèrent des fonds de compensation <b>distincts</b>, administrés
          conjointement par <b>compenswiss</b>. Ils servent à compenser les <b>fluctuations
          des recettes à court terme</b> — pas à financer le système.</p>
          <ul>
            <li>Le fonds de l'<b>AVS</b> ne doit pas être inférieur au niveau d'<b>une
            dépense annuelle</b> ;</li>
            <li>les fonds de l'<b>AI</b> et de la <b>LAPG</b> ne doivent pas être inférieurs
            à <b>50 % d'une dépense annuelle</b>.</li>
          </ul>
        </div>`
    },
    {
      h: "Les problèmes de financement de l'AVS et de l'AI",
      html: `
        <p><b>L'AVS est solide à court terme.</b> Selon les experts, ses recettes annuelles
        suffiront à payer les rentes jusqu'en <b>2030</b> — et la réforme AVS 21 n'a pas
        déplacé cet horizon. L'avenir est moins rose à long terme : l'allongement de
        l'espérance de vie et la baisse des naissances creusent un déséquilibre toujours
        plus marquant. Il n'y aura plus assez de cotisants pour financer les prestations des
        ayants droit.</p>
        <p>Les propositions avancées ont toutes leurs perdants :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Proposition</th><th>Ce qu'elle signifie</th></tr>
          <tr><td>Augmenter la contribution de l'État</td><td>Plus d'impôts</td></tr>
          <tr><td>Augmenter les cotisations</td><td>Réduction du revenu et charges accrues pour les employeurs</td></tr>
          <tr><td>Diminuer les rentes</td><td>Économie sur le dos des personnes âgées</td></tr>
          <tr><td>Augmenter l'âge de la retraite</td><td>Réduction de la durée du versement des rentes</td></tr>
          <tr><td>Les riches renoncent à l'AVS</td><td>Rupture avec le principe d'universalité</td></tr>
          <tr><td>Ouvrir les frontières aux travailleurs étrangers</td><td>Étendre le noyau d'actifs supportant les rentes</td></tr>
        </table></div>
        <p>Ce qui est encore plus problématique que de choisir, c'est d'évaluer les
        <b>effets secondaires</b> de chaque solution sur le bien-être de la population et
        sur le développement économique de la Suisse. On comprend pourquoi les différents
        groupes d'intéressés ont tant de peine à trouver un compromis.</p>
        <div class="keybox"><h4>La phrase à retenir</h4>
          <p>« À long terme, il n'existe en fait que <b>trois options</b> pour résoudre le
          problème : <b>travailler plus longtemps, cotiser davantage, ou réduire les
          rentes</b>. » Toutes les propositions ci-dessus se ramènent à l'une des trois.
          Aussi impopulaires qu'elles soient, la politique ne pourra pas éviter de les
          affronter.</p>
        </div>
        <p><b>L'AI, elle, est déjà dans les chiffres rouges.</b> Depuis <b>2017</b>, le
        nombre de nouvelles rentes est en hausse ; relativement stable mais à un niveau
        élevé de 2020 à 2022, il a de nouveau augmenté significativement <b>depuis
        2023</b>. L'AI est déficitaire depuis plusieurs années et doit <b>puiser dans son
        fonds de compensation</b> pour continuer à fournir ses prestations. La Confédération
        table en outre sur des <b>taux de sortie plus faibles que prévu</b>.</p>
        <p>Les hausses viennent notamment des rentes de personnes travaillant <b>à temps
        partiel</b> et de personnes souffrant d'une <b>addiction</b> ou d'une <b>maladie
        psychique</b>, en particulier chez les jeunes. Les causes sont complexes et âprement
        discutées : une partie de la classe politique y voit des abus et parle de
        « pseudo-invalides », d'autres incriminent un climat de travail délétère qui rend
        les gens malades, d'autres encore accusent les entreprises de se débarrasser de
        leurs travailleurs en les mettant à l'invalidité.</p>
        <p>Conséquence : l'AI ne pourrait pas se désendetter à moyen terme par ses propres
        moyens. Ses <b>dettes envers l'AVS s'élèvent à environ dix milliards de
        francs</b>.</p>`
    },
    {
      h: "Les prestations complémentaires (PC)",
      html: `
        <p>Les rentes AVS et AI suffisent à peine aux besoins vitaux. Dans le système des
        trois piliers, la plupart des bénéficiaires perçoivent certes d'autres prestations
        du 2<sup>e</sup> ou du 3<sup>e</sup> pilier — et pourtant le revenu de nombreux
        citoyens ne suffit pas à couvrir leur <b>base d'existence</b>. Pour ces personnes
        dans la précarité, l'État a prévu les <b>prestations complémentaires</b>, cette
        manne supplémentaire qui leur permet de couvrir leurs besoins vitaux.</p>
        <p><b>Ayants droit.</b> Seules les personnes <b>vivant en Suisse</b>. Un <b>délai de
        carence</b> — un séjour minimal en Suisse — est appliqué aux ressortissants
        étrangers. Il faut en principe être <b>bénéficiaire d'une rente AVS</b> (vieillesse,
        veuve, veuf, orphelin) <b>ou d'une rente AI</b>.</p>
        <div class="keybox"><h4>Les PC ne s'obtiennent pas automatiquement</h4>
          <p>Une <b>demande écrite</b> doit être déposée auprès de l'office compétent, qui
          tient à la disposition du requérant les <b>formulaires officiels</b>. Même logique
          que pour la rente de vieillesse : l'administration ne verse rien d'elle-même.</p>
        </div>
        <p><b>Deux sortes de prestations</b> — et elles ne se demandent pas de la même
        façon :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Prestations périodiques</th><th>Indemnités pour frais</th></tr>
          <tr><td><b>Objet</b></td><td>Combler l'<b>écart entre le revenu trop faible et les dépenses</b> de l'assuré</td><td>Payer des <b>dépenses découlant d'une maladie ou d'une invalidité</b> — le dentiste, par exemple</td></tr>
          <tr><td><b>Calcul</b></td><td>Calculées pour une <b>année</b>, servies <b>mensuellement</b></td><td>Au cas par cas</td></tr>
          <tr><td><b>Demande</b></td><td>Une seule</td><td><b>Une demande séparée pour chaque dépense</b></td></tr>
        </table></div>
        <p>N'y ont droit que les personnes <b>dans le besoin</b>. La loi fixe les
        <b>dépenses maximales autorisées</b> et les autorités compétentes en tiennent compte
        dans l'établissement du <b>budget</b> de l'ayant droit. Lorsque les ressources de
        l'assuré, ajoutées à sa fortune personnelle, ne suffisent plus à couvrir ses
        dépenses d'entretien, les PC <b>comblent la différence</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Dépenses reconnues d'une personne</th><th>Revenus déterminants d'une personne</th></tr>
          <tr>
            <td><ul><li>Besoins vitaux</li><li>Logement</li><li>Assurance-maladie</li><li>(éventuellement d'autres dépenses)</li></ul></td>
            <td><ul><li>Rentes</li><li>Fortune</li><li>etc.</li></ul></td>
          </tr>
          <tr><th colspan="2">L'écart entre les deux colonnes = les prestations complémentaires</th></tr>
        </table></div>
        <div class="keybox"><h4>Le piège du financement</h4>
          <p>Les PC <b>ne sont pas financées par les cotisations des assurés</b> mais
          uniquement par les <b>pouvoirs publics</b> : Confédération, cantons et, au besoin,
          communes. C'est ce qui les distingue radicalement de l'AVS et de l'AI, alors
          qu'elles appartiennent au même premier pilier.</p>
        </div>`
    }
  ]);

  /* ═══════════════════════════════════════════════════════════
     c3 — Autres assurances sociales : l'assurance chômage
     ═══════════════════════════════════════════════════════════ */
  put('c3', [
    {
      h: "L'assurance chômage : qui est assuré",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Assurés</th><th>Pas assurés</th></tr>
          <tr>
            <td>Les <b>travailleurs dépendants</b> (salariés) :
              <ul>
                <li>domiciliés en Suisse ;</li>
                <li>dès la <b>fin de l'école obligatoire</b> jusqu'au <b>premier versement
                de la rente AVS anticipée</b> ou, au plus tard, jusqu'à l'<b>âge ordinaire
                de la retraite</b>.</li>
              </ul>
            </td>
            <td>
              <ul>
                <li>Les <b>indépendants</b> et les entreprises</li>
                <li>Les personnes <b>sans activité lucrative</b></li>
              </ul>
              <p><b>On ne peut pas s'assurer facultativement à l'assurance chômage !</b></p>
            </td>
          </tr>
        </table></div>
        <p>C'est une différence majeure avec la LAA, où l'indépendant peut adhérer à titre
        facultatif. Ici, pas d'issue : qui travaille à son compte n'a <b>aucune</b>
        couverture chômage, ni obligatoire ni volontaire. C'est l'une des grandes lacunes
        de l'indépendant, avec l'absence de 2<sup>e</sup> pilier obligatoire.</p>`
    },
    {
      h: "Cotisations de l'assurance chômage",
      html: `
        <p>Travailleurs et employeurs sont soumis à l'obligation de cotiser, chacun pour
        <b>la moitié</b>. Mais <b>l'employeur est le seul débiteur envers l'assurance</b> :
        c'est lui qui prélève les cotisations sur le salaire de ses employés et les
        transmet, avec sa propre part, à la <b>caisse de compensation AVS</b> compétente —
        les caisses AVS étant responsables de l'encaissement des cotisations AVS/AI/APG.</p>
        <p>Les cotisations sont prélevées en pourcentage du <b>salaire assuré</b>. Point
        clé : le <b>gain maximal assuré est le même que celui de l'assurance-accidents
        obligatoire (LAA)</b>. Les parties du salaire qui le dépassent ne sont pas soumises
        à cotisations.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année 2024 <i>(chiffres imprimés dans le support)</i></th><th></th></tr>
          <tr><td>Salaire annuel maximal assuré — égal à celui de l'assurance-accidents</td><td><b>148 200 fr.</b></td></tr>
          <tr><td>Gain maximal assuré par mois</td><td><b>12 350 fr.</b></td></tr>
          <tr><td>Taux de cotisation</td><td><b>2,2 %</b> — 1,1 % travailleur, 1,1 % employeur</td></tr>
        </table></div>
        <div class="keybox"><h4>Le tableau porte 2024, mais les chiffres valent pour 2027</h4>
          <p>Contrairement aux pages sur l'AVS, celle-ci affiche encore l'année
          <b>2024</b>. <b>Mais la leçon sur la LAA confirme que le salaire maximal assuré
          reste de 148 200 fr. en 2027.</b> Le plafond de l'AC <b>suivant</b> celui de la
          LAA, <b>les trois chiffres de ce tableau sont donc toujours valables</b> :
          148 200 fr. par an, 148 200 ÷ 12 = 12 350 fr. par mois, et un taux de
          <b>2,2 %</b> partagé par moitié.</p>
        </div>
        <p>Le Conseil fédéral peut soumettre à cotisations la <b>partie excédentaire</b> du
        salaire — celle qui dépasse le salaire maximal assuré — <b>en temps de crise</b>,
        pour aider les caisses à faire face aux pics de chômage.</p>
        <p><b>Début et fin de l'obligation de cotiser :</b></p>
        <ul>
          <li>elle <b>prend naissance</b> avec le début de l'activité lucrative, mais au
          plus tôt le 1<sup>er</sup> janvier de l'année qui suit le <b>17<sup>e</sup>
          anniversaire</b> — exactement comme pour l'AVS ;</li>
          <li>elle <b>prend fin</b> à la cessation des rapports de travail, au premier
          versement de la rente AVS anticipée, ou au plus tard à l'âge ordinaire de la
          retraite. Qui continue à travailler au-delà n'a <b>plus droit aux prestations</b>
          de l'assurance chômage, et se trouve de ce fait <b>libéré de l'obligation de
          cotiser</b>.</li>
        </ul>`
    },
    {
      h: "Protection d'assurance et les cinq prestations",
      html: `
        <p>L'assurance chômage garantit deux choses :</p>
        <ul>
          <li>un <b>revenu de substitution temporaire</b> aux travailleurs qui ne touchent
          plus de salaire, ou qu'une partie seulement, en raison d'une perte d'emploi, de
          l'insolvabilité de leur employeur, d'une réduction de leur horaire de travail ou
          d'une interruption causée par les intempéries ;</li>
          <li>la possibilité de recourir à des <b>mesures relatives au marché du travail</b>
          pour faciliter le retour à l'emploi.</li>
        </ul>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation</th><th>Prestation</th></tr>
          <tr><td rowspan="2"><b>Chômage</b></td><td>Indemnités de chômage</td></tr>
          <tr><td>Mesures relatives au marché du travail</td></tr>
          <tr><td><b>Insolvabilité de l'employeur</b></td><td>Indemnité d'insolvabilité</td></tr>
          <tr><td><b>Réduction de l'horaire de travail</b></td><td>Indemnité en cas de réduction de l'horaire de travail</td></tr>
          <tr><td><b>Interruption forcée due aux intempéries</b><br><i>dans certaines branches économiques seulement</i></td><td>Indemnité en cas d'intempéries</td></tr>
        </table></div>
        <p>Quatre situations, <b>cinq prestations</b> : c'est le chômage proprement dit qui
        en compte deux.</p>`
    },
    {
      h: "Les sept conditions du droit aux indemnités de chômage",
      html: `
        <p>Les indemnités journalières ne sont <b>pas automatiquement allouées</b> aux
        travailleurs qui s'inscrivent au chômage. Les autorités compétentes vérifient sept
        conditions.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>1. Chômage total ou partiel</th><td>Être inscrit à l'<b>office régional de placement</b> en qualité de demandeur d'emploi, et en outre : être à la recherche d'un emploi <b>à la suite d'un licenciement</b>, <u>ou</u> à la recherche d'un emploi à temps complet ou partiel pour <b>combler le vide laissé par une réduction de l'horaire</b>, <u>ou</u> avoir <b>vainement essayé de renouer</b> avec la vie professionnelle.</td></tr>
          <tr><th>2. Perte de l'emploi</th><td>Une perte de travail d'<b>au moins 2 jours</b>, avec répercussion sur le salaire.</td></tr>
          <tr><th>3. Domicile en Suisse</th><td>Seules les personnes <b>domiciliées en Suisse</b> ont droit aux indemnités.</td></tr>
          <tr><th>4. Âge</th><td>Le droit naît à la <b>fin de la scolarité obligatoire</b> et dure jusqu'à ce que l'assuré touche une rente AVS anticipée, au plus tard jusqu'à l'<b>âge ordinaire de la retraite</b>.</td></tr>
          <tr><th>5. Période de cotisations</th><td><b>Principe :</b> pendant les <b>deux ans</b> précédant le début du chômage, le travailleur doit avoir payé des cotisations pendant <b>douze mois au moins</b>.</td></tr>
          <tr><th>6. Être apte au placement</th><td>Être prêt à accepter n'importe quel emploi <b>jugé convenable</b> pour lui. Être apte au placement, c'est non seulement <b>pouvoir</b> mais aussi <b>vouloir</b> travailler.</td></tr>
          <tr><th>7. Collaborer avec l'ORP</th><td>Coopérer avec les conseillers de l'ORP, qui peuvent obliger l'assuré à participer à des séances d'information et à suivre des cours — reconversion, formation continue.</td></tr>
        </table></div>
        <div class="keybox"><h4>Le cas des frontaliers</h4>
          <p>Les frontaliers — qui travaillent en Suisse mais sont domiciliés à l'étranger —
          <b>doivent cotiser</b> à l'assurance chômage en Suisse, mais <b>les prestations
          leur sont versées par leur pays de domicile</b>. Ils cotisent ici et touchent
          ailleurs.</p>
        </div>`
    },
    {
      h: "Les deux exceptions à la période de cotisation",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Prolongation du délai-cadre</th><th>Suspension de la période de cotisation</th></tr>
          <tr>
            <td>12 mois de cotisations dans les <b>quatre années</b> précédant le chômage —
            au lieu de deux — pour les personnes qui ont des <b>enfants à charge de moins de
            10 ans</b>.</td>
            <td>Pas d'emploi pendant les douze derniers mois pour cause de :
              <ul>
                <li><b>formation</b> — à condition que l'assuré ait vécu en Suisse pendant
                au moins <b>10 ans</b> ;</li>
                <li><b>maladie, accident ou maternité</b> — toujours pour autant que
                l'assuré ait vécu en Suisse pendant cette période ;</li>
                <li><b>séjour dans un établissement</b> : prison, maison d'éducation, etc.</li>
              </ul>
              <p>Également : la reprise d'un emploi après une période sans activité
              lucrative en raison d'un <b>changement de situation</b>, notamment un
              <b>divorce ou une séparation</b>, ou la <b>perte de salaire du conjoint</b>
              (invalidité, chômage, faillite).</p>
            </td>
          </tr>
        </table></div>`
    },
    {
      h: "Aptitude au placement et suspension du droit",
      html: `
        <p>Sont <b>inaptes au placement</b> les malades et les accidentés qui ne peuvent pas
        travailler, ainsi que les personnes occupées à plein temps par leur formation.</p>
        <p>Sont considérées comme <b>réfractaires au travail</b>, et par conséquent inaptes
        au placement, les personnes qui refusent de participer activement à la recherche
        d'un emploi, ou qui refusent d'accepter un emploi jugé convenable pour elles parce
        qu'il ne correspond pas à leur profession et / ou parce qu'il est moins bien
        rémunéré.</p>
        <p>Le demandeur d'emploi doit se mettre <b>immédiatement et activement</b> à la
        recherche d'un travail convenable <b>dès qu'il sait qu'il va être mis au
        chômage</b> — et non le jour de son inscription. Il doit fournir aux conseillers en
        placement de l'ORP les <b>preuves</b> de ses recherches.</p>
        <div class="keybox"><h4>La suspension du droit (jours bloqués)</h4>
          <p>C'est une <b>peine</b>. Il appartient aux <b>autorités de l'office du
          travail</b> de la prononcer et d'en fixer la durée. L'assuré ne reçoit rien
          pendant un certain nombre de jours.</p>
          <p>Elle est prise à l'encontre des assurés qui : ne recherchent pas assez
          activement un nouvel emploi ; violent le <b>devoir de renseigner</b> (informations
          incomplètes ou erronées aux autorités) ; refusent un emploi jugé convenable ; sont
          au chômage <b>par leur propre faute</b> (résiliation sans motifs valables,
          licenciement pour faute) ; ne se conforment pas aux directives de l'ORP, par
          exemple en refusant de participer à un programme de formation.</p>
          <p>Durée : de <b>1 à 60 jours</b> selon le degré de la faute. En cas de
          <b>récidive</b>, les autorités peuvent même <b>priver définitivement</b> l'assuré
          de son droit aux prestations.</p>
        </div>`
    },
    {
      h: "Début, durée et fin des indemnités journalières",
      html: `
        <p>Les prestations sont allouées sous forme d'indemnités journalières. L'assurance
        en alloue <b>5 par semaine</b> — c'est la clé de tous les calculs de durée.</p>
        <p><b>Début :</b> dès que l'assuré s'est inscrit à l'Office du travail <b>et après
        la fin du délai d'attente</b>. Les indemnités ne sont pas versées immédiatement.</p>
        <ul>
          <li><b>Délai d'attente général : 5 jours.</b> Quelques groupes d'assurés en sont
          exceptés, pour éviter des cas sociaux extrêmes.</li>
          <li><b>Délai d'attente particulier</b>, supplémentaire, pour les assurés
          <b>libérés de l'obligation de cotiser</b> : <b>5, 10 ou 15 jours</b> en général
          pour les personnes sans obligations alimentaires, et <b>120 jours</b> de plus pour
          les personnes en formation scolaire, en perfectionnement professionnel, ou
          libérées de cotisations pour cause de maladie, accident, maternité ou
          hospitalisation.</li>
          <li>Le délai d'attente <b>ne s'applique pas</b> aux personnes dont le gain assuré
          est peu élevé.</li>
        </ul>
        <p><b>Durée :</b> les indemnités sont limitées à un nombre maximal de jours.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation</th><th>Indemnités journalières</th></tr>
          <tr><td>Jusqu'à 55 ans, période de cotisation de <b>12 mois</b> dans le délai-cadre</td><td><b>260</b></td></tr>
          <tr><td>Jusqu'à 55 ans, période de cotisation de <b>18 mois</b></td><td><b>400</b></td></tr>
          <tr><td><b>Dès 55 ans</b>, période de cotisation de <b>24 mois</b></td><td><b>520</b><br><i>+ 120 pour les personnes qui sont à 4 ans de l'âge donnant droit à la rente AVS</i></td></tr>
          <tr><td>Bénéficiaires d'une <b>rente AI</b> (degré d'invalidité d'au moins 40 %), période de cotisation de 24 mois</td><td><b>520</b></td></tr>
          <tr><td>Personnes <b>libérées</b> des conditions relatives à la période de cotisation</td><td><b>90</b></td></tr>
        </table></div>
        <div class="keybox"><h4>D'où viennent 260 et 520</h4>
          <p>5 indemnités par semaine × 52 semaines = <b>260 par an</b>, donc <b>520 en deux
          ans</b>. Les indemnités doivent être touchées en l'espace de <b>deux ans</b> — le
          délai-cadre pour le versement — parfois prolongé, par exemple juste avant la
          retraite. Un chômeur de moins de 55 ans n'a donc droit qu'à <b>un an</b>
          d'indemnités en pratique. La menace d'un chômage de longue durée motive à prendre
          des emplois temporaires pour ne pas être en fin de droit avant l'expiration du
          délai-cadre de 2 ans.</p>
        </div>
        <p><b>Fin :</b> les indemnités cessent d'être versées lorsque l'assuré <b>accepte un
        travail jugé convenable</b> ; lorsqu'il est <b>en fin de droit</b>, c'est-à-dire
        qu'il a reçu le nombre d'indemnités auquel il avait droit ; à l'<b>expiration du
        délai-cadre</b> ; à l'âge de la retraite ou au premier versement de la rente AVS
        anticipée ; à la <b>perte de l'aptitude au placement</b> (maladie, accident)
        pendant <b>plus de 30 jours</b> ; au <b>décès</b> de l'assuré.</p>`
    },
    {
      h: "Le montant des indemnités journalières",
      html: `
        <p><b>La base.</b> Les indemnités se calculent sur le salaire des <b>six ou douze
        derniers mois</b> précédant le début du délai-cadre prévu pour le versement de la
        prestation. Le 13<sup>e</sup> mois et les autres versements en espèces convenus sont
        calculés <b>au pro rata et ajoutés</b>. Tout ce qui dépasse le gain maximal assuré
        n'est pas pris en considération.</p>
        <p><b>Le gain journalier</b> s'obtient en divisant le salaire mensuel par le nombre
        de jours ouvrables que compte le mois — <b>21,7 en moyenne</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation de l'assuré</th><th>Taux</th></tr>
          <tr><td>Il <b>n'a pas</b> d'obligation d'entretien envers ses propres enfants</td><td><b>70 %</b> du gain journalier</td></tr>
          <tr><td>Il <b>a</b> des enfants à charge</td><td><b>80 %</b> du gain journalier</td></tr>
        </table></div>
        <p>Le montant ainsi obtenu est l'<b>indemnité de chômage brute</b>. Pour obtenir le
        montant net :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><td>Indemnité de chômage <b>brute</b></td><td></td></tr>
          <tr><td><b>+</b> allocations familiales</td><td><i>pour les enfants, et éventuellement les suppléments pour formation</i></td></tr>
          <tr><td><b>−</b> cotisations AVS/AI/APG</td><td><i>part du travailleur</i></td></tr>
          <tr><td><b>−</b> ½ de la prime AA</td><td><i>pour les accidents non professionnels</i></td></tr>
          <tr><td><b>−</b> cotisations PP</td><td><i>pour les risques invalidité et décès, <b>sauf vieillesse</b></i></td></tr>
          <tr><th>= Indemnité journalière <b>nette</b></th><td></td></tr>
        </table></div>
        <div class="keybox"><h4>Deux détails qui font des questions</h4>
          <ul>
            <li>Les allocations familiales <b>s'ajoutent</b>, elles ne se déduisent pas :
            c'est la seule ligne positive du calcul.</li>
            <li>Le chômeur continue de cotiser à la prévoyance professionnelle pour les
            <b>risques décès et invalidité uniquement</b> — <b>pas pour la vieillesse</b>.
            Sa constitution de capital de retraite s'arrête donc pendant son chômage, alors
            que sa protection contre les risques, elle, se poursuit.</li>
          </ul>
        </div>
        <p>Les personnes libérées des conditions relatives à la période de cotisation n'ont
        pas de dernier salaire mensuel : le Conseil fédéral a prévu pour elles un <b>taux
        forfaitaire</b>.</p>`
    },
    {
      h: "Les mesures relatives au marché du travail et la LPtra",
      html: `
        <p>Les indemnités de chômage ne sont qu'une <b>aide temporaire</b> pendant que
        l'assuré cherche un emploi — ce qui est loin d'être facile, surtout pour les peu
        qualifiés. Pour améliorer leurs aptitudes et augmenter leurs chances sur le marché
        du travail, l'assurance chômage met des <b>conseillers</b> à leur disposition et
        <b>finance des cours</b> de reconversion, de perfectionnement ou de retour à la
        profession.</p>
        <p>Les <b>conditions à remplir sont les mêmes</b> que pour les indemnités de
        chômage : l'assuré doit satisfaire aux exigences de la période de cotisation ou en
        être libéré. Les <b>offices régionaux de placement (ORP)</b> sont compétents en la
        matière. Ils peuvent même <b>obliger</b> un demandeur d'emploi à participer à des
        mesures destinées à améliorer son aptitude au placement — suivre des cours
        d'informatique, par exemple. Les désirs de formation individuels sont également
        pris en considération.</p>
        <p>Au-delà des cours, l'assurance chômage paie, pendant un certain temps :</p>
        <ul>
          <li>le coût des <b>déplacements</b> entre le domicile et le lieu des cours ;</li>
          <li>les frais de <b>séjours hebdomadaires</b> ;</li>
          <li>des <b>allocations d'initiation au travail</b>, versées <b>au nouvel
          employeur</b> ;</li>
          <li>des <b>mesures d'encouragement</b> pour les personnes qui veulent se mettre à
          leur compte.</li>
        </ul>
        <div class="keybox"><h4>La LPtra</h4>
          <p>La loi fédérale sur les <b>prestations transitoires pour les chômeurs âgés</b>
          est en vigueur depuis le <b>1<sup>er</sup> juillet 2021</b>. Les personnes exclues
          de l'assurance chômage <b>à partir de 60 ans</b> peuvent, si nécessaire, demander
          des prestations transitoires pour assurer leur existence <b>jusqu'à la
          retraite</b>. C'est le filet tendu entre la fin de droit et l'AVS, qui évite le
          passage par l'aide sociale.</p>
        </div>`
    },
    {
      h: "Insolvabilité, réduction de l'horaire de travail et intempéries",
      html: `
        <p><b>Indemnité en cas d'insolvabilité.</b> Une entreprise est insolvable lorsqu'elle
        ne peut plus faire face à ses engagements ; une des conséquences est le retard dans
        le paiement des salaires — les travailleurs ne sont pas payés pour le travail qu'ils
        ont fourni. Ils peuvent faire valoir leur droit à une indemnité pour perte de
        salaire auprès de la <b>caisse de chômage publique</b> compétente.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Conditions</th><td><b>Faillite ouverte</b> de l'employeur, ou dépôt par le travailleur d'une <b>demande de saisie</b> pour créance de salaire à l'encontre de l'employeur.</td></tr>
          <tr><th>Montant</th><td>Le paiement des <b>4 derniers mois de salaire</b>, assuré jusqu'à concurrence du <b>montant-limite maximal</b>. La créance du travailleur <b>appartient à la caisse de chômage</b> aussi longtemps qu'elle verse des indemnités ; la caisse peut exiger qu'elle soit <b>distraite de la masse en faillite</b>.</td></tr>
        </table></div>
        <p><b>Indemnité en cas de réduction de l'horaire de travail</b> — le chômage
        partiel.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Conditions</th><td>Réduction temporaire ou interruption complète de l'exploitation d'une entreprise, due à des <b>facteurs économiques défavorables</b> comme un manque de commandes. <b>Il ne s'agit pas d'un droit</b> : l'employeur <b>ne peut pas l'imposer à son personnel sans son assentiment</b>. La mesure vise surtout à éviter les licenciements — les employés travaillent moins, ou arrêtent de travailler pendant un certain temps, et se contentent d'un salaire réduit ; en contrepartie, l'employeur maintient les emplois, licencie moins, ou renonce à fermer l'entreprise.<br>Le chômage partiel peut aussi résulter de <b>mesures prises par les autorités</b> qui empêchent les travailleurs de se rendre à leur travail — une route bloquée à cause du danger d'avalanches — ou de la <b>désaffection des touristes</b> pour une région, en raison d'un manque chronique de neige ou de pluies trop fréquentes.</td></tr>
          <tr><th>Montant</th><td><b>80 % de la perte de gain</b>, au maximum 80 % du gain maximal assuré par mois. Les <b>cotisations aux assurances sociales continuent d'être prélevées sur le plein salaire</b>.</td></tr>
          <tr><th>Qui reçoit</th><td>L'employeur est tenu d'<b>aviser la caisse de chômage</b> de la réduction, et c'est <b>lui qui reçoit les indemnités</b> — parce que c'est lui qui doit payer les salaires aux employés : plein salaire pour les heures de travail effectuées, plus l'indemnité de chômage.</td></tr>
        </table></div>
        <p><b>Indemnité en cas d'intempéries.</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Conditions</th><td>Interruption de travail et perte de commandes causées par de <b>mauvaises conditions météorologiques</b>. Les indemnités sont principalement allouées dans l'<b>industrie du bâtiment, la sylviculture et la pisciculture</b>.</td></tr>
          <tr><th>Montant</th><td><b>80 % du gain assuré</b>.</td></tr>
          <tr><th>Qui reçoit</th><td>Elle est versée <b>au travailleur concerné</b>.</td></tr>
        </table></div>
        <div class="keybox"><h4>Le contraste à retenir</h4>
          <p>Même taux de <b>80 %</b>, mais <b>destinataire opposé</b> : l'indemnité pour
          <b>réduction de l'horaire</b> va à l'<b>employeur</b>, celle pour
          <b>intempéries</b> va au <b>travailleur</b>. Et la cause diffère : économique dans
          un cas, météorologique dans l'autre.</p>
        </div>`
    },
    {
      h: "Le financement de l'assurance chômage",
      html: `
        <p>L'assurance chômage fonctionne elle aussi selon le <b>système de la
        répartition</b> : les cotisations des travailleurs et des employeurs versées au
        cours d'une période doivent couvrir les prestations <b>et les charges
        administratives</b> de cette même période.</p>
        <p>Le <b>fonds de compensation AC</b> compense les fluctuations. Particularité : les
        <b>intérêts de ce fonds</b> — le rendement des capitaux placés — sont également
        affectés au paiement des dépenses.</p>
        <p>Lorsque les moyens sont insuffisants pour couvrir les charges, la
        <b>Confédération et les cantons accordent des prêts</b>. En outre, en périodes
        difficiles, la Confédération peut <b>augmenter le taux de cotisations</b> des
        assurés soumis à l'obligation de cotiser, et l'appliquer aussi aux <b>salaires
        excédentaires</b>.</p>
        <div class="keybox"><h4>Trois répartitions, trois nuances</h4>
          <ul>
            <li><b>AVS / AI</b> : fonds alimenté aussi par des impôts affectés — tabac, eaux
            distillées, maisons de jeux, 1,6 % de TVA — et géré par compenswiss.</li>
            <li><b>AC</b> : pas d'impôt affecté, mais des <b>prêts</b> de la Confédération et
            des cantons, la possibilité de relever le taux, et les intérêts du fonds
            affectés aux dépenses.</li>
            <li><b>PC</b> : pas de répartition du tout — entièrement financées par les
            <b>pouvoirs publics</b>.</li>
          </ul>
        </div>`
    },
    {
      h: "Les allocations pour perte de gain (APG) : le vocabulaire",
      html: `
        <p>Le régime des APG règle le <b>revenu de substitution</b> des personnes tenues
        d'accomplir un <b>service pour l'État</b> — des services d'intérêt public. En tout
        premier lieu le <b>service militaire</b>, mais aussi d'autres services.</p>
        <div class="keybox"><h4>Une loi qui n'emploie pas le vocabulaire de l'assurance</h4>
          <p>Dans le régime des APG, on parle de <b>payeurs de cotisations</b> — les
          personnes soumises à l'obligation de cotiser — et d'<b>ayants droit</b>, ou
          personnes qui font du service, pour les destinataires des allocations. Les notions
          de « <b>personnes assurées</b> » et de « <b>prestations d'assurance</b> »,
          pourtant courantes en technique d'assurance, <b>ne sont pas utilisées dans cette
          loi</b>. C'est une particularité que l'examen peut tester directement.</p>
        </div>`
    },
    {
      h: "APG : payeurs de cotisations et calcul",
      html: `
        <p>Les règles relatives à l'obligation de cotiser sont <b>analogues à celles de
        l'AVS</b>. Les cotisants aux APG sont donc :</p>
        <ul>
          <li>les <b>salariés</b> travaillant en Suisse et leurs <b>employeurs</b> ;</li>
          <li>les <b>indépendants</b> dont le lieu de travail est en Suisse ;</li>
          <li>les <b>personnes non actives</b> domiciliées en Suisse.</li>
        </ul>
        <p>Le calcul s'effectue de la même manière que dans l'AVS, c'est-à-dire <b>en pour
        cent du revenu</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Catégorie</th><th>Qui verse</th><th>Base de calcul</th></tr>
          <tr><td><b>Salariés</b></td><td>L'employeur les prélève et les déduit chaque mois du salaire, avec celles de l'AVS/AI. La part du salarié ne représente que <b>la moitié</b> ; l'autre moitié est à la charge de l'employeur.</td><td>Le <b>salaire AVS</b></td></tr>
          <tr><td><b>Indépendants</b></td><td>Ils paient <b>l'intégralité</b> des cotisations APG/AVS/AI à la caisse de compensation compétente.</td><td>Le <b>revenu net</b></td></tr>
          <tr><td><b>Personnes non actives</b></td><td>Elles versent leurs cotisations à la caisse de compensation compétente. <b>Seule exception</b> : les personnes mariées dont le conjoint paie suffisamment de cotisations pour qu'elles soient considérées comme ayant rempli leur propre devoir de cotiser.</td><td>La fortune fictive, comme dans l'AVS</td></tr>
        </table></div>
        <p>Les cotisations APG, AVS et AI sont <b>prélevées conjointement</b> — c'est le
        bloc unique déjà vu dans le chapitre sur le premier pilier.</p>`
    },
    {
      h: "APG : les ayants droit et le montant de l'allocation",
      html: `
        <p>Les prestations APG sont versées <b>pour chaque jour de solde</b>, sous forme
        d'<b>indemnités journalières</b>. Sont considérés comme services :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Service</th><th>Service civil</th><th>Cours pour moniteurs de Jeunesse et Sport</th><th>Cours pour moniteurs de jeunes tireurs</th></tr>
          <tr><td><ul><li>dans l'<b>armée</b> (hommes et femmes)</li><li>dans la <b>protection civile</b></li><li>dans la <b>Croix-Rouge</b></li></ul></td><td></td><td></td><td></td></tr>
        </table></div>
        <p><b>Le montant.</b> L'allocation comprend l'<b>allocation de base</b> et, le cas
        échéant, trois suppléments :</p>
        <ul>
          <li>l'<b>allocation pour enfant</b> ;</li>
          <li>l'<b>allocation d'exploitation</b>, pour les indépendants et les entrepreneurs
          qui doivent assumer les charges de l'entreprise pendant leur service ;</li>
          <li>l'<b>allocation pour frais de garde</b> — les coûts supplémentaires qu'une
          personne encourt dans sa sphère privée pour faire garder les enfants dont elle est
          personnellement responsable.</li>
        </ul>
        <div class="keybox"><h4>Le plafond et ses deux exceptions</h4>
          <p>L'allocation totale — base plus suppléments — est <b>limitée à un certain
          montant</b>. Mais les <b>allocations d'exploitation et de garde sont payées en sus
          du montant maximal</b>. Elles échappent donc au plafond, contrairement à
          l'allocation pour enfant.</p>
        </div>`
    },
    {
      h: "APG : décompte, paiement et financement",
      html: `
        <p>Les personnes qui font du service reçoivent un <b>questionnaire APG</b>. La
        caisse de compensation compétente <b>ne verse des prestations que sur présentation
        du questionnaire</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Qui</th><th>À qui remettre le questionnaire</th><th>Qui touche l'allocation</th></tr>
          <tr>
            <td><b>Salariés</b></td>
            <td>À leur <b>employeur</b>, qui le transmet à la caisse de compensation pour décompte</td>
            <td>L'employeur qui paie son employé pendant sa période de service — volontairement ou par obligation de continuer à payer le salaire en vertu du droit du travail — <b>a le droit de garder les APG pour lui</b></td>
          </tr>
          <tr>
            <td><b>Indépendants</b> et <b>personnes sans activité lucrative</b></td>
            <td><b>Directement à la caisse</b> de compensation compétente</td>
            <td>La caisse leur verse <b>directement</b> l'allocation qui leur est due</td>
          </tr>
        </table></div>
        <p><b>Financement.</b> Les APG sont financées selon la <b>méthode de la
        répartition</b> : les recettes d'une période servent à couvrir les allocations de
        cette même période, et le <b>fonds de compensation</b> compense les fluctuations.</p>
        <div class="keybox"><h4>La différence avec l'AVS et l'AI</h4>
          <p>Les recettes proviennent <b>uniquement des cotisations</b> des personnes
          soumises à cotisations — salariés, indépendants, employeurs et personnes non
          actives. <b>Les APG ne reçoivent pas de subventions des pouvoirs publics</b>,
          contrairement à l'AVS et à l'AI qui touchent les recettes du tabac, des eaux
          distillées, des maisons de jeux et 1,6 % de la TVA.</p>
        </div>`
    },
    {
      h: "Maternité et paternité : qui a droit",
      html: `
        <p><b>Allocation de maternité.</b> Sont assurées les femmes qui, à l'époque de
        l'accouchement :</p>
        <ul>
          <li>travaillaient en Suisse en tant que <b>salariées</b> ou en tant
          qu'<b>indépendantes</b> ;</li>
          <li>étaient <b>demandeuses d'emploi</b> — chômeuses aptes au placement inscrites
          à l'AC ;</li>
          <li>ou percevaient des <b>indemnités journalières pour incapacité de travail</b>
          pour cause de <b>maladie</b> ou d'<b>accident</b>.</li>
        </ul>
        <p><b>Congé de paternité.</b> Entré en vigueur le <b>1<sup>er</sup> janvier
        2021</b>, il est lui aussi réglementé dans la <b>LAPG</b>. <b>Salariés,
        indépendants et demandeurs d'emploi</b> y ont droit si les trois conditions
        suivantes sont remplies :</p>
        <ul>
          <li>avoir été assuré obligatoirement au sens de la LAVS pendant les <b>neuf
          mois</b> précédant la naissance ;</li>
          <li>avoir exercé, au cours de cette période, une activité lucrative durant <b>au
          moins cinq mois</b> ;</li>
          <li>exercer une activité lucrative <b>au moment de la naissance</b> de
          l'enfant.</li>
        </ul>
        <p><b>Cotisations.</b> Les allocations de maternité et de paternité sont financées
        par le régime des APG : les cotisations sont <b>comprises dans celles des APG</b>,
        payées par les travailleurs, les employeurs, les indépendants dont le lieu de
        travail est en Suisse et les personnes sans activité lucrative domiciliées en
        Suisse.</p>`
    },
    {
      h: "Maternité et paternité : durée et montant",
      html: `
        <p><b>Le droit à l'allocation de maternité</b> commence <b>le jour de
        l'accouchement</b> et prend fin <b>14 semaines plus tard — 98 jours au
        maximum</b>.</p>
        <ul>
          <li>Il <b>s'éteint auparavant</b> si la mère reprend <b>complètement ou
          partiellement</b> son travail avant la fin du congé maternité. Reprendre même à
          temps partiel fait donc tomber le droit entier.</li>
          <li>Lorsque le nouveau-né doit rester à l'hôpital <b>plus longtemps que prévu</b>,
          la mère peut demander que les 14 semaines <b>ne commencent à courir qu'à son
          retour à la maison</b>, après que l'enfant a quitté l'hôpital.</li>
        </ul>
        <p><b>Le congé de paternité</b> est de <b>deux semaines</b> et peut être demandé
        dans les <b>six mois</b> suivant la naissance. <b>14 indemnités journalières</b>
        sont versées.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Montant <i>(chiffres 2025 du support)</i></th><th></th></tr>
          <tr><td>Pourcentage du revenu</td><td><b>80 %</b></td></tr>
          <tr><td>Gain maximal assuré — salariées</td><td>8 250 fr. par mois</td></tr>
          <tr><td>Gain maximal assuré — indépendantes</td><td>99 000 fr. par année</td></tr>
          <tr><td><b>Indemnité journalière maximale</b></td><td><b>220 fr. par jour</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Les trois chiffres se déduisent l'un de l'autre</h4>
          <p>8 250 × 12 = <b>99 000</b> par an. 8 250 × 80 % = 6 600 par mois, soit
          6 600 ÷ 30 = <b>220 par jour</b>. Il suffit donc de retenir <b>220 fr.</b> et le
          taux de <b>80 %</b> pour reconstruire le reste. Ce plafond de 220 fr. est
          <b>toujours celui de 2027</b> et vaut pour les <b>quatre</b> allocations :
          maternité, paternité, prise en charge et adoption.</p>
        </div>
        <p><b>Qui touche l'argent.</b> Les <b>salariées</b> reçoivent les allocations de
        <b>leurs employeurs</b>. Ceux-ci peuvent <b>les garder</b> s'ils continuent à verser
        le salaire pendant le congé maternité — c'est l'obligation de continuer à payer le
        salaire pour incapacité de travail non imputable à l'assurée. Les femmes
        <b>indépendantes</b> et celles <b>au chômage</b> doivent adresser leur demande
        <b>directement à la caisse de compensation</b> compétente ; elles paient également
        des cotisations AVS/AI/APG.</p>`
    },
    {
      h: "L'allocation de prise en charge",
      html: `
        <p>Depuis le <b>1<sup>er</sup> juillet 2021</b>, les <b>parents salariés ou
        indépendants</b> ont droit à un congé de <b>14 semaines au maximum</b> s'ils
        s'occupent de leur <b>enfant gravement atteint dans sa santé</b>.</p>
        <ul>
          <li>Le congé peut être pris <b>en une fois, à la semaine ou à la journée</b>, et
          les parents sont <b>libres de le répartir entre eux</b>.</li>
          <li><b>98 indemnités journalières</b> au maximum, versées dans un <b>délai-cadre
          de 18 mois</b>.</li>
          <li>L'indemnité se calcule comme l'allocation de maternité : <b>80 % du revenu
          moyen</b>, sans dépasser <b>220 fr. par jour</b>.</li>
          <li>Un droit analogue existe pour les parents qui perçoivent des indemnités
          journalières de l'assurance chômage, ou des indemnités journalières pour cause de
          maladie ou d'accident.</li>
        </ul>
        <p><b>Les quatre conditions :</b></p>
        <ul>
          <li>l'enfant à garder doit encore être <b>mineur</b> au moment de la maladie ou de
          l'accident ;</li>
          <li>l'<b>atteinte grave à la santé</b> doit être prouvée par un <b>certificat
          médical</b> ;</li>
          <li>il doit y avoir un <b>besoin accru de soins</b> de la part des parents ;</li>
          <li><b>au moins un parent</b> doit interrompre son activité professionnelle pour
          s'occuper de l'enfant.</li>
        </ul>
        <div class="keybox"><h4>Le délai-cadre de 18 mois</h4>
          <p>Il <b>commence à courir le jour où le premier des deux parents perçoit une
          indemnité journalière</b> et se termine au plus tard 18 mois après cette première
          indemnité. Le droit s'éteint avant l'expiration du délai-cadre si l'enfant
          <b>n'est plus gravement atteint</b> dans sa santé, s'il <b>décède</b>, ou si le
          droit à l'indemnité est <b>épuisé plus tôt</b>.</p>
          <p><b>Mais le droit ne prend pas fin prématurément si l'enfant atteint sa majorité
          pendant la période-cadre.</b> La minorité est exigée au moment de la maladie, pas
          pendant toute la durée du congé.</p>
        </div>
        <p>L'allocation de prise en charge est traitée dans le cadre de la <b>LAPG</b> et
        financée par les APG.</p>`
    },
    {
      h: "Le congé d'adoption",
      html: `
        <p>Depuis le <b>1<sup>er</sup> janvier 2023</b>, les personnes qui exercent une
        activité lucrative et accueillent un <b>enfant de moins de quatre ans</b> en vue de
        son adoption bénéficient d'un congé de <b>deux semaines</b>, financé par le régime
        des APG.</p>
        <ul>
          <li>L'allocation se monte à <b>80 % du revenu lucratif moyen</b>, mais au plus à
          <b>220 fr. par jour</b>.</li>
          <li>Le congé doit être pris <b>dans le courant de l'année qui suit l'accueil</b>
          de l'enfant.</li>
          <li>Si les deux parents exercent une activité lucrative, ils peuvent <b>se
          partager</b> les deux semaines — <b>sans toutefois pouvoir les prendre
          simultanément</b>.</li>
          <li><b>Aucune allocation</b> n'est prévue pour les personnes qui adoptent
          <b>l'enfant de leur conjoint ou partenaire</b>.</li>
        </ul>
        <div class="keybox"><h4>Les quatre allocations de la LAPG en un coup d'œil</h4>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th>Allocation</th><th>En vigueur depuis</th><th>Durée</th><th>Délai pour en bénéficier</th></tr>
            <tr><td><b>Maternité</b></td><td>1<sup>er</sup> juillet 2005</td><td><b>14 semaines</b> (98 jours)</td><td>Dès le jour de l'accouchement, d'un seul tenant</td></tr>
            <tr><td><b>Paternité</b></td><td>1<sup>er</sup> janvier 2021</td><td><b>2 semaines</b> (14 indemnités)</td><td>Dans les <b>6 mois</b> suivant la naissance</td></tr>
            <tr><td><b>Prise en charge</b></td><td>1<sup>er</sup> juillet 2021</td><td><b>14 semaines</b> (98 jours)</td><td>Délai-cadre de <b>18 mois</b></td></tr>
            <tr><td><b>Adoption</b></td><td>1<sup>er</sup> janvier 2023</td><td><b>2 semaines</b></td><td>Dans l'<b>année</b> qui suit l'accueil</td></tr>
          </table></div>
          <p>Même taux pour les quatre — <b>80 % du revenu, plafonné à 220 fr. par
          jour</b> — et même financement : les <b>APG</b>.</p>
        </div>`
    }
  ]);

  /* ═══════════════════════════════════════════════════════════
     c4 — 2e pilier : la prévoyance professionnelle
     ═══════════════════════════════════════════════════════════ */
  put('c4', [
    {
      h: "Le 2e pilier en bref : obligatoire et surobligatoire",
      html: `
        <p>Le deuxième pilier sert à couvrir l'<b>activité professionnelle</b>. Il englobe
        <b>deux</b> régimes, et pas un seul : la <b>prévoyance professionnelle vieillesse,
        survivants et invalidité (PP)</b> <u>et</u> l'<b>assurance accidents (AA)</b>.</p>
        <p>Son but est d'<b>étendre la couverture du premier pilier</b>. Joint à ce dernier,
        il garantit aux <b>salariés</b> une <b>protection de base</b> conforme aux exigences
        du droit des assurances sociales. Les deux piliers doivent <b>ensemble</b> permettre
        aux assurés de <b>maintenir de façon appropriée leur niveau de vie antérieur</b> —
        c'est l'objectif du couple, pas du 2<sup>e</sup> pilier seul.</p>
        <div class="keybox"><h4>Obligatoire et surobligatoire</h4>
          <p>La PP selon la <b>LPP</b> et l'assurance accidents selon la <b>LAA</b> ne
          prescrivent que des <b>prestations minimales</b>, qui doivent être respectées. On
          parle dans ce cas d'<b>assurance obligatoire</b> ou de <b>régime
          obligatoire</b>.</p>
          <p>Mais <b>rien n'empêche les employeurs d'étendre cette protection au-delà du
          minimum légal</b>. Cette couverture étendue est le <b>surobligatoire</b>, ou
          <b>assurance surobligatoire</b> : la partie de la protection qui va au-delà de
          l'obligatoire.</p>
        </div>`
    },
    {
      h: "Qui est assuré obligatoirement à la PP",
      html: `
        <p><b>Sont soumis au régime obligatoire :</b></p>
        <ul>
          <li>les <b>salariés travaillant en Suisse</b> dont le salaire annuel est supérieur
          au <b>seuil d'entrée</b> (montant limite minimal). Ils sont automatiquement
          affiliés à partir du <b>1<sup>er</sup> janvier qui suit leur 17<sup>e</sup>
          anniversaire</b>, jusqu'à l'âge de la retraite ;</li>
          <li>les <b>demandeurs d'emploi</b> — chômeurs — dès le moment où ils reçoivent des
          indemnités journalières.</li>
        </ul>
        <div class="keybox"><h4>Les trois exceptions à retenir</h4>
          <p>Ces catégories ne sont <b>pas soumises au régime obligatoire</b>, en raison de
          leurs rapports de travail particuliers :</p>
          <ul>
            <li>les salariés engagés pour une <b>durée limitée de 3 mois au maximum</b> ;</li>
            <li>les salariés exerçant une <b>activité accessoire</b> et qui sont <b>déjà
            assurés pour leur activité principale</b> ;</li>
            <li>les personnes <b>invalides au sens de l'AI dont le degré d'invalidité est
            d'au moins 70 %</b>.</li>
          </ul>
        </div>
        <p><b>Assurés facultativement.</b> Les <b>travailleurs indépendants</b> ne sont pas
        obligés de s'assurer, mais ils peuvent le faire en s'affiliant volontairement à une
        institution de prévoyance — en général à la caisse de leurs employés, ou à celle de
        leur association professionnelle lorsqu'ils n'ont pas d'employés. Peuvent également
        s'affilier facultativement les <b>travailleurs exclus du régime obligatoire</b>.</p>`
    },
    {
      h: "Début, fin et maintien temporaire de l'assurance",
      html: `
        <p>Les employeurs délèguent l'exécution de la prévoyance professionnelle aux
        <b>caisses de pension</b> du personnel de leur entreprise. Le travailleur y adhère
        <b>dès le premier jour de son travail</b> dans l'entreprise, et son affiliation
        prend fin lorsqu'il la quitte : l'assurance obligatoire <b>commence et s'éteint en
        même temps que les rapports de travail</b>.</p>
        <div class="keybox"><h4>Le maintien temporaire de l'assurance</h4>
          <p>Pour éviter que le travailleur ne soit totalement privé de protection à la
          cessation des rapports de travail, la loi oblige l'institution de prévoyance à
          maintenir sa protection contre les <b>risques décès et invalidité</b> pendant
          encore <b>un mois</b> après la fin de l'engagement. Attention : seulement ces deux
          risques, et seulement un mois.</p>
        </div>
        <ul>
          <li>Le travailleur est affilié à la prévoyance de son <b>nouvel employeur dès le
          premier jour de travail</b>.</li>
          <li>Les travailleurs <b>au chômage</b> sont assurés contre les risques de décès et
          d'invalidité par l'<b>institution de prévoyance de l'assurance chômage</b>, dès le
          moment où ils reçoivent leur <b>première indemnité journalière</b>. Cette
          protection dure jusqu'à ce qu'ils aient retrouvé un emploi ou jusqu'à l'expiration
          de leur droit aux indemnités.</li>
        </ul>
        <div class="keybox"><h4>Deux trajectoires, un seul trou : Caduff et Suter</h4>
          <p>M. Caduff et Mme Suter sont licenciés de la Banque SA ; leur dernier jour de
          travail est le <b>30 juin</b>.</p>
          <ul>
            <li><b>Mme Suter</b> retrouve un emploi pour le <b>1<sup>er</sup> août</b>. La
            caisse de la Banque SA la couvre pour tous les risques jusqu'au 30 juin, puis
            pour le décès et l'invalidité pendant tout le mois de juillet ; le nouvel
            employeur prend le relais le 1<sup>er</sup> août. <b>Aucune lacune.</b></li>
            <li><b>M. Caduff</b> n'a rien trouvé. Il prend un mois de vacances, rentre le
            5 août, s'inscrit au chômage, et doit encore passer le délai d'attente avant de
            toucher sa première indemnité journalière. <b>Il n'est plus couvert à partir du
            1<sup>er</sup> août</b>, et cette lacune dure jusqu'à sa première indemnité.
            <b>S'il devient invalide entre-temps, la PP ne lui versera pas de rente
            d'invalidité.</b></li>
          </ul>
          <p>La leçon de conseil : ce n'est pas l'inscription au chômage qui rétablit la
          couverture, c'est le <b>premier versement</b>. Tout retard à s'inscrire se paie en
          jours de trou.</p>
        </div>`
    },
    {
      h: "L'étendue de la protection : qui est couvert contre quoi",
      html: `
        <p>La protection pour la <b>retraite</b> — le risque vieillesse — ne court
        <b>qu'à partir du 1<sup>er</sup> janvier de l'année qui suit le 24<sup>e</sup>
        anniversaire</b>. Les travailleurs plus jeunes sont en revanche automatiquement
        assurés contre les risques de <b>décès et d'invalidité</b>, dès le
        1<sup>er</sup> janvier qui suit leur 17<sup>e</sup> anniversaire.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Travailleurs</th><th colspan="3">Risques assurés</th></tr>
          <tr><td>Dès le 1<sup>er</sup> janvier qui suit leur <b>17<sup>e</sup></b> anniversaire</td><td></td><td><b>Décès</b></td><td><b>Invalidité</b></td></tr>
          <tr><td>Dès le 1<sup>er</sup> janvier qui suit leur <b>24<sup>e</sup></b> anniversaire et jusqu'à la retraite, dans le cadre des rapports de travail</td><td><b>Vieillesse</b></td><td><b>Décès</b></td><td><b>Invalidité</b></td></tr>
          <tr><td>Bénéficiaires d'<b>indemnités journalières de l'assurance chômage</b></td><td></td><td><b>Décès</b></td><td><b>Invalidité</b></td></tr>
        </table></div>
        <p>Pour les chômeurs, les <b>cotisations sont moins élevées</b> — logique, puisque
        l'épargne vieillesse n'est pas financée.</p>
        <p><b>Les deux âges à ne pas confondre : 17 pour les risques, 24 pour
        l'épargne.</b> Entre les deux, le jeune travailleur est protégé mais ne constitue
        aucun capital.</p>`
    },
    {
      h: "Le salaire coordonné : les quatre montants charnières",
      html: `
        <p>Le <b>salaire coordonné</b> est la partie du salaire qui est <b>obligatoirement
        assurée</b>. Il se calcule sur la base du <b>salaire annuel</b>, autrement dit du
        <b>salaire brut</b> pour lequel le travailleur paie des cotisations.</p>
        <p>« Coordonner » veut dire <b>harmoniser</b> — en l'occurrence l'AVS et la PP.
        L'AVS/AI garantit les besoins vitaux à toute la population ; la PP, jointe au
        premier pilier, doit permettre de maintenir le niveau de vie antérieur. Si la PP
        assurait la <b>totalité</b> des salaires, cela équivaudrait à une <b>double
        assurance</b>. Pour éviter ce cumul, la PP pratique la <b>déduction de
        coordination</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Par rapport à la rente AVS maximale</th><th>Chiffres 2027</th></tr>
          <tr><td><b>Salaire maximal LPP</b></td><td><b>3 ×</b> la rente AVS annuelle maximale</td><td><b>92 160 fr.</b></td></tr>
          <tr><td>Rente AVS annuelle maximale</td><td>—</td><td>30 720 fr.</td></tr>
          <tr><td><b>Déduction de coordination</b></td><td><b>7/8</b> de la rente AVS annuelle maximale</td><td><b>26 880 fr.</b></td></tr>
          <tr><td><b>Seuil d'entrée LPP</b></td><td><b>6/8</b> de la rente AVS annuelle maximale</td><td><b>23 040 fr.</b></td></tr>
          <tr><td>Salaire coordonné minimal</td><td><b>1/8</b> de la rente AVS annuelle maximale</td><td><b>3 840 fr.</b></td></tr>
        </table></div>
        <p>Tout découle donc de <b>30 720 fr.</b> — la rente AVS maximale sur 12 mois, et
        non les 33 280 fr. de la 13<sup>e</sup> rente.</p>
        <ul>
          <li>Les salariés dont le revenu annuel est <b>inférieur au seuil d'entrée</b> ne
          sont <b>pas</b> obligatoirement assurés.</li>
          <li>Ceux qui ont un revenu <b>supérieur</b> le sont.</li>
          <li>Les <b>hauts revenus</b> ne sont garantis que jusqu'au <b>salaire maximal
          LPP</b> ; tout ce qui dépasse est exclu de l'assurance obligatoire.</li>
        </ul>
        <div class="keybox"><h4>Deux exemples du support</h4>
          <ul>
            <li><b>M. Jean</b>, aide-serveur, gagne 1 000 fr. par mois, soit 12 000 fr. par
            an. Il <b>n'est pas soumis</b> au régime obligatoire : son salaire est inférieur
            au seuil d'entrée.</li>
            <li><b>Mme Santschi</b> gagne 4 600 fr. par mois, soit 55 200 fr. par an. Elle
            est <b>obligatoirement assurée</b>.</li>
          </ul>
        </div>`
    },
    {
      h: "Les trois cas de calcul du salaire coordonné",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Cas</th><th>Situation</th><th>Formule</th></tr>
          <tr>
            <td><b>1</b></td>
            <td>Le salaire est <b>égal ou supérieur au plafond LPP</b></td>
            <td><b>salaire maximum LPP − déduction de coordination</b><br><i>Le salaire maximum LPP étant le montant le plus élevé pouvant être assuré</i></td>
          </tr>
          <tr>
            <td><b>2</b></td>
            <td>Le salaire est <b>inférieur au plafond LPP</b> mais supérieur à la rente AVS maximale annuelle</td>
            <td><b>salaire brut − déduction de coordination</b></td>
          </tr>
          <tr>
            <td><b>3</b></td>
            <td>Le salaire se situe <b>entre la rente AVS maximale annuelle et le seuil d'entrée LPP</b></td>
            <td><b>1/8 de la rente AVS annuelle maximale</b><br><i>= le salaire coordonné minimal des bas salaires</i></td>
          </tr>
        </table></div>
        <p>Le troisième cas existe parce que, sans lui, la déduction de coordination
        avalerait presque tout : la LPP ne voulant pas assurer quelques centaines de francs,
        elle fixe un <b>plancher</b>.</p>
        <div class="keybox"><h4>Les trois exemples chiffrés, année 2027</h4>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th>Cas</th><th>Assuré</th><th>Calcul</th><th>Salaire coordonné</th></tr>
            <tr><td>1</td><td><b>Mme Landry</b>, 98 000 fr. par an</td><td>92 160 − 26 880</td><td><b>65 280 fr.</b></td></tr>
            <tr><td>2</td><td><b>Mme Réal</b>, 52 000 fr. par an</td><td>52 000 − 26 880</td><td><b>25 120 fr.</b></td></tr>
            <tr><td>3</td><td><b>M. Gross</b>, 25 000 fr. par an</td><td>1/8 de 30 720</td><td><b>3 840 fr.</b></td></tr>
          </table></div>
          <p>Noter le cas 1 : Mme Landry gagne 98 000 fr., mais on part de <b>92 160</b>, pas
          de 98 000. Les 5 840 fr. du dessus n'existent pas pour la LPP obligatoire.</p>
        </div>`
    },
    {
      h: "Les cotisations de la PP",
      html: `
        <p>Le salaire coordonné sert de base au calcul des cotisations LPP. Les montants
        sont fixés par les <b>institutions de prévoyance du personnel</b>, et chaque
        institution doit avoir un <b>règlement</b> qui les mentionne. Deux principes
        s'imposent :</p>
        <ul>
          <li>les institutions fixent des cotisations <b>couvrant les coûts</b> : elles
          doivent suffire à financer les <b>prestations</b> et les <b>dépenses
          d'administration</b> ;</li>
          <li>conformément à la LPP, les <b>employeurs doivent verser une contribution au
          moins égale à la somme des cotisations de tous les employés</b>. L'employeur paie
          donc au minimum la moitié de l'ensemble — jamais moins.</li>
        </ul>
        <p>L'employeur fournit à l'institution le décompte en pourcentage des cotisations
        prélevées chaque mois sur le salaire de ses employés, et lui verse la <b>totalité</b>
        des montants — ceux payés par le travailleur et les siens.</p>
        <div class="keybox"><h4>L'erreur classique</h4>
          <p>Le pourcentage fixé par l'assurance obligatoire selon la LPP est prélevé
          <b>non pas sur le salaire brut mais sur le salaire coordonné</b>. Calculer une
          cotisation LPP sur le salaire brut est la faute la plus fréquente — et la plus
          facile à sanctionner dans une question.</p>
        </div>`
    },
    {
      h: "Bonifications de vieillesse, primes de risque et autres positions",
      html: `
        <p>Les cotisations versées par les travailleurs et les employeurs doivent suffire à
        financer <b>trois choses</b> : les bonifications de vieillesse, les prestations en
        cas de décès ou d'invalidité, et d'autres positions.</p>
        <p><b>1. Les bonifications de vieillesse.</b> La prévoyance vieillesse fonctionne
        comme une <b>assurance d'épargne</b>. Les institutions tiennent un <b>compte de
        vieillesse</b> — un compte technique — pour chaque travailleur affilié, où elles
        enregistrent ses bonifications et les <b>intérêts de l'avoir existant</b>. La
        bonification de vieillesse est la part des cotisations <b>affectée à l'épargne</b>.
        Elle se calcule en <b>pourcentage du salaire coordonné</b>, et le pourcentage dépend
        de l'<b>âge de l'assuré</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Âge</th><th>Bonification annuelle (2027)</th></tr>
          <tr><td>dès <b>25 ans</b></td><td><b>7 %</b></td></tr>
          <tr><td>dès <b>35 ans</b></td><td><b>10 %</b></td></tr>
          <tr><td>dès <b>45 ans</b></td><td><b>15 %</b></td></tr>
          <tr><td>dès <b>55 ans</b> et jusqu'à l'âge de référence</td><td><b>18 %</b></td></tr>
        </table></div>
        <p>C'est cette progression qui explique pourquoi un travailleur de plus de 55 ans
        coûte plus cher à son employeur — et pourquoi la réforme LPP rejetée voulait
        l'aplatir.</p>
        <p><b>2. Les primes de risque</b> (décès et invalidité). De même que les assurances
        vie encaissent des primes, les institutions de prévoyance prélèvent des cotisations
        pour financer les prestations qu'elles doivent fournir aux survivants et aux
        invalides. Leur <b>montant dépend de l'âge et du sexe</b> du travailleur assuré.</p>
        <p><b>3. Les autres positions.</b> Les cotisations financent également la
        <b>compensation du renchérissement</b>, prescrite par la loi pour les <b>rentes
        d'invalidité et de survivants</b>, le <b>fonds de garantie</b> au financement duquel
        les institutions sont tenues de participer, et les <b>frais d'administration</b>.</p>`
    },
    {
      h: "Les prestations de vieillesse de la PP",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Prestations d'invalidité</th><th>Prestations de vieillesse</th><th>Prestations pour survivants</th></tr>
          <tr>
            <td>Rente d'invalidité<br>Rente pour enfant</td>
            <td>Rente de vieillesse<br>Rente pour enfant</td>
            <td>Rente de viduité (veuves et veufs)<br>Rente d'orphelin</td>
          </tr>
        </table></div>
        <p>Les assurés ont droit aux prestations de vieillesse dès qu'ils atteignent
        l'<b>âge de référence</b>, le même pour les femmes et les hommes depuis AVS 21 :
        <b>65 ans révolus</b> pour les hommes ; pour les femmes, passage progressif de 64 à
        65 ans dès le 1<sup>er</sup> janvier 2025, à partir de la classe d'âge 1961, à
        raison de trois mois par classe, jusqu'à l'uniformisation <b>à partir de 2028</b>.</p>
        <div class="keybox"><h4>Anticipation et ajournement : le règlement commande</h4>
          <p>Contrairement à l'AVS, où la flexibilisation est un droit légal, les caisses de
          pension <b>peuvent</b> prévoir des dispositions réglementaires autorisant
          l'anticipation ou l'ajournement. <b>L'assuré ne peut en profiter que si cette
          possibilité figure dans le règlement de sa caisse.</b> Comme dans l'AVS, les
          versements anticipés entraînent une réduction et le différé une augmentation, et
          l'étendue de l'une comme de l'autre <b>ressort du règlement</b>, non de la loi.</p>
        </div>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Rente ou capital</th><td>La prestation de vieillesse est <b>en principe viagère</b> : presque tous les ayants droit bénéficient d'une rente leur vie durant. L'assuré a cependant le droit de retirer <b>au moins un quart</b> de son avoir de vieillesse sous forme de <b>capital</b> ; le reste lui est versé sous forme de rentes <b>réduites en proportion</b>.</td></tr>
          <tr><th>Rente pour enfant</th><td>Les bénéficiaires d'une rente de vieillesse ayant des enfants à charge ont droit à une rente pour <b>chaque enfant</b>, s'élevant à <b>20 % de leur rente de vieillesse</b>. Acquise dans tous les cas jusqu'au <b>18<sup>e</sup> anniversaire</b>, prorogée jusqu'à la fin des études si l'enfant est encore en formation, mais <b>au maximum jusqu'à son 25<sup>e</sup> anniversaire</b>.</td></tr>
        </table></div>
        <p><b>Attention à la différence avec l'AVS</b> : la rente pour enfant vaut
        <b>40 %</b> dans l'AVS, mais seulement <b>20 %</b> dans la PP. Même remarque pour
        les rentes de survivants : 80 % dans l'AVS, 60 % dans la PP.</p>`
    },
    {
      h: "Le montant de la rente de vieillesse : avoir et taux de conversion",
      html: `
        <p>La prévoyance professionnelle finance ses prestations de vieillesse sur le modèle
        des <b>assurances d'épargne</b>. Les bonifications de vieillesse accumulées au fil
        des ans forment l'<b>avoir de vieillesse</b>.</p>
        <p>L'institution inscrit les bonifications annuelles ainsi que le produit de leur
        rendement <b>au taux d'intérêt minimum</b> sur le compte de l'assuré. Le <b>taux
        d'intérêt minimal est fixé par le Conseil fédéral</b>. Le compte est <b>bouclé à
        l'âge de la retraite</b> ; son solde sert de base au calcul de la rente. La
        transformation de l'avoir en rentes s'effectue au moyen du <b>taux de
        conversion</b>, lui aussi prescrit.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année 2027</th><th></th></tr>
          <tr><td>Bonification</td><td>7 / 10 / 15 / 18 % selon l'âge</td></tr>
          <tr><td><b>Taux d'intérêt minimal</b></td><td><b>2,0 %</b></td></tr>
          <tr><td><b>Taux de conversion</b></td><td><b>6,80 %</b> — hommes et femmes</td></tr>
        </table></div>
        <p style="text-align:center"><b>(Avoir de vieillesse + intérêts) × taux de
        conversion = rente de vieillesse annuelle</b></p>
        <div class="keybox"><h4>Exemple : M. Pralong</h4>
          <p>Son compte à la caisse de pension accuse un solde de <b>353 000 fr.</b><br>
          353 000 × 0,068 = <b>24 004 fr.</b> de rente viagère par année.</p>
          <p><i>Le texte du support annonce « un solde de 350 000 », mais le tableau de
          calcul porte 353 000 — et c'est 353 000 qui donne exactement 24 004. Fiez-vous au
          tableau.</i></p>
        </div>
        <div class="keybox"><h4>L'histoire du taux de conversion</h4>
          <p>Il était de <b>7,2 % jusqu'à la fin 2004</b>. L'espérance de vie augmentant, il
          a été décidé de le ramener progressivement à <b>6,8 % d'ici 2014</b>. Dans
          l'intervalle, hommes et femmes se voyaient appliquer un taux différent, en raison
          de l'augmentation simultanée de la rente AVS des femmes. Aujourd'hui il est
          <b>identique</b> pour les deux.</p>
        </div>
        <div class="keybox"><h4>Les couples mariés dans la LPP</h4>
          <p>La LPP traite les couples mariés <b>séparément</b> : chacun accumule son propre
          avoir de vieillesse pendant les années où il exerce une activité lucrative, et sa
          rente est calculée <b>séparément</b> sur la base de cet avoir. Il n'y a donc
          <b>ni splitting ni plafonnement</b> comme dans l'AVS.</p>
          <p>En revanche, la PP connaît le <b>partage de la prévoyance professionnelle en
          cas de divorce</b> : l'avoir de vieillesse accumulé <b>pendant les années de
          mariage</b> est partagé entre les conjoints.</p>
        </div>`
    },
    {
      h: "Les prestations en cas d'incapacité de gain",
      html: `
        <p>Les personnes qui ne sont plus en mesure de gagner leur vie ont droit à une
        <b>rente d'invalidité</b> et éventuellement à une <b>rente d'enfant</b>.</p>
        <p>Comme dans l'AI, l'assuré ne reçoit la rente qu'après un <b>délai d'attente d'un
        an</b>. Les caisses de pension peuvent prévoir dans leur règlement un <b>délai de
        2 ans</b> lorsque l'assurance collective d'indemnités journalières maladie de
        l'employeur couvre son obligation de continuer à payer le salaire pendant cette
        période — à condition que <b>l'employeur paie au minimum 50 % des primes</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Rente d'invalidité</th><td>Elle dépend du <b>degré d'invalidité</b>, calculé <b>exactement comme dans l'AI</b> : 0 % jusqu'à 39 %, 25 % à 40 %, puis +2,5 points par point jusqu'à 47,5 % à 49 %, la rente égale le degré de 50 à 69 %, et 100 % dès 70 %.</td></tr>
          <tr><th>Rente d'enfant</th><td><b>20 % de la rente d'invalidité</b> par enfant à charge, versée jusqu'au <b>18<sup>e</sup> anniversaire</b>, prolongée jusqu'à la fin des études si l'enfant est encore en formation, <b>au maximum jusqu'à 25 ans</b>.</td></tr>
        </table></div>
        <p><b>Le montant.</b> On ne connaît pas, au moment du calcul, l'avoir de vieillesse
        qui sera disponible à la retraite. Il doit donc être <b>extrapolé</b> : la rente
        d'invalidité se calcule à l'aide du <b>taux de conversion</b> sur la base d'un
        <b>avoir de vieillesse prévisionnel</b>.</p>
        <div class="keybox"><h4>Comment se compose l'avoir prévisionnel</h4>
          <ul>
            <li>le <b>solde du compte de vieillesse à la survenance de l'invalidité</b> —
            les bonifications versées jusque-là, <b>y compris les intérêts déjà
            crédités</b> ;</li>
            <li><b>plus</b> les <b>bonifications de vieillesse prévisionnelles</b>,
            extrapolées pour la période après l'invalidité, <b>mais sans les
            intérêts</b>.</li>
          </ul>
          <p>C'est la subtilité du calcul : <b>les intérêts comptent pour le passé, pas pour
          l'avenir</b>. Exemple du support : M. Carlen, atteint de myopathie, se trouve à
          43 ans hors d'état d'exercer une quelconque activité lucrative.</p>
        </div>
        <div class="keybox"><h4>La règle de surindemnisation</h4>
          <p>Les rentes d'invalidité de la PP sont généralement versées <b>en complément</b>
          aux rentes de l'AI. Les prestations de la PP <b>peuvent être réduites si la somme
          des prestations excède 90 % du gain</b> — et seulement <b>si cela est prévu dans
          le règlement</b>. Le règlement de la caisse de pension s'applique. La même règle
          vaut pour les prestations de survivants.</p>
        </div>`
    },
    {
      h: "Les prestations en cas de décès",
      html: `
        <p>Les survivants d'un assuré décédé peuvent prétendre à une rente pour survivants,
        sous réserve de remplir certaines conditions. Par survivants, il faut entendre le
        <b>conjoint du défunt</b> — veuve ou veuf — et ses <b>enfants</b> (orphelins). Les
        <b>partenaires enregistrés sont assimilés aux conjoints mariés</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Rente de viduité<br>ou indemnité en capital</th>
            <td>
              Le conjoint survivant a droit à une rente de veuf ou de veuve s'il remplit
              <b>l'une</b> des deux conditions suivantes :
              <ul>
                <li>avoir <b>au moins un enfant à charge</b> au moment du décès de l'assuré ;</li>
                <li>ou être <b>âgé de plus de 45 ans</b> et avoir <b>au moins 5 ans de mariage</b>.</li>
              </ul>
              La rente se monte à <b>60 %</b> de la rente de vieillesse ou de la rente
              d'invalidité du défunt. Elle est servie <b>à vie ou jusqu'au remariage</b>.<br>
              <b>Lorsque ces conditions ne sont pas remplies</b>, le veuf ou la veuve reçoit
              une <b>indemnité en capital</b> équivalant à <b>trois fois la rente annuelle
              de viduité</b>.
            </td>
          </tr>
          <tr>
            <th>Rente d'orphelin</th>
            <td>
              D'une <b>durée limitée</b> : versée dans tous les cas jusqu'à <b>18 ans
              révolus</b>, prolongée jusqu'à la fin des études mais <b>au maximum jusqu'à
              25 ans révolus</b> si l'enfant est encore en formation. Elle s'élève à
              <b>20 %</b> de la rente de vieillesse ou d'invalidité de l'assuré décédé.
            </td>
          </tr>
        </table></div>
        <div class="keybox"><h4>La PP met veufs et veuves sur pied d'égalité</h4>
          <p>Dans la prévoyance professionnelle, les prestations pour survivants sont
          <b>les mêmes pour les veufs que pour les veuves</b>. C'est une différence avec le
          <b>premier pilier</b>, où la veuve bénéficie d'un meilleur soutien — et c'est
          précisément cette inégalité du 1<sup>er</sup> pilier que la Cour européenne des
          droits de l'homme a jugée inadmissible.</p>
        </div>
        <p><b>Sur quelle rente calcule-t-on ?</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Le défunt…</th><th>Base de calcul</th><th>Conjoint</th><th>Enfants</th></tr>
          <tr><td>…était <b>déjà à la retraite</b></td><td>sa <b>rente de vieillesse</b></td><td><b>60 %</b></td><td><b>20 %</b></td></tr>
          <tr><td>…<b>n'était pas encore</b> à la retraite</td><td>sa <b>rente d'invalidité</b></td><td><b>60 %</b></td><td><b>20 %</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Les deux exemples du support</h4>
          <ul>
            <li><b>M. Artois</b> s'occupe du ménage et de ses enfants de 12 et 15 ans ; son
            épouse, médecin cheffe, travaille à 100 % et meurt à 48 ans. Elle n'était pas à
            la retraite : le calcul se fait sur la <b>rente d'invalidité qu'elle aurait
            touchée</b>. M. Artois reçoit <b>60 %</b>, et chacun des enfants <b>20 %</b>.</li>
            <li><b>M. et Mme Koller</b>, mariés depuis 35 ans. M. Koller, 70 ans, est à la
            retraite. Mme Koller a 58 ans ; leurs enfants ont 30 et 34 ans. Au décès de
            M. Koller, Mme Koller a droit à une rente de veuve — <b>plus de 45 ans et
            mariage de plus de 5 ans</b> — de <b>60 % de la rente de vieillesse</b> de son
            mari. <b>Les enfants ne reçoivent rien</b> : ils avaient plus de 25 ans au
            moment du décès.</li>
          </ul>
        </div>`
    },
    {
      h: "L'attestation de prévoyance",
      html: `
        <p>L'institution de prévoyance est tenue d'envoyer <b>chaque année</b> une
        <b>attestation de prévoyance</b> à l'assuré. Ce document le renseigne sur :</p>
        <ul>
          <li>son <b>salaire coordonné</b> ;</li>
          <li>les <b>prestations</b> auxquelles il aura probablement droit ;</li>
          <li>son <b>avoir de vieillesse</b> ;</li>
          <li>l'<b>organisation et le financement</b> de l'institution de prévoyance.</li>
        </ul>
        <p>Chaque institution a sa propre attestation, mais elles correspondent la plupart
        du temps au modèle suivant :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th colspan="2">Salaire assuré et avoir de vieillesse</th><th>Commentaire</th></tr>
          <tr><td>Salaire annuel AVS</td><td>62 900</td><td></td></tr>
          <tr><td>① Salaire annuel assuré</td><td>37 175</td><td>Salaire annuel AVS <b>moins la déduction de coordination</b></td></tr>
          <tr><td>② Avoir de vieillesse au 1.1.</td><td>37 595</td><td>Solde du compte de vieillesse au jour de référence (bonifications + intérêts)</td></tr>
          <tr><td>③ Capital vieillesse probable <b>avec</b> intérêts</td><td>298 873</td><td>Capital prévisionnel à l'âge de référence — base de l'évaluation des <b>prestations de vieillesse</b></td></tr>
          <tr><td>④ Capital vieillesse prévisionnel <b>sans</b> intérêts</td><td>194 351</td><td>Base du calcul des prestations d'<b>invalidité</b> et de <b>survivants</b></td></tr>
          <tr><th colspan="3">⑤ Prestations</th></tr>
          <tr><td>En cas de retraite — rente de vieillesse</td><td>20 323</td><td rowspan="6">Les prestations d'invalidité et pour survivants sont calculées sur le <b>capital prévisionnel</b>. Tout changement de conditions (augmentation ou diminution de salaire) modifie les prestations. Si la caisse verse des prestations <b>surobligatoires</b>, celles-ci doivent être <b>mentionnées à part</b>.</td></tr>
          <tr><td>— rente pour enfant de retraité</td><td>4 065</td></tr>
          <tr><td>En cas de décès — rente de conjoint / partenaire</td><td>7 930</td></tr>
          <tr><td>— rente d'orphelin</td><td>2 643</td></tr>
          <tr><td>En cas d'invalidité — rente entière</td><td>13 216</td></tr>
          <tr><td>— rente pour enfant d'invalide</td><td>2 643</td></tr>
          <tr><th colspan="3">⑥ Financement</th></tr>
          <tr><td>Cotisations d'épargne annuelles</td><td>3 970</td><td rowspan="4">Ces données renseignent le travailleur sur le montant des cotisations versées et sur leur <b>affectation</b></td></tr>
          <tr><td>Prime de risque annuelle</td><td>1 350</td></tr>
          <tr><td><b>Total</b></td><td><b>5 320</b></td></tr>
          <tr><td>Dont à la charge de l'employé</td><td>2 660</td></tr>
          <tr><th colspan="3">⑦ Autres</th></tr>
          <tr><td>Éventuel retrait anticipé pour acquisition du logement</td><td>37 595</td><td rowspan="2">Les deux possibilités de retrait anticipé et le montant du rachat <b>doivent être indiqués</b></td></tr>
          <tr><td>Rachat éventuel</td><td>74 382</td></tr>
        </table></div>
        <div class="keybox"><h4>Lire une attestation : les rapports se vérifient</h4>
          <ul>
            <li>Rente pour enfant ÷ rente de vieillesse : 4 065 ÷ 20 323 = <b>20 %</b> ✓</li>
            <li>Rente d'orphelin ÷ rente d'invalidité : 2 643 ÷ 13 216 = <b>20 %</b> ✓</li>
            <li>Rente de conjoint ÷ rente d'invalidité : 7 930 ÷ 13 216 = <b>60 %</b> ✓</li>
            <li>Part de l'employé ÷ total : 2 660 ÷ 5 320 = <b>la moitié exactement</b> ✓</li>
          </ul>
          <p>Un modèle intérieurement cohérent : si un chiffre ne tombe pas sur ces
          rapports, c'est qu'il y a du <b>surobligatoire</b>.</p>
          <p><i>Noter que ce modèle est générique et n'est pas actualisé à 2027 : 62 900
          − 37 175 donne une déduction de coordination de 25 725 fr., soit celle d'une année
          antérieure. Ce sont les rapports qui comptent ici, pas les montants.</i></p>
        </div>`
    },
    {
      h: "Primauté des cotisations et primauté des prestations",
      html: `
        <p>Tout ce qui précède repose sur le principe de la <b>primauté des
        cotisations</b>. <b>Presque toutes les caisses de pension</b> ont adopté ce système
        — ce qui n'empêche pas certaines d'être organisées en primauté de prestations,
        devenue rare.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Primauté des <b>cotisations</b></th><th>Primauté des <b>prestations</b></th></tr>
          <tr><td><b>Ce qui est fixé en premier</b></td><td>Les <b>cotisations</b></td><td>Les <b>prestations</b></td></tr>
          <tr><td><b>Ce qui en découle</b></td><td>Les prestations dépendent de l'<b>avoir accumulé</b> au cours de la vie active</td><td>Les cotisations sont déterminées de manière à <b>pouvoir financer</b> les prestations promises</td></tr>
          <tr><td><b>Mécanisme</b></td><td>L'avoir est formé du total des bonifications augmentées des intérêts. À la retraite, le <b>compte de vieillesse est bouclé</b> et son solde <b>sert à calculer la rente</b>.</td><td>Le montant de la prestation est <b>garanti à l'avance</b></td></tr>
          <tr><td><b>Pour l'employé</b></td><td>Incertitude sur le montant final</td><td><b>Avantage sécuritaire</b> : il sait ce qu'il touchera</td></tr>
        </table></div>
        <div class="keybox"><h4>Pourquoi la primauté des prestations a presque disparu</h4>
          <p>Les problèmes se rencontrent <b>dans la pratique</b>.</p>
          <ul>
            <li>Une <b>augmentation de salaire</b> entraîne automatiquement celle de la
            prestation. Comment financer une prestation majorée avec des cotisations
            déterminées pour un salaire inférieur ? Il en résulte un <b>« trou » dans le
            financement</b>, qui ne peut être comblé que par une <b>augmentation des
            cotisations</b> ou par un <b>rachat</b>.</li>
            <li>Même problème lors d'un <b>changement de caisse</b> : si la prestation de
            libre passage ne suffit pas à financer les prestations de la nouvelle
            institution, il y a un <b>déficit</b> qui peut atteindre des milliers de
            francs.</li>
          </ul>
          <p>Pour ces raisons, la plupart des institutions ont adopté la primauté des
          cotisations.</p>
        </div>`
    },
    {
      h: "Le financement de la PP : la capitalisation",
      html: `
        <p>La PP est financée selon le <b>système de la capitalisation</b> — et non de la
        répartition comme l'AVS, l'AI, l'AC et les APG. C'est la différence structurelle la
        plus importante entre le 1<sup>er</sup> et le 2<sup>e</sup> pilier.</p>
        <ul>
          <li>Les institutions de prévoyance constituent un <b>capital de couverture</b>
          pour <b>chaque assuré</b>. Il doit être assez élevé pour garantir le financement
          des prestations de vieillesse, survivants et invalidité.</li>
          <li>Ce capital est formé des <b>cotisations versées à parts égales par les assurés
          et les employeurs</b>, complétées par le <b>rendement du capital</b> — intérêts et
          intérêts composés de l'avoir existant.</li>
        </ul>
        <p>La faillite d'une caisse de pension aurait des conséquences dramatiques :
        les bénéficiaires ne recevraient plus de rentes et les salariés actifs perdraient
        l'avoir de vieillesse déjà accumulé. La LPP a prévu <b>quatre garde-fous</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Surveillance</th><td>Les caisses de pension sont soumises à une surveillance <b>cantonale ou fédérale</b>.</td></tr>
          <tr><th>Organe de contrôle</th><td>Il doit examiner <b>chaque année</b> la gestion et le placement de la fortune.</td></tr>
          <tr><th>Expert agréé</th><td>Un <b>expert agréé</b> en matière de prévoyance professionnelle vérifie <b>régulièrement</b> si le règlement des caisses est conforme aux dispositions légales et si elles offrent en tout temps la garantie de remplir leurs engagements. Il établit un <b>rapport écrit</b>.</td></tr>
          <tr><th>Fonds de garantie</th><td>Les institutions y sont <b>obligatoirement affiliées</b> et doivent contribuer chaque année à son financement. Il sert avant tout à <b>protéger les assurés d'une éventuelle faillite</b> de leur caisse.</td></tr>
        </table></div>`
    },
    {
      h: "Les problèmes de financement de la PP et les réformes rejetées",
      html: `
        <p>Comme l'AVS, la PP a des problèmes de financement, dus en grande partie au fait
        que <b>nous vivons de plus en plus longtemps</b>.</p>
        <p>Une mesure préventive a déjà été prise : le <b>taux de conversion a été abaissé
        de 7,2 % à 6,8 %</b>. Cette diminution permet de répartir l'avoir de vieillesse sur
        un plus grand nombre d'années, de façon à couvrir l'allongement de l'espérance de
        vie. <b>En contrepartie, la déduction de coordination a été réduite</b>, ce qui a
        augmenté le salaire coordonné et donc l'avoir de vieillesse. Ce double mouvement a
        permis d'<b>éviter une baisse sensible des futures rentes</b>.</p>
        <p>Mais le taux de 6,8 % actuellement en vigueur dans le régime obligatoire reste
        <b>beaucoup trop élevé</b>, et un environnement difficile pour les investissements
        financiers s'y est ajouté. Trois tentatives de réforme ont échoué :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Date</th><th>Projet</th><th>Contenu</th><th>Issue</th></tr>
          <tr><td><b>7 mars 2010</b></td><td>Réduction du taux de conversion</td><td>De <b>6,8 à 6,4 %</b> d'ici 2016</td><td><b>Rejeté</b> par le peuple</td></tr>
          <tr><td><b>24 septembre 2017</b></td><td><b>Prévoyance vieillesse 2020</b></td><td>Réduction du taux de conversion de <b>6,8 à 6 %</b>, entre autres</td><td><b>Rejeté</b> par le peuple</td></tr>
          <tr><td><b>22 septembre 2024</b></td><td><b>Réforme LPP</b>, adoptée par le Parlement le 17 mars 2023</td><td>Abaissement du taux de conversion, renforcement du processus d'épargne, supplément de rente pour la génération transitoire</td><td><b>Rejetée</b> par le peuple après un référendum lancé avec succès</td></tr>
        </table></div>
        <p>L'une des raisons invoquées pour expliquer le refus de 2017 était que réformer
        l'AVS et la prévoyance professionnelle <b>dans un seul et même projet</b> était
        trop complexe. L'objection a été prise en compte : on met désormais en œuvre les
        mesures nécessaires aux deux piliers <b>au moyen de deux propositions
        distinctes</b> — c'est ainsi qu'AVS 21 a pu passer en 2022.</p>
        <p>La réforme LPP de 2024 visait à <b>renforcer le financement du 2<sup>e</sup>
        pilier</b>, à <b>maintenir globalement le niveau des rentes</b> et à <b>améliorer la
        couverture des personnes à temps partiel, principalement les femmes</b>. Son rejet
        laisse la nécessité d'une réforme intacte : <b>le Conseil fédéral a la
        responsabilité d'élaborer une nouvelle proposition</b>.</p>
        <div class="keybox"><h4>À retenir pour l'examen</h4>
          <p>Le taux de conversion minimal reste <b>6,8 %</b>. Toute question qui suppose
          qu'il a été abaissé depuis est fausse : <b>les trois tentatives ont échoué en
          votation populaire</b>.</p>
        </div>`
    },
    {
      h: "Libre passage et encouragement à la propriété du logement",
      html: `
        <p><b>Le libre passage.</b> La protection d'assurance s'éteint avec la cessation des
        rapports de travail : le salarié qui quitte son emploi quitte aussi l'institution de
        prévoyance de son employeur. Il a droit à l'avoir de vieillesse qu'il y a accumulé —
        mais cet avoir lui est remboursé <b>non pas en espèces</b>, sous la forme d'une
        <b>prestation de sortie</b>. C'est ce qu'on appelle le <b>libre passage</b>, et cet
        argent doit obligatoirement être <b>affecté à la prévoyance</b>.</p>
        <ul>
          <li>Si l'assuré <b>reprend tout de suite un autre travail</b>, la prestation de
          sortie est transférée à la caisse de pension du nouvel employeur.</li>
          <li>S'il <b>reste sans emploi</b>, elle doit être placée sur une <b>police de
          libre passage</b> (auprès d'une assurance) ou sur un <b>compte de libre
          passage</b> (auprès d'une banque).</li>
        </ul>
        <div class="keybox"><h4>Les trois seuls cas de versement en espèces</h4>
          <p>Le versement en espèces de la prestation de sortie avant l'âge ordinaire de la
          retraite n'est autorisé que dans de rares cas :</p>
          <ul>
            <li>lorsque l'assuré <b>quitte définitivement la Suisse</b> pour un pays
            <b>hors UE / AELE</b> — l'AELE comprenant le Liechtenstein, l'Islande et la
            Norvège ;</li>
            <li>lorsqu'il <b>s'engage dans une activité lucrative indépendante</b> ;</li>
            <li>lorsque la <b>prestation de sortie est peu élevée</b> : le paiement comptant
            est possible lorsqu'elle est <b>inférieure au montant des cotisations annuelles</b>
            de l'assuré.</li>
          </ul>
        </div>
        <p><b>L'encouragement à la propriété du logement.</b> La loi permet aux assurés
        d'utiliser une partie de leurs fonds de prévoyance pour financer l'<b>acquisition ou
        la construction de leur propre logement</b>. <b>Jusqu'à 50 ans, l'assuré peut
        retirer tout son avoir de vieillesse</b> ; par la suite, les retraits sont soumis à
        des <b>restrictions</b>.</p>`
    },
    {
      h: "Travailleurs âgés, fonds de garantie et institution supplétive",
      html: `
        <p><b>Deux mesures en faveur des travailleurs âgés</b>, destinées à encourager leur
        participation au marché du travail et à favoriser leur maintien :</p>
        <ul>
          <li>les personnes qui, <b>à partir de 58 ans</b>, réduisent leur taux d'activité —
          avec une diminution de salaire de <b>50 % au maximum</b> — peuvent <b>maintenir
          leur salaire assuré au même niveau</b> que précédemment ;</li>
          <li>les personnes qui souhaitent poursuivre leur activité <b>après l'âge ordinaire
          de la retraite</b> peuvent continuer de cotiser auprès de leur institution de
          prévoyance <b>jusqu'à 70 ans</b>.</li>
        </ul>
        <p>Il existe par ailleurs, dans le cadre de la LPP, <b>deux piliers particuliers</b>
        de la prévoyance professionnelle : le <b>fonds de garantie LPP</b> et
        l'<b>institution supplétive LPP</b>. Les deux sont des <b>fondations</b>, assument
        des <b>tâches spéciales</b>, sont en outre <b>considérées comme des autorités</b>,
        et sont gérées de manière <b>paritaire</b>.</p>
        <p><b>Le fonds de garantie.</b> Toutes les institutions de prévoyance lui sont
        affiliées et versent à ce titre des cotisations. Parmi ses tâches principales :
        <b>verser des subsides aux institutions dont la structure d'âge est défavorable</b>
        — autrement dit celles qui vieillissent et dont les bonifications de 18 % pèsent
        lourd — et <b>protéger les assurés en cas d'insolvabilité</b> de leur caisse.</p>`
    }
,
    {
      h: "Fonds de garantie et institution supplétive : les quatre tâches de chacun",
      html: `
        <p>Les deux fondations se ressemblent par leur statut — <b>fondations</b>, tâches
        spéciales, <b>considérées comme des autorités</b>, gérées <b>paritairement</b> —
        mais pas du tout par leur rôle. Le fonds de garantie <b>paie</b> ; l'institution
        supplétive <b>exécute</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Fonds de garantie LPP — <i>www.sfbvg.ch</i></th></tr>
          <tr><td>Toutes les institutions de prévoyance lui sont affiliées et versent à ce titre des cotisations. Ses <b>quatre tâches principales</b> :
            <ul>
              <li>verser des <b>subsides</b> aux institutions dont la <b>structure d'âge est défavorable</b> (vieillissement) ;</li>
              <li><b>garantir les prestations légales — et parfois celles allant au-delà</b> — dues par des institutions de prévoyance <b>ou des employeurs devenus insolvables</b> : c'est la couverture en cas d'insolvabilité ;</li>
              <li>faire office de <b>« Centrale du 2<sup>e</sup> pilier »</b>, qui traite la problématique des <b>avoirs oubliés</b> et gère les registres de personnes correspondants ;</li>
              <li>dans le cadre des <b>conventions bilatérales avec l'UE</b>, servir d'<b>organisme de liaison</b> dans le domaine de la prévoyance professionnelle : il garantit la coordination avec les États membres de l'UE et de l'AELE.</li>
            </ul>
          </td></tr>
        </table></div>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Institution supplétive LPP — <i>www.chaeis.net/fr</i></th></tr>
          <tr><td>Cette fondation est chargée de <b>tâches d'exécution ordinaires</b> ainsi que de <b>tâches particulières relevant du droit public</b> :
            <ul>
              <li>appliquer la prévoyance professionnelle pour les <b>assurés à titre facultatif</b> et pour les <b>entreprises affiliées à titre obligatoire</b> — celles qui n'ont pas choisi de caisse et y sont rattachées d'office ;</li>
              <li>appliquer la prévoyance professionnelle pour les <b>chômeurs</b> ;</li>
              <li>gérer les <b>comptes de libre passage</b> pour les prestations de libre passage <b>non transférables</b> ;</li>
              <li><b>contrôler la réaffiliation</b> à une institution de prévoyance en cas de dissolution de l'affiliation existante.</li>
            </ul>
          </td></tr>
        </table></div>
        <div class="keybox"><h4>Comment les distinguer en une phrase</h4>
          <p>Le <b>fonds de garantie</b> est le filet financier : il paie quand une caisse
          ou un employeur fait défaut, et il retrouve les avoirs oubliés. L'<b>institution
          supplétive</b> est la caisse de dernier recours : elle assure ceux que personne
          d'autre n'assure — indépendants volontaires, employeurs sans caisse, chômeurs,
          avoirs sans destinataire.</p>
        </div>`
    },
    {
      h: "Récapitulation du 2e pilier — et une contradiction du support",
      html: `
        <p>La récapitulation reprend l'essentiel et ajoute trois précisions utiles :</p>
        <ul>
          <li><b>Libre passage</b> : lorsque l'assuré reste sans emploi et place sa
          prestation sur une police ou un compte de libre passage, <b>dès qu'il retrouve un
          emploi, l'argent est versé à l'institution de prévoyance du nouvel
          employeur</b>. Le compte de libre passage n'est qu'une étape.</li>
          <li><b>Fonds de garantie</b> : les caisses ont l'obligation de s'y affilier, et il
          <b>suppléera à leurs engagements en cas de faillite</b>.</li>
          <li><b>Primauté des prestations</b> : ce système <b>exige des rachats d'années de
          cotisations</b> lorsque, par exemple, le salaire augmente. C'est la formulation la
          plus claire du « trou » décrit plus haut.</li>
          <li><b>Rente d'enfant d'invalide</b> : versée pour chaque enfant de moins de
          18 ans, ou jusqu'à la fin de leur <b>première</b> formation, au maximum jusqu'à
          25 ans.</li>
        </ul>
        <div class="keybox"><h4>Attention : la récapitulation contredit le corps de la leçon</h4>
          <p>Sur la rente d'invalidité, la récapitulation écrit que « l'assuré peut recevoir
          <b>un quart de rente, une demi-rente, trois quarts de rente ou une rente
          complète</b> suivant l'intensité de l'atteinte à sa santé ».</p>
          <p>C'est le <b>système d'avant 2022</b>, par paliers. Le corps de la même leçon
          décrit pourtant le <b>système de rentes linéaire</b>, en vigueur depuis le
          <b>1<sup>er</sup> janvier 2022</b>, où la rente suit le degré d'invalidité point
          par point : 25 % à 40 %, puis + 2,5 points par point jusqu'à 47,5 % à 49 %, la
          rente égale le degré de 50 à 69 %, et 100 % dès 70 %.</p>
          <p><b>C'est le système linéaire qui est en vigueur.</b> La récapitulation n'a pas
          été mise à jour. Si une question vous propose « un quart / une demie / trois
          quarts / entière », méfiez-vous : c'est la formulation de l'ancien droit, qui ne
          subsiste que pour les rentes en cours soumises aux dispositions transitoires.</p>
        </div>`
    }
,
    {
      h: "L'assurance surobligatoire : où s'arrête la LPP",
      html: `
        <p>La prévoyance professionnelle vieillesse, survivants et invalidité obligatoire
        ne prescrit que des <b>prestations minimales</b> — c'est le <b>régime obligatoire
        LPP</b>. Un grand nombre d'institutions de prévoyance étendent leurs prestations
        au-delà de ce minimum légal : c'est l'<b>assurance surobligatoire</b>, ou <b>régime
        surobligatoire</b>. On désigne par ce terme <b>toute extension du minimum
        légal</b>.</p>
        <div class="keybox"><h4>La règle centrale</h4>
          <p>Les dispositions légales relatives aux <b>bonifications de vieillesse</b>, au
          <b>taux d'intérêt minimal</b> et au <b>taux de conversion</b> <b>ne sont pas
          applicables à l'assurance surobligatoire</b>. Le régime surobligatoire offre
          beaucoup plus de liberté — et c'est exactement ce qui le rend moins protecteur.</p>
        </div>
        <p>La frontière ne passe pas entre deux contrats mais <b>à l'intérieur du
        salaire</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Partie du salaire</th><th>Régime</th><th>Conséquence</th></tr>
          <tr><td>Le <b>salaire coordonné</b></td><td><b>Assurance obligatoire</b></td><td>Les règles sur les bonifications de vieillesse, le taux d'intérêt minimum et le taux de conversion <b>doivent être respectées</b></td></tr>
          <tr><td>La partie <b>inférieure au seuil d'entrée</b><br>et celle <b>supérieure au salaire maximum LPP</b></td><td><b>Assurance surobligatoire</b></td><td>Les dispositions réglementaires <b>ne sont pas soumises à la LPP</b> : bonifications, taux d'intérêt minimal et taux de conversion peuvent être <b>régis par d'autres règles</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Exemple : l'entreprise XY</h4>
          <p>Sa caisse de pension prévoit des prestations de vieillesse plus favorables que
          le régime obligatoire : son règlement couvre <b>l'entier du salaire</b> et non
          seulement le salaire coordonné. Les cotisations sont naturellement plus élevées,
          mais elles augmentent aussi les bonifications de vieillesse et, par voie de
          conséquence, les rentes des collaborateurs.</p>
        </div>`
    },
    {
      h: "Les quatre extensions surobligatoires les plus répandues",
      html: `
        <p>Une entreprise décide <b>librement</b> d'accorder des prestations plus
        favorables, et à quelles conditions. L'étendue de la protection supplémentaire et
        les cotisations à verser pour la garantir sont définies dans le <b>règlement de la
        caisse de pension</b> — ces dispositions sont <b>déterminantes</b>. Les quatre
        modalités ci-dessous peuvent bien entendu être <b>combinées</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Extension des prestations pour survivants</th>
            <td>Une <b>rente de viduité et / ou pour orphelin d'un montant supérieur</b> à
            celui du régime obligatoire. Cette amélioration aide surtout les <b>jeunes</b>,
            dont la rente de survivant est faible : leur période de cotisations productrice
            d'intérêts est brève et leur salaire n'est en général pas très élevé non plus.<br>
            Au lieu d'augmenter la rente, le règlement peut prévoir le versement d'un
            <b>capital décès</b>, en plus de la rente de viduité et de la rente pour
            enfant, pour aider les survivants à faire face à leur nouvelle situation
            financière.</td>
          </tr>
          <tr>
            <th>Extension du cercle des ayants droit aux prestations pour survivants</th>
            <td>L'institution peut par exemple :
              <ul>
                <li>définir de manière <b>plus généreuse</b> le droit à la rente de conjoint ;</li>
                <li>inclure les personnes <b>à l'entretien desquelles le défunt subvenait en grande partie</b> ;</li>
                <li>inclure les <b>partenaires des personnes vivant en union libre</b>, <b>même s'ils sont de même sexe</b>. L'union doit au moins avoir duré <b>5 ans</b>.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>Extension des rentes d'invalidité</th>
            <td>Modalités <b>analogues</b> à celles des rentes de survivants. Cette
            protection supplémentaire profite elle aussi surtout aux <b>jeunes
            travailleurs</b>.</td>
          </tr>
          <tr>
            <th>Extension des prestations de vieillesse</th>
            <td>Il s'agit avant tout d'assurer <b>plus que le salaire coordonné</b> : plus
            l'avoir de vieillesse est important, plus la rente est confortable à la
            retraite. Le règlement peut assurer les salaires <b>inférieurs au seuil
            d'entrée</b> ou la partie <b>supérieure au salaire maximum LPP</b>.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Le plafond du surobligatoire : 10 × le plafond LPP</h4>
          <p>La liberté a une limite. Le <b>salaire maximal assurable dans le régime
          surobligatoire</b> correspond à <b>10 × le plafond LPP</b>, soit
          <b>921 600 fr. en 2027</b> (10 × 92 160). Tout ce qui dépasse ce montant <b>ne
          peut plus être couvert par la prévoyance du personnel</b> — ni dans
          l'obligatoire, ni dans le surobligatoire.</p>
        </div>`
    },
    {
      h: "Caisse enveloppante ou splitting",
      html: `
        <p>L'entreprise qui veut assurer davantage que le minimum légal a le choix entre
        <b>deux organisations</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Caisse enveloppante</th><th>Solution « splitting »</th></tr>
          <tr><td><b>Principe</b></td><td>Minimum LPP et prestations surobligatoires <b>réunis dans un seul contrat</b>. Le surobligatoire <b>enveloppe</b> le minimum légal.</td><td>Minimum légal et prestations surobligatoires <b>assurés séparément</b>.</td></tr>
          <tr><td><b>Ce que reçoit l'assuré</b></td><td><b>Une</b> attestation de prévoyance et <b>un</b> règlement</td><td><b>Deux</b> attestations et <b>deux</b> règlements</td></tr>
          <tr><td><b>Quand on la choisit</b></td><td>Lorsque l'entreprise octroie le surobligatoire à <b>l'ensemble de son personnel</b></td><td>Lorsque l'entreprise n'étend la couverture qu'à <b>une catégorie de travailleurs</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Pourquoi « assurance des cadres » et « assurance Bel-étage »</h4>
          <p>Dans la solution splitting, la catégorie privilégiée est, dans la plupart des
          cas, celle des <b>cadres</b>. C'est pourquoi le surobligatoire organisé de cette
          façon s'appelle aussi <b>« assurance des cadres »</b> ou <b>« assurance
          Bel-étage »</b> — l'image de l'étage noble ajouté au-dessus du socle légal.</p>
          <p>Le moyen mnémotechnique le plus sûr : <b>une attestation = enveloppante ;
          deux attestations = splitting</b>.</p>
        </div>`
    },
    {
      h: "Récapitulation du surobligatoire",
      html: `
        <p>Les prestations surobligatoires et les conditions de leur obtention — en
        particulier les <b>cotisations</b> — doivent être définies dans le <b>règlement</b>
        de l'institution de prévoyance.</p>
        <div class="keybox"><h4>La phrase à retenir, et sa portée</h4>
          <p>« Le surobligatoire <b>n'est en principe pas soumis aux dispositions de la
          LPP, car la LCA est ici déterminante</b>. » C'est la raison de fond pour laquelle
          le taux de conversion de 6,8 %, le taux d'intérêt minimal et le barème des
          bonifications <b>ne s'y appliquent pas</b> : on quitte le droit des assurances
          sociales pour revenir au droit du contrat d'assurance.</p>
          <p>Conséquence pratique de conseil : une caisse peut parfaitement appliquer un
          taux de conversion plus bas sur la part surobligatoire. C'est le mécanisme du
          <b>taux de conversion enveloppant</b>, et c'est pourquoi lire le <b>règlement</b>
          compte plus que connaître la loi dès qu'on sort du minimum.</p>
        </div>
        <p>Les solutions surobligatoires portent le plus souvent sur :</p>
        <ul>
          <li>la <b>libération du paiement des cotisations</b> en cas de maladie et
          d'accident ;</li>
          <li>l'<b>amélioration des prestations pour survivants</b> — rentes plus élevées
          et / ou capital décès ;</li>
          <li>l'<b>extension du cercle des ayants droit</b> aux prestations pour
          survivants — inclusion des personnes vivant en union libre ou des partenaires de
          même sexe ;</li>
          <li>l'<b>amélioration de la rente d'invalidité</b> ;</li>
          <li>l'<b>extension des prestations de vieillesse</b>, en particulier la couverture
          des salaires ou parties de salaire <b>non soumis au régime obligatoire</b>.</li>
        </ul>
        <p>Et l'assurance surobligatoire a le choix entre deux organisations :
        l'<b>assurance enveloppante</b> et le <b>splitting</b>.</p>`
    }
  ]);

  /* ═══════════════════════════════════════════════════════════
     c5 — Assurance-accidents LAA
     ═══════════════════════════════════════════════════════════ */
  put('c5', [
    {
      h: "Le cercle des personnes assurées à la LAA",
      html: `
        <p><b>Sont soumises à l'assurance obligatoire</b> deux catégories de personnes :</p>
        <ul>
          <li>les <b>travailleurs dépendants (salariés) travaillant en Suisse</b> — y compris
          les travailleurs à domicile, les apprentis, les stagiaires, les volontaires ;</li>
          <li>les <b>demandeurs d'emploi</b> (chômeurs), aussi longtemps qu'ils reçoivent
          des indemnités journalières de l'assurance chômage.</li>
        </ul>
        <p>À partir du <b>1<sup>er</sup> janvier 2022</b>, l'assurance accidents
        obligatoire selon la LAA doit en outre être étendue aux personnes qui participent à
        des <b>mesures d'assurance AI</b> dans une institution ou un atelier selon
        l'<b>art. 27 al. 1 LAI</b>, ou dans une entreprise, pour autant qu'elles soient dans
        une <b>relation similaire à un contrat de travail</b>. <b>La prime est payée par
        l'AI.</b></p>
        <div class="keybox"><h4>Attention : contrairement à la PP…</h4>
          <p><b>La LAA ne fixe pas de seuil d'entrée, ni pour le salaire ni pour
          l'âge.</b> Pas de 23 040 fr., pas de 17 ans, pas de 24 ans. Quiconque est salarié
          est assuré, quel que soit son salaire et quel que soit son âge. C'est la
          différence la plus simple à retenir entre les deux régimes du 2<sup>e</sup>
          pilier.</p>
        </div>
        <p><b>Ne sont pas soumis</b> à l'assurance obligatoire les <b>travailleurs
        indépendants</b> et les <b>personnes sans activité lucrative</b> — étudiants,
        retraités, femmes ou hommes au foyer. Ces catégories doivent <b>inclure le risque
        accidents dans la couverture de leur assurance maladie obligatoire selon la
        LAMal</b> : ainsi, les frais de soins et de guérison en cas d'accident leur seront
        au moins remboursés.</p>
        <p>Les <b>indépendants</b> ont la possibilité de s'assurer <b>volontairement</b> à
        l'assurance accidents obligatoire selon la LAA s'ils <b>résident et travaillent en
        Suisse</b>.</p>`
    },
    {
      h: "AP, MP, ANP : trois notions et des couvertures inégales",
      html: `
        <p>L'assurance accidents couvre les conséquences économiques des <b>accidents
        professionnels (AP)</b> et des <b>accidents non professionnels (ANP)</b>. Les
        <b>maladies professionnelles (MP)</b> sont également assurées.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Notion</th><th>Définition légale</th></tr>
          <tr><td><b>Accident professionnel (AP)</b></td><td>Il survient pendant que l'assuré <b>exécute des travaux sur ordre et pour le compte de son employeur</b>. Il peut tout aussi bien se produire <b>dans l'entreprise qu'à l'extérieur</b> — sur un chantier, lors d'une visite chez un client.</td></tr>
          <tr><td><b>Maladie professionnelle (MP)</b></td><td>Elle est <b>liée à l'exercice de l'activité professionnelle</b>. Les maladies de ce type sont dues <b>exclusivement ou de manière prépondérante</b> à la nature du travail — par exemple le contact avec des substances nocives.</td></tr>
          <tr><td><b>Accident non professionnel (ANP)</b></td><td>Il se produit <b>en dehors de l'activité professionnelle</b>, autrement dit dans la <b>sphère privée</b> de l'assuré : loisirs, sport, excursions en voiture.</td></tr>
        </table></div>
        <div class="keybox"><h4>Les trois exemples du support</h4>
          <ul>
            <li><b>AP</b> — M. Prince travaille au dépôt des pièces de rechange d'un
            constructeur d'automobiles. En préparant une commande, il laisse tomber une
            lourde pièce de moteur sur son pied droit.</li>
            <li><b>MP</b> — M. Cardis est meunier. Ses douleurs aux poumons sont dues à la
            poussière de farine accumulée dans ses bronches depuis des années.</li>
            <li><b>ANP</b> — Mme Riond fait un accident de moto pendant ses vacances.</li>
          </ul>
        </div>
        <p><b>Tous les assurés ne sont pas couverts de la même manière</b>, et c'est
        l'horaire hebdomadaire qui décide :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Qui</th><th>AP</th><th>MP</th><th>ANP</th></tr>
          <tr><td>Horaire hebdomadaire de <b>8 heures et plus</b> auprès du même employeur</td><td><b>oui</b></td><td><b>oui</b></td><td><b>oui</b></td></tr>
          <tr><td>Horaire hebdomadaire de <b>moins de 8 heures</b> auprès du même employeur</td><td><b>oui</b></td><td><b>oui</b></td><td><b>non</b></td></tr>
          <tr><td>Demandeurs d'emploi touchant des indemnités journalières de l'AC</td><td>—</td><td>—</td><td><b>oui</b></td></tr>
        </table></div>`
    },
    {
      h: "Le chemin du travail : AP ou ANP selon l'horaire",
      html: `
        <p>C'est l'une des subtilités les plus régulièrement testées, parce que la même
        situation reçoit <b>deux qualifications opposées</b> selon le nombre d'heures.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Assuré</th><th>Accident sur le chemin du travail</th></tr>
          <tr>
            <td>Couvert <b>uniquement contre les AP et les MP</b><br><i>(moins de 8 heures par semaine)</i></td>
            <td>Les accidents qui surviennent sur le chemin qu'emprunte <b>normalement</b>
            le travailleur pour se rendre à son travail sont <b>assimilés à des accidents
            professionnels (AP)</b>.</td>
          </tr>
          <tr>
            <td>Couvert contre les <b>AP, les MP et les ANP</b><br><i>(8 heures et plus)</i></td>
            <td>Sont réputés <b>accidents professionnels</b> ceux qui se produisent <b>sur
            le lieu du travail</b>. Sont considérés comme <b>accidents non
            professionnels</b> ceux qui se produisent <b>sur le chemin</b> que doit
            emprunter l'assuré pour se rendre à son travail, ou dans sa <b>sphère
            privée</b>.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>La logique derrière le paradoxe</h4>
          <p>Le travailleur à temps très partiel n'a <b>pas</b> de couverture ANP : si le
          trajet n'était pas assimilé à un AP, il ne serait couvert nulle part. Le
          travailleur à 8 heures et plus, lui, est couvert dans les deux cas — la
          qualification ne change donc que la <b>branche</b> qui paie, et surtout
          <b>qui paie la prime</b> : l'employeur seul pour les AP, le travailleur pouvant
          être mis à contribution pour les ANP.</p>
        </div>`
    },
    {
      h: "Début et fin de l'assurance LAA",
      html: `
        <p>Comme dans la PP, le régime obligatoire est <b>lié aux rapports de travail</b>.</p>
        <p><b>Début.</b> L'assurance débute <b>le jour où débute le rapport de travail</b>
        — même si le premier jour du mois est un dimanche — ou dès que naît le <b>droit au
        salaire</b>, mais <b>en tout cas dès le moment où le travailleur prend le chemin
        pour se rendre au travail</b>.</p>
        <div class="keybox"><h4>Deux exemples qui montrent la nuance</h4>
          <ul>
            <li><b>Mme Valois</b> travaillera 3 jours par semaine, assurée contre les
            risques professionnels <b>et</b> non professionnels, et doit commencer le
            1<sup>er</sup> septembre. L'assurance débute le <b>1<sup>er</sup>
            septembre</b>, même si elle commence à travailler plus tard parce que c'est un
            jour de fête ou qu'elle est malade. <i>Si elle commence le 9 août à la demande
            de son employeur, l'assurance débute le 9 août, parce que le début du rapport
            de travail a changé.</i></li>
            <li><b>M. Janton</b> travaille deux après-midis par semaine de 3 heures, soit
            <b>6 heures par semaine</b> : il n'est couvert que contre les AP et les MP.
            L'assurance débute le 1<sup>er</sup> juin <b>dès qu'il se met en route</b> pour
            se rendre à son travail. S'il commence plus tard à cause d'une maladie, il
            <b>n'est pas assuré</b> — et un accident à la maison serait qualifié d'accident
            <b>non professionnel</b>, donc non couvert pour lui.</li>
          </ul>
        </div>
        <p><b>Fin.</b> Elle est réglée <b>différemment</b> selon le risque.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Maladies et accidents <b>professionnels</b></th>
            <td>La protection s'éteint normalement avec la <b>cessation des rapports de
            travail</b> — échéance du délai de licenciement ou date de dissolution prévue
            par le contrat.<br>Elle est <b>maintenue</b> malgré la cessation lorsque
            l'assuré <b>continue à avoir droit à des indemnités journalières</b> (AA, AI,
            APG…), aussi longtemps qu'il y aura droit, <b>si elles correspondent au moins à
            la moitié de son salaire</b>.</td>
          </tr>
          <tr>
            <th>Accidents <b>non professionnels</b></th>
            <td>L'assurance s'éteint <b>31 jours après</b> la fin des rapports de travail
            ou du droit aux indemnités journalières. On parle de <b>couverture d'assurance
            temporaire</b>. Si l'assuré recommence à travailler avant l'expiration de ces
            31 jours, il est <b>immédiatement couvert</b> par l'assurance de son nouvel
            employeur.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Exemple : M. Brun</h4>
          <p>Il travaille à plein temps et donne son congé le 20 avril. Son contrat prévoit
          un délai de résiliation de trois mois : son engagement prend fin le
          <b>31 juillet</b>.</p>
          <ul>
            <li>L'assurance <b>maladies et accidents professionnels</b> s'éteindra le
            <b>31 juillet</b>, lorsqu'il sera de retour à son domicile après le travail.</li>
            <li>L'assurance <b>accidents non professionnels</b> s'éteindra le <b>31 août à
            minuit</b>.</li>
          </ul>
        </div>`
    },
    {
      h: "L'assurance par convention",
      html: `
        <p>Les travailleurs recommencent souvent à travailler <b>après</b> l'expiration des
        31 jours qui suivent la dissolution de leur dernier rapport de travail.
        L'<b>assurance par convention</b> leur permet de prolonger la couverture des
        <b>accidents non professionnels</b> pendant <b>6 mois au maximum</b>, en plus des
        31 jours usuels.</p>
        <p>Deux conditions de forme : l'assuré doit avoir <b>conclu cette assurance avant
        l'échéance des 31 jours</b> et avoir <b>payé l'intégralité de la prime</b>.</p>
        <p>Elle convient tout particulièrement aux assurés qui veulent s'octroyer un peu de
        répit entre deux engagements, ou prendre des vacances non payées.</p>
        <div class="keybox"><h4>À retenir : qui peut la conclure</h4>
          <p><b>Seules les personnes qui étaient assurées contre les accidents
          professionnels ET non professionnels dans leur précédent emploi</b> — donc celles
          dont l'horaire de travail était de <b>8 heures hebdomadaires et plus</b>. On ne
          peut pas prolonger une couverture ANP qu'on n'avait pas.</p>
        </div>
        <div class="keybox"><h4>Exemple : Remo Bless</h4>
          <p>Il a donné son congé pour le 30 juin. Son nouveau travail commence le
          1<sup>er</sup> novembre. De juillet à octobre, il est en Angleterre pour un séjour
          linguistique privé.</p>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th>Période</th><th>Protection d'assurance accidents</th></tr>
            <tr><td>Jusqu'au 30 juin</td><td>Assuré contre les MP, les AP et les ANP</td></tr>
            <tr><td>1<sup>er</sup> juillet au 31 juillet</td><td>Assuré contre les <b>ANP seulement</b> <i>(les 31 jours)</i></td></tr>
            <tr><td>1<sup>er</sup> août au 31 octobre</td><td>Il <b>peut conclure une assurance par convention</b> pour les ANP</td></tr>
            <tr><td>Dès le 1<sup>er</sup> novembre</td><td>Assuré contre les MP, les AP et les ANP auprès du nouvel employeur</td></tr>
          </table></div>
          <p>Les trois mois d'août à octobre font exactement <b>moins de 6 mois</b> : la
          convention couvre son séjour.</p>
        </div>`
    },
    {
      h: "La définition légale de l'accident",
      html: `
        <p>Le droit des assurances sociales définit très précisément la notion
        d'accident :</p>
        <p style="text-align:center"><i>« Est réputé accident toute <b>atteinte
        dommageable, soudaine et involontaire</b>, portée au corps humain par une <b>cause
        extérieure extraordinaire</b> qui compromet la santé <b>physique, mentale ou
        psychique</b> ou qui <b>entraîne la mort</b>. »</i></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Cause</th><td>Une <b>cause extérieure extraordinaire</b> produisant un effet dommageable <b>soudain et involontaire</b></td></tr>
          <tr><th>↓</th><td>sur le <b>corps humain</b> et provoquant une</td></tr>
          <tr><th>Effet</th><td><b>atteinte à la santé physique, mentale ou psychique</b>, ou entraînant le <b>décès</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Les trois exemples, et ce qu'ils isolent</h4>
          <ul>
            <li><b>Le skieur</b> chute après avoir dérapé sur un bout de piste verglacée :
            la <b>piste verglacée</b> est la cause extérieure extraordinaire ; l'effet est
            soudain et involontaire.</li>
            <li><b>Le gymnaste</b> glisse sur le sol rendu glissant par des gouttes de
            sueur en exécutant un saut de carpe : le <b>sol glissant</b> est la cause
            extérieure inhabituelle.</li>
            <li><b>Les barres métalliques</b> entassées dans un dépôt tombent brusquement
            sans qu'on sache pourquoi : la <b>chute</b> est la cause extérieure
            extraordinaire.</li>
          </ul>
          <p>Dans la pratique, ce sont les <b>facteurs extérieurs extraordinaires</b> qui
          donnent lieu aux discussions : il s'agit de déterminer s'ils sont réellement à
          l'origine des blessures.</p>
        </div>`
    },
    {
      h: "Les huit lésions corporelles assimilées",
      html: `
        <p>La LAA admet des <b>exceptions</b> à sa propre définition. Elle a établi une
        <b>liste exhaustive</b> de lésions qu'elle considère comme des accidents <b>sans
        égard à la cause</b> : ces lésions sont couvertes <b>même si elles ne sont pas
        causées par un facteur extérieur extraordinaire</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><td>1. <b>Fractures</b></td><td>5. <b>Élongations de muscles</b></td></tr>
          <tr><td>2. <b>Déboîtements d'articulations</b></td><td>6. <b>Déchirures de tendons</b></td></tr>
          <tr><td>3. <b>Déchirures du ménisque</b></td><td>7. <b>Lésions de ligaments</b> (élongation et déchirure)</td></tr>
          <tr><td>4. <b>Déchirures de muscles</b></td><td>8. <b>Lésions du tympan</b></td></tr>
        </table></div>
        <div class="keybox"><h4>La seule porte de sortie de l'assureur</h4>
          <p>L'obligation de verser les prestations <b>n'est levée que si le dommage est
          principalement dû à l'usure ou à la maladie</b>. La récapitulation le formule
          autrement : la prestation ne peut être réduite ou refusée que lorsque les lésions
          sont <b>manifestement</b> dues à une maladie antérieure ou à des phénomènes
          dégénératifs. C'est donc à l'assureur de prouver l'usure, et non à l'assuré de
          prouver l'accident.</p>
        </div>
        <div class="keybox"><h4>Exemple : M. Ramuz</h4>
          <p>Il joue au football avec son fils de 7 ans. En pivotant sur ses talons, il
          ressent brusquement une vive douleur : il s'est <b>déchiré les ligaments</b> à la
          cheville.</p>
          <ul>
            <li>Ce <b>n'est pas un accident</b> au sens de la LAA : il n'y a <b>pas de
            cause extérieure extraordinaire</b>.</li>
            <li><b>Mais</b> les déchirures de ligaments figurent sur la liste exhaustive des
            lésions corporelles assimilées : <b>l'accident est quand même couvert</b>.</li>
          </ul>
        </div>`
    },
    {
      h: "Les maladies professionnelles et la liste des maladies",
      html: `
        <p>Les maladies professionnelles sont les maladies dues <b>exclusivement ou de
        manière prépondérante</b>, dans l'exercice de l'activité professionnelle, à des
        <b>substances nocives</b> ou à <b>certains travaux</b>. La <b>relation de cause à
        effet</b> entre la maladie et le travail doit être <b>manifeste</b>.</p>
        <p>Cette preuve est en général difficile à apporter. C'est pourquoi la loi a établi
        une <b>liste des maladies professionnelles reconnues</b> — la « liste des
        maladies » — consultable à l'<b>Annexe 1 de l'Ordonnance sur l'assurance-accidents
        (OLAA)</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation</th><th>Conséquence sur la preuve</th></tr>
          <tr><td>L'affection <b>figure sur la liste</b></td><td>Elle est <b>automatiquement reconnue</b> comme professionnelle — pour autant qu'elle ne soit pas due de manière prépondérante à une <b>autre cause</b> que l'activité professionnelle.</td></tr>
          <tr><td>L'affection <b>ne figure pas</b> sur la liste</td><td>L'assuré <b>devra prouver</b> qu'elle est due exclusivement ou de manière prépondérante à son activité professionnelle.</td></tr>
        </table></div>
        <div class="keybox"><h4>Les deux cas de Mme Solioz</h4>
          <ul>
            <li><b>Reconnue</b> : secrétaire dans une étude d'avocat, elle tape les mémoires
            dictés par son chef. Le travail à l'écran fatigue ses poignets et provoque des
            <b>tendinites</b> chroniques. Cette affection causée par une pression constante
            sur les nerfs <b>figure sur la liste</b> : l'assurance est tenue de fournir les
            prestations.</li>
            <li><b>Non reconnue</b> : elle souffre d'atroces migraines avec troubles de la
            vision ; son médecin diagnostique une <b>tumeur au cerveau</b> qu'elle attribue
            aux longues heures d'écran (électrosmog). Quelques spécialistes la suivent, mais
            <b>rien n'est prouvé</b> et ces atteintes ne figurent pas sur la liste. Il lui
            faudra prouver que le travail à l'écran est à l'origine de son mal — <b>ce qui
            sera bien difficile</b>.</li>
          </ul>
        </div>
        <div class="keybox"><h4>Qui paie quand l'assurance accidents n'est pas compétente</h4>
          <p>L'assurance accidents n'est tenue à <b>aucune prestation</b> si les atteintes à
          la santé, les dommages corporels, les lésions corporelles assimilées ou les
          maladies <b>ne sont pas imputables à l'activité professionnelle</b>. La compétence
          revient alors à l'<b>assurance maladie</b>.</p>
        </div>`
    },
    {
      h: "Les primes de l'assurance accidents",
      html: `
        <p><b>L'employeur est responsable du versement de l'ensemble des cotisations</b>,
        pour les accidents et maladies professionnels comme pour les accidents non
        professionnels. L'assurance accidents le considère comme son <b>seul débiteur</b>.
        Il a toutefois le droit de <b>répercuter une partie des primes sur les
        travailleurs</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Risque</th><th>Qui supporte la prime</th></tr>
          <tr><td><b>Accidents professionnels</b> et <b>maladies professionnelles</b></td><td><b>Entièrement à la charge de l'employeur</b></td></tr>
          <tr><td><b>Accidents non professionnels</b></td><td>Peuvent être <b>répercutés sur les travailleurs</b>. Si l'employeur en assume la totalité, il le fait <b>volontairement</b> et en faveur de ses employés.</td></tr>
        </table></div>
        <p><b>Le montant.</b> Les primes sont fixées en <b>pour mille (‰) du salaire
        brut</b> — et non en pour cent comme l'AVS ou l'AC. Le salaire assuré est toutefois
        <b>limité à un montant maximal</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année 2027</th><th></th></tr>
          <tr><td><b>Salaire maximal assuré LAA</b></td><td><b>148 200 fr.</b></td></tr>
        </table></div>
        <p>Le montant des primes dépend enfin de la <b>nature de l'activité de
        l'entreprise</b> : on tient compte du <b>danger accru d'accidents</b> dans certaines
        branches, et les activités sont réparties en <b>classes de risques</b>.</p>
        <div class="keybox"><h4>Ce chiffre vaut aussi pour le chômage</h4>
          <p>Le plafond LAA de <b>148 200 fr.</b> est le même que celui de l'<b>assurance
          chômage</b> — c'est la LAA qui le fixe pour les deux. Il était déjà de 148 200 fr.
          en 2024 et <b>reste à 148 200 fr. en 2027</b>. Le gain mensuel maximal de l'AC
          (12 350 fr.) en découle directement : 148 200 ÷ 12.</p>
        </div>`
    },
    {
      h: "Les prestations pour soins et le remboursement des frais",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th colspan="3">Prestations LAA</th></tr>
          <tr><th>Prestations pour soins et remboursement des frais</th><th>Prestations en espèces aux assurés</th><th>Prestations en espèces aux survivants</th></tr>
          <tr>
            <td><ul><li>Traitement médical</li><li>Moyens auxiliaires</li><li>Certains dommages matériels causés par l'accident</li><li>Frais de voyage, de transport et de sauvetage</li><li>Frais de transport du corps et frais funéraires</li></ul></td>
            <td><ul><li>Indemnité journalière</li><li>Rente d'invalidité</li><li>Indemnité pour atteinte à l'intégrité</li><li>Allocation pour impotent</li></ul></td>
            <td><ul><li>Rente de survivant au conjoint et, éventuellement, au conjoint divorcé</li><li>Rente d'orphelin</li></ul></td>
          </tr>
        </table></div>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Frais des traitements médicaux</th><td>L'assurance prend en charge les frais de traitement médical et de soins consécutifs à un accident. <b>Il n'y a pas de franchise et pas de quote-part.</b> Sont comprises : les soins dispensés par les médecins et dentistes, les <b>séjours hospitaliers en commun</b>, les cures de réhabilitation, les soins des physiothérapeutes et chiropraticiens, les médicaments.</td></tr>
          <tr><th>Frais des moyens auxiliaires</th><td>L'assurance paie les frais d'acquisition ou de location des moyens auxiliaires <b>simples et appropriés</b> — prothèses, fauteuil roulant, appareil acoustique.</td></tr>
          <tr><th>Dommages matériels</th><td>L'assuré qui utilisait déjà un moyen auxiliaire avant son accident a droit à la couverture du dommage causé à la chose qui <b>remplace morphologiquement ou fonctionnellement une partie du corps</b>. Les frais de remplacement des <b>appareils auditifs</b> et des <b>prothèses dentaires</b> ne sont remboursés <b>que si le dommage est en rapport avec une lésion corporelle nécessitant un traitement</b>.</td></tr>
          <tr><th>Frais de voyage, de transport et de sauvetage</th><td>Frais de <b>sauvetage, de dégagement et de transport</b> jusqu'à l'hôpital ou au médecin le plus proche. Par la suite, les frais de transport nécessaires à la guérison (transport dans un hôpital spécialisé). Le remboursement est <b>limité pour les accidents à l'étranger</b>.</td></tr>
          <tr><th>Frais de transport du corps et frais funéraires</th><td>Transport du corps jusqu'au lieu où la personne sera ensevelie. Les frais funéraires sont remboursés <b>à hauteur d'un montant limite maximal</b>.</td></tr>
        </table></div>
        <div class="keybox"><h4>La différence qui compte face à la LAMal</h4>
          <p><b>Pas de franchise, pas de quote-part.</b> Un même traitement coûte à l'assuré
          plusieurs centaines de francs s'il relève de la maladie, et <b>rien</b> s'il relève
          de l'accident. C'est pourquoi la qualification accident / maladie est si disputée
          en pratique.</p>
        </div>`
    },
    {
      h: "Les indemnités journalières LAA",
      html: `
        <p>Quatre sortes de prestations en espèces, pour <b>trois objectifs</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Couvrir la perte de gain</th><th>Couvrir les dépenses supplémentaires dues à l'impotence</th><th>Allouer une indemnité en capital — le prix de la douleur — en cas de séquelles durables</th></tr>
          <tr><td>Indemnités journalières<br>Rente d'invalidité</td><td>Allocation pour impotent</td><td>Indemnité pour atteinte à l'intégrité</td></tr>
        </table></div>
        <p>L'indemnité journalière compense la perte de gain de l'assuré <b>incapable de
        travailler</b> à la suite de l'accident.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Début</th><td>Dès le <b>troisième jour après l'accident</b> — soit un <b>délai d'attente de 2 jours</b></td></tr>
          <tr><th>Fin</th><td>Jusqu'à ce que l'assuré <b>recouvre sa capacité de travail</b>, à son <b>décès</b>, ou à l'<b>ouverture du droit à la rente d'invalidité</b></td></tr>
          <tr><th>Montant</th><td><b>80 % du gain assuré</b> en cas d'incapacité totale, réduites en conséquence si l'incapacité est partielle</td></tr>
        </table></div>
        <p>Le calcul part du <b>dernier salaire</b> de l'assuré, converti en <b>gain annuel
        puis divisé par 365</b>. L'indemnité s'élève à 80 % du montant obtenu, et elle est
        due <b>pour chaque jour, y compris les dimanches et les jours fériés</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année 2027</th><th></th></tr>
          <tr><td>Salaire maximal LAA</td><td><b>148 200 fr.</b></td></tr>
          <tr><td>Gain journalier maximal assuré <i>(148 200 ÷ 365)</i></td><td><b>406 fr.</b></td></tr>
          <tr><td>Indemnité journalière maximale assurée <i>(406 × 80 %)</i></td><td><b>324,80 fr.</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Qui touche l'indemnité, et ce que l'employeur doit de sa poche</h4>
          <p>L'indemnité journalière AA est <b>en principe versée à l'employeur</b>, à
          charge pour lui de la reverser à l'employé en lieu et place du salaire qu'il est
          tenu de continuer à payer. Employeur et travailleur peuvent s'entendre pour
          qu'elle soit <b>directement versée au travailleur</b>.</p>
          <p>Deux montants restent à la charge de l'employeur :</p>
          <ul>
            <li><b>80 % du salaire pendant le délai d'attente</b> — les deux premiers
            jours ;</li>
            <li>pour les revenus <b>supérieurs au salaire maximal LAA</b>, la <b>différence
            entre le montant des indemnités journalières et 80 % du salaire</b>. Il doit la
            payer aussi longtemps que dure son obligation en vertu de l'<b>échelle des
            années de travail</b>.</li>
          </ul>
        </div>`
    },
    {
      h: "La rente d'invalidité LAA",
      html: `
        <p>Le droit aux indemnités journalières prend fin dès que les conditions de la rente
        d'invalidité LAA sont remplies.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Début et fin</th><td>La rente naît dès que l'<b>incapacité de gain est reconnue</b> — mêmes principes que pour la rente AI. Elle prend fin dès que l'assuré <b>recouvre sa pleine capacité de gain</b> ou à son <b>décès</b>.<br><b>L'accident doit se produire avant l'âge de référence</b> : les personnes qui exercent une activité lucrative après l'âge de référence <b>ne reçoivent pas de rente d'invalidité</b> en cas d'accident.</td></tr>
          <tr><th>Seuil</th><td>Une rente est versée à partir d'un degré d'invalidité de <b>10 %</b></td></tr>
          <tr><th>Montant</th><td><b>80 % du salaire assuré</b> en cas d'invalidité totale, réduit en conséquence lorsque l'invalidité est partielle</td></tr>
        </table></div>
        <div class="keybox"><h4>Deux différences majeures avec l'AI et la PP</h4>
          <ul>
            <li><b>Le seuil est de 10 %</b>, contre <b>40 %</b> dans l'AI et la PP. Une
            atteinte légère qui ne donne droit à rien dans l'AI ouvre un droit dans
            l'AA.</li>
            <li><b>Pas de paliers.</b> L'assuré reçoit <b>très exactement le montant
            correspondant au pourcentage de son invalidité</b>. Pour une invalidité de
            46 %, la rente AA s'élève à <b>46 %</b> de la rente entière.</li>
          </ul>
          <p><i>Le support ajoute qu'une invalidité de 46 % donnerait droit « à un quart de
          rente » dans l'AI et la PP. C'est la formulation d'avant 2022 : sous le système
          linéaire, 46 % donnent aujourd'hui 25 + (6 × 2,5) = <b>40 %</b> dans l'AI et la
          PP. L'idée reste juste — l'AA est plus généreuse sur ce point — mais le chiffre
          cité est périmé.</i></p>
        </div>
        <p><b>Réduction pour les accidents survenus après 45 ans.</b> Lorsque l'accident se
        produit après l'âge de 45 ans, la rente est <b>réduite au moment où l'assuré atteint
        l'âge de l'AVS</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Degré d'invalidité</th><th>Réduction</th></tr>
          <tr><td><b>Inférieur à 40 %</b></td><td><b>1 %</b> pour chaque année entière comprise entre le jour des 45 ans et le jour de l'accident</td></tr>
          <tr><td><b>Supérieur à 40 %</b></td><td><b>2 %</b> pour chaque année entière comprise entre le jour des 45 ans et le jour de l'accident</td></tr>
        </table></div>
        <p>Ces réductions sont introduites <b>progressivement de 2025 à 2029</b> et
        s'appliquent aux personnes qui atteindront l'âge de référence AVS <b>à partir de
        2025</b>.</p>`
    },
    {
      h: "L'ordre des trois rentes d'invalidité et la rente complémentaire AA",
      html: `
        <p>En cas d'incapacité de gain par suite d'accident, le travailleur peut en principe
        compter sur <b>trois sources de revenu de substitution</b> : la rente AI, la rente
        d'invalidité PP et la rente d'invalidité AA. Elles se combinent dans un <b>ordre
        strict</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Rang</th><th>Rente</th><th>Règle</th></tr>
          <tr><td><b>1</b></td><td><b>Rente AI</b></td><td>Versée en premier. Elle est <b>toujours payée dans sa totalité</b>.</td></tr>
          <tr><td><b>2</b></td><td><b>Rente d'invalidité AA</b></td><td>Vient ensuite. Elle <b>complète</b> les autres prestations de manière à couvrir <b>90 % du gain annuel assuré</b>. C'est pourquoi on l'appelle la <b>« rente complémentaire »</b>.</td></tr>
          <tr><td><b>3</b></td><td><b>Rente d'invalidité PP</b></td><td>Vient en dernier. Lorsque la rente AI jointe à la rente AA <b>n'arrive pas à couvrir 90 %</b> du salaire — par exemple parce que le revenu était supérieur au salaire maximal LAA — la PP verse aussi des <b>prestations légales</b> et, si cela a été convenu, des <b>prestations surobligatoires</b>.</td></tr>
        </table></div>
        <div class="keybox"><h4>La mécanique en une phrase</h4>
          <p><b>L'AI paie tout, l'AA complète jusqu'à 90 %, la PP bouche ce qui manque
          encore.</b> Le plafond global est donc de <b>90 % du gain assuré</b>, et c'est ce
          plafond qui explique le mot « complémentaire ».</p>
        </div>
        <p><b>L'allocation pour impotent AA.</b> Si, en raison de son invalidité, l'assuré a
        besoin de façon permanente de l'aide d'autrui, il y a droit comme dans l'AI. Elle
        dépend du degré de dépendance et se calcule sur le <b>gain journalier maximal
        assuré</b> (406 fr. en 2027) :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Impotence</th><th>Multiple</th><th>Montant mensuel 2027</th></tr>
          <tr><td>Légère</td><td><b>2 ×</b></td><td>812 fr.</td></tr>
          <tr><td>Moyenne</td><td><b>4 ×</b></td><td>1 624 fr.</td></tr>
          <tr><td>Grave</td><td><b>6 ×</b></td><td>2 436 fr.</td></tr>
        </table></div>
        <p>Les allocations pour impotent AA sont payées <b>mensuellement</b>.</p>`
    },
    {
      h: "L'indemnité pour atteinte à l'intégrité",
      html: `
        <p>Les accidents peuvent laisser des séquelles. Si elles sont importantes et
        durables, elles donnent droit à une prestation en espèces appelée <b>indemnité en
        capital</b>. Cette prestation doit être comprise comme le <b>« prix de la douleur »</b>
        — <i>Schmerzensgeld</i> — pour les atteintes physiques ou mentales subies.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Conditions</th><td>Selon la LAA, l'atteinte à l'intégrité <b>physique ou mentale</b> doit être <b>importante et durable</b>. Sont réputées comme telles la <b>perte d'un membre</b> (doigts, main, bras, pied, jambe), les <b>très graves défigurations</b> ou les <b>graves atteintes aux fonctions cérébrales</b>.</td></tr>
          <tr><th>Montant</th><td>Un <b>versement unique</b>. Son montant correspond <b>tout au plus au gain maximal assuré</b> tel que fixé à l'époque de l'accident — <b>148 200 fr. en 2027</b>. Les directives pour l'évaluation sont fixées en <b>annexe de l'OAA</b> ; pour les atteintes les plus courantes, l'indemnisation est exprimée <b>en pour cent du salaire annuel maximal assuré</b>.</td></tr>
        </table></div>
        <div class="keybox"><h4>Le barème de quelques atteintes courantes</h4>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th>Atteinte</th><th>% du plafond LAA</th><th>Montant 2027</th></tr>
            <tr><td>Perte d'un pouce</td><td>20 %</td><td>29 640 fr.</td></tr>
            <tr><td>Perte d'un œil</td><td>30 %</td><td>44 460 fr.</td></tr>
            <tr><td>Perte d'une main</td><td>40 %</td><td>59 280 fr.</td></tr>
            <tr><td>Grave défiguration du visage</td><td>50 %</td><td>74 100 fr.</td></tr>
          </table></div>
          <p>Noter que cette indemnité <b>ne dépend pas du salaire de l'assuré</b> : elle se
          calcule toujours sur le <b>plafond</b>. Deux assurés aux revenus très différents
          touchent exactement la même somme pour la même atteinte.</p>
        </div>`
    },
    {
      h: "Les prestations en espèces aux survivants",
      html: `
        <p>Lorsque l'assuré décède des suites d'un accident, de lésions corporelles
        assimilées ou d'une maladie professionnelle, l'assurance alloue des rentes aux
        survivants. Les ayants droit sont <b>exclusivement</b> le <b>conjoint survivant</b>
        (veuf ou veuve) et les <b>enfants</b>. Les <b>conjoints divorcés</b> y ont également
        droit s'ils remplissent certaines conditions.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Veuve</th>
            <td>Rente de survivant de <b>40 % du gain assuré</b>, si le <b>mariage a été conclu avant l'accident</b> et si <b>l'une</b> des conditions suivantes est remplie :
              <ul>
                <li>avoir des <b>enfants</b> (ayant droit à une rente ou ne pouvant plus y prétendre) ;</li>
                <li>avoir <b>plus de 45 ans</b> au moment du décès de l'assuré ;</li>
                <li>être elle-même <b>invalide au 2/3</b>.</li>
              </ul>
              <b>Si aucune de ces conditions n'est remplie</b>, elle reçoit une <b>indemnité en capital</b> échelonnée selon les années de mariage :
              <ul>
                <li>moins d'une année de mariage : <b>1 ×</b> le montant annuel de la rente de survivant ;</li>
                <li>entre 1 et 5 ans : <b>3 ×</b> ;</li>
                <li>plus de 5 ans : <b>5 ×</b>.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>Veuf</th>
            <td>Rente de survivant de <b>40 % du gain assuré</b>, si le mariage a été conclu avant l'accident. Il doit <b>en plus</b> :
              <ul>
                <li>avoir des <b>enfants à charge</b> ayant eux-mêmes droit à une rente d'orphelin AA, <b>ou</b></li>
                <li>être lui-même <b>invalide au 2/3 ou plus</b>.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>Conjoint divorcé</th>
            <td>Assimilé au veuf ou à la veuve lorsque l'assuré décédé <b>était tenu à aliments</b> envers lui ou elle. La rente se monte <b>tout au plus au montant versé pour son entretien</b>, au maximum à <b>20 % du gain assuré</b>.</td>
          </tr>
          <tr>
            <th>Enfant</th>
            <td>Rente d'orphelin de <b>15 % du gain assuré</b> si orphelin de père <b>ou</b> de mère, et de <b>25 %</b> si orphelin de <b>père et de mère</b>. Versée jusqu'à <b>18 ans révolus</b>, ou jusqu'à la fin de la formation si elle n'est pas terminée, <b>au maximum jusqu'à 25 ans révolus</b>.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Une inégalité à relever</h4>
          <p>Le <b>veuf</b> n'a <b>ni</b> la condition d'âge de 45 ans <b>ni</b> le droit à
          l'indemnité en capital de remplacement. Sans enfant à charge et sans invalidité
          des deux tiers, il n'a <b>rien</b>, là où la veuve dans la même situation touche
          au moins un capital. C'est l'inverse de la PP, qui met veufs et veuves à égalité.</p>
        </div>
        <p><b>Réduction des rentes.</b> Les rentes sont <b>proportionnellement réduites</b>
        lorsque :</p>
        <ul>
          <li>le total des rentes de veuve/veuf et d'orphelin dépasse <b>70 % du gain
          assuré</b> ; ou</li>
          <li>le total des rentes de veuve/veuf, d'orphelin <b>et du conjoint divorcé</b>
          dépasse <b>90 % du gain assuré</b>.</li>
        </ul>
        <p><b>Rente complémentaire AA aux survivants.</b> Même mécanique que pour
        l'invalidité, avec l'AVS à la place de l'AI : la <b>rente pour survivant AVS</b> est
        versée en premier ; la <b>rente de survivant AA</b> vient ensuite et est réduite si
        les deux dépassent <b>90 % du gain assuré LAA</b> ; la <b>rente de survivant PP</b>
        vient en dernier, en complément si l'AVS et l'AA n'atteignent pas 90 %.</p>`
    },
    {
      h: "Le cas chiffré de M. Poulin : les trois étapes du raisonnement",
      html: `
        <p>M. Poulin tient une épicerie. Il meurt subitement dans un accident, laissant une
        femme et <b>4 enfants entre 4 et 15 ans</b>. La méthode se déroule toujours dans cet
        ordre.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th colspan="3">1. Qui a droit à une rente ?</th></tr>
          <tr><td><b>Enfants</b></td><td>Tous ont moins de 18 ans : chacun a droit à une rente d'orphelin</td><td>4 × 15 % = <b>60 %</b></td></tr>
          <tr><td><b>Veuve</b></td><td>Elle a des enfants à charge : elle remplit donc les conditions</td><td>1 × 40 % = <b>40 %</b></td></tr>
          <tr><td colspan="2"><b>Total</b></td><td><b>100 %</b></td></tr>
        </table></div>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>2. Y a-t-il lieu de réduire les prestations ? <i>(limite des 70 % / 90 %)</i></th></tr>
          <tr><td>La limite des <b>70 %</b> s'applique ici — veuve et enfants, sans conjoint divorcé. Le total de 100 % dépasse cette limite : les rentes <b>devront être réduites</b> en conséquence.</td></tr>
        </table></div>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>3. La rente AA sera-t-elle complémentaire, et y a-t-il un droit à une PP ?</th></tr>
          <tr><td>
            <ul>
              <li>Les rentes AA sont réduites si, <b>jointes aux rentes AVS</b>, elles dépassent <b>90 % du gain assuré</b>.</li>
              <li>La rente PP n'est allouée <b>que si</b> les rentes AVS et AA <b>ne couvrent pas 90 %</b> du gain de l'assuré.</li>
            </ul>
          </td></tr>
        </table></div>
        <div class="keybox"><h4>Ne pas confondre les deux limites</h4>
          <p><b>70 % / 90 %</b> — c'est la réduction <b>interne</b> à l'AA, entre les
          survivants eux-mêmes : 70 % sans conjoint divorcé, 90 % avec.</p>
          <p><b>90 %</b> — c'est aussi, mais séparément, le plafond de <b>coordination</b>
          entre l'AVS, l'AA et la PP. Les deux étapes se suivent, elles ne se confondent
          pas : on réduit d'abord entre survivants, on coordonne ensuite entre
          assurances.</p>
        </div>`
    },
    {
      h: "Réduction et refus des prestations",
      html: `
        <p>L'assureur accidents peut dans certaines circonstances <b>réduire</b> les
        prestations, voire les <b>refuser</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Concours de plusieurs causes de dommage</th>
            <td>L'accident ou la maladie professionnelle ne sont pas toujours les seules
            causes du dommage. Le principe est alors :
              <ul>
                <li><b>Entièrement à la charge de l'assurance accidents</b> : les prestations de soins, le remboursement des frais, l'allocation pour impotent et les <b>indemnités journalières</b>.</li>
                <li><b>Réduites de façon appropriée</b> : les prestations d'invalidité, les prestations pour survivants et les indemnités pour atteinte à l'intégrité.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>Accident causé par la <b>faute</b> de l'assuré</th>
            <td>Accidents professionnels <b>et</b> non professionnels : l'assurance
            <b>refuse toute prestation</b>. <b>La seule exception concerne les frais
            funéraires en cas de décès.</b> Exemple : automutilation ou suicide.</td>
          </tr>
          <tr>
            <th>Accident causé par une <b>négligence grave</b></th>
            <td><b>Accidents non professionnels seulement.</b> L'<b>indemnité
            journalière</b> peut être réduite pendant les <b>deux premières années</b> qui
            suivent l'accident. La réduction <b>ne peut excéder la moitié</b> de son
            montant. <b>Les autres prestations sont allouées sans restriction.</b> La
            <b>négligence légère n'entraîne aucune réduction.</b></td>
          </tr>
          <tr>
            <th>Crimes et délits</th>
            <td>Lorsque l'assuré se blesse en commettant un acte criminel ou un délit,
            l'assurance est en droit de <b>réduire sa prestation, voire de la refuser</b>.</td>
          </tr>
          <tr>
            <th>Dangers extraordinaires et entreprises téméraires</th>
            <td><b>Seulement pour les accidents non professionnels</b> : les prestations sont
            <b>refusées ou réduites</b>.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Exemple : M. Sautier, et les trois degrés de la faute</h4>
          <p>M. Sautier roule à <b>130 km/h sur une route limitée à 80</b>. Il perd le
          contrôle de son véhicule, sort de la route et finit sa course contre un arbre. Le
          conducteur est grièvement blessé.</p>
          <p>Il est coupable d'une <b>négligence grave</b> — excès de vitesse — raison pour
          laquelle l'assurance <b>réduira ses indemnités journalières</b>, de moitié au
          maximum et pendant deux ans au plus. Ses <b>frais de soins</b>, en revanche,
          seront <b>intégralement pris en charge</b>.</p>
          <p>Les trois degrés à distinguer : <b>négligence légère</b> → aucune réduction ;
          <b>négligence grave</b> → réduction des seules indemnités journalières ;
          <b>faute</b> (intention) → refus de toute prestation, sauf les frais funéraires.</p>
        </div>`
    },
    {
      h: "Financement de l'assurance accidents",
      html: `
        <p>L'assurance accidents combine <b>deux systèmes</b> de financement — c'est une
        particularité qu'elle ne partage avec aucune autre assurance sociale.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Système</th><th>Ce qu'il finance</th></tr>
          <tr><td><b>Couverture des besoins</b><br><i>les recettes courantes</i></td><td>Les <b>indemnités journalières</b>, les <b>prestations de soins</b> (frais de soins, traitement médical) et les autres prestations d'assurance <b>de courte durée</b></td></tr>
          <tr><td><b>Capitalisation</b><br><i>les réserves mathématiques, le capital de couverture</i></td><td>Les <b>rentes d'invalidité et de survivants en cours</b> — des engagements fixes et de longue durée, pour lesquels il faut constituer une <b>provision à hauteur de la réserve actuarielle requise</b></td></tr>
        </table></div>
        <p>Les fonds à disposition des assureurs accidents proviennent de <b>trois
        sources</b> :</p>
        <ul>
          <li>les <b>primes</b> des employeurs et des travailleurs ;</li>
          <li>le <b>rendement des capitaux</b> — les réserves placées sur le marché des
          capitaux ;</li>
          <li>le <b>produit d'actions récursoires</b> contre les éventuels tiers
          responsables de l'accident.</li>
        </ul>
        <div class="keybox"><h4>Le recours, troisième source de financement</h4>
          <p>Selon les règles en vigueur, les assureurs accidents doivent indemniser
          <b>tout de suite</b> les cas assurés. Ils peuvent <b>ensuite</b> se retourner
          contre les auteurs de l'accident ou recourir contre leur assurance de
          responsabilité civile. Les recours — ou <b>actions récursoires</b> — occupent une
          place importante dans la liquidation des cas d'accidents, étant donné le rôle que
          joue le <b>comportement humain</b> dans ce genre de sinistre.</p>
          <p>L'ordre est donc : <b>payer d'abord, se retourner ensuite</b>. L'assuré n'a
          jamais à attendre qu'on établisse les responsabilités.</p>
        </div>`
    },
    {
      h: "Suva, assureurs privés, caisses-maladie et caisse supplétive",
      html: `
        <p>L'assurance accidents professionnels est exécutée par divers organismes, dont les
        principaux sont la <b>Suva</b>, les <b>assureurs privés (autorisés)</b> et les
        <b>caisses maladie (reconnues)</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Entreprises soumises à la Suva</th>
            <td>Certaines entreprises ont l'<b>obligation</b> de conclure leur assurance
            accidents professionnels auprès de la <b>Suva</b> — la Caisse nationale suisse
            d'assurance en cas d'accident. Les détails de l'affiliation sont réglés par la
            <b>LAA et l'OAA</b>. Principaux secteurs soumis <i>(liste non exhaustive)</i> :
            entreprises de l'<b>industrie du bâtiment</b>, entreprises <b>industrielles</b>,
            entreprises <b>commerciales</b> (arts et métiers), entreprises de
            <b>communications et de transports</b>, entreprises de <b>travail
            temporaire</b>, <b>écoles des métiers et ateliers protégés</b>,
            <b>administration fédérale</b> et entreprises et établissements de la
            Confédération.</td>
          </tr>
          <tr>
            <th>Autres entreprises</th>
            <td>Celles qui ne sont pas soumises à la Suva doivent s'assurer contre les
            accidents professionnels auprès d'un <b>assureur privé autorisé</b> ou d'une
            <b>caisse-maladie reconnue</b>.</td>
          </tr>
          <tr>
            <th>La caisse supplétive</th>
            <td>Créée par les <b>assureurs privés</b> pratiquant l'assurance accidents
            professionnels, elle leur sert de <b>filet de sécurité</b>. Elle intervient :
              <ul>
                <li>lorsque l'<b>employeur n'est plus en mesure de faire face à ses engagements</b> ; ou</li>
                <li>lorsque l'<b>organisme auprès duquel l'employeur a conclu l'assurance obligatoire devient insolvable</b>.</li>
              </ul>
            </td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Ne pas confondre les trois « supplétives »</h4>
          <ul>
            <li><b>Caisse supplétive LAA</b> — filet de sécurité des assureurs privés
            accidents, contre l'insolvabilité de l'employeur ou de l'assureur.</li>
            <li><b>Institution supplétive LPP</b> — caisse de prévoyance de dernier recours
            (indépendants volontaires, employeurs sans caisse, chômeurs, libre passage non
            transférable).</li>
            <li><b>Fonds de garantie LPP</b> — filet financier de la prévoyance
            professionnelle, Centrale du 2<sup>e</sup> pilier.</li>
          </ul>
        </div>`
    }
,
    {
      h: "Les assurances complémentaires AA",
      html: `
        <p>L'assurance-accidents obligatoire ne couvre que les <b>prestations légales</b>.
        Les employeurs peuvent étendre de manière sensible la protection de leurs
        travailleurs en concluant des <b>assurances complémentaires</b>.</p>
        <div class="keybox"><h4>Qui a le droit de les offrir</h4>
          <p>Les assurances complémentaires <b>ne peuvent être offertes que par les
          assureurs privés</b>. <b>La Suva n'en a pas le droit.</b> C'est une limite de son
          monopole : elle détient l'obligatoire dans les branches à risque, mais le
          complémentaire lui est fermé.</p>
          <p>Et il en découle la règle de droit : <b>les assurances complémentaires ne sont
          pas soumises à la LAA mais à la LCA</b> — exactement comme le surobligatoire de la
          prévoyance professionnelle.</p>
        </div>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Domaine</th><th>Ce que la complémentaire ajoute</th></tr>
          <tr>
            <td><b>Frais de guérison</b></td>
            <td>Extension de la protection obligatoire, par exemple :
              <ul>
                <li>les frais des séjours hospitaliers en division <b>semi-privée et privée</b> ;</li>
                <li>et / ou la <b>couverture intégrale (100 %) des frais d'hospitalisation à l'étranger</b> — là où l'obligatoire plafonne le remboursement.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Indemnités journalières</b></td>
            <td>Extension de la protection obligatoire, par exemple :
              <ul>
                <li>l'<b>inclusion des entreprises téméraires</b>, que l'obligatoire exclut ou réduit ;</li>
                <li>l'<b>augmentation des indemnités journalières jusqu'à 90 voire 100 % du gain assuré</b>, au lieu des 80 % légaux ;</li>
                <li>et / ou le <b>versement des indemnités journalières également pendant le délai d'attente de 2 jours</b>.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td><b>Salaire excédentaire</b></td>
            <td>Couverture de la partie du salaire <b>excédant le salaire maximal LAA</b> —
            les 148 200 fr. de 2027. C'est la réponse directe au problème vu plus haut :
            sans elle, c'est l'employeur qui doit combler de sa poche la différence entre
            l'indemnité journalière plafonnée et les 80 % du salaire réel.</td>
          </tr>
          <tr>
            <td><b>Prestations en espèces</b></td>
            <td><b>Capital-décès ou capital-invalidité</b>, en plus des prestations légales
            versées en cas d'invalidité et / ou aux survivants — par exemple un
            <b>versement unique de deux années de gain assuré</b>.</td>
          </tr>
        </table></div>`
    },
    {
      h: "Récapitulation du 2e pilier : la logique d'ensemble",
      html: `
        <p>Les assurances complémentaires permettent d'<b>étendre la couverture
        obligatoire</b>. L'employeur peut ainsi accorder une protection plus généreuse à
        ses employés dans le cadre des <b>frais de guérison</b>, des <b>indemnités
        journalières</b>, du <b>salaire excédentaire</b> et des autres <b>prestations en
        capital</b>.</p>
        <div class="keybox"><h4>Le 2e pilier tient en une structure à quatre cases</h4>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th></th><th>Prévoyance professionnelle</th><th>Assurance accidents</th></tr>
            <tr>
              <td><b>Obligatoire</b></td>
              <td><b>LPP</b> — salaire coordonné, bonifications 7/10/15/18 %, taux d'intérêt minimal 2 %, taux de conversion 6,8 %</td>
              <td><b>LAA</b> — pas de seuil d'entrée, gain assuré plafonné à 148 200 fr., IJ 80 %, rente dès 10 % d'invalidité</td>
            </tr>
            <tr>
              <td><b>Surobligatoire / complémentaire</b></td>
              <td><b>LCA</b> — salaire sous le seuil et au-dessus du plafond, jusqu'à 10 × le plafond LPP. Caisse enveloppante ou splitting</td>
              <td><b>LCA</b> — division privée, hospitalisation à l'étranger, IJ à 90-100 %, salaire excédentaire, capital-décès. <b>Assureurs privés seulement</b></td>
            </tr>
          </table></div>
          <p>La même frontière traverse les deux colonnes : <b>dès qu'on dépasse le minimum
          légal, on quitte le droit des assurances sociales pour la LCA</b>. Et dans les
          deux cas, c'est le <b>contrat</b> — règlement de caisse ou police — qui fait foi,
          non plus la loi.</p>
        </div>`
    }
  ]);

  /* ═══════════════════════════════════════════════════════════
     c6 — 3e pilier et assurance vie individuelle
     ═══════════════════════════════════════════════════════════ */
  put('c6', [
    {
      h: "3e pilier et assurance vie : deux notions à ne pas confondre",
      html: `
        <p>Le troisième pilier est la <b>prévoyance individuelle</b>, ou privée :
        <b>facultative</b>, elle étend la protection de base par des compléments individuels
        aux 1<sup>er</sup> et 2<sup>e</sup> piliers, sous forme de <b>prévoyance liée
        (pilier 3a)</b> ou de <b>prévoyance libre (pilier 3b)</b>, et verse un <b>capital ou
        une rente</b> selon la solution d'assurance.</p>
        <div class="keybox"><h4>Trois distinctions que le support pose d'emblée</h4>
          <ul>
            <li>Bien qu'étroitement liés, <b>le 3<sup>e</sup> pilier et l'assurance vie
            n'en sont pas moins différents</b>. L'assurance vie sert avant tout à constituer
            une prévoyance privée contre les risques de vieillesse, de décès et
            d'invalidité — mais <b>ce n'est pas le seul instrument</b> à poursuivre ce but :
            il y a aussi, par exemple, les <b>comptes d'épargne prévoyance des
            banques</b>.</li>
            <li>L'assurance vie peut être utilisée <b>hors du contexte de la prévoyance
            privée</b> : elle peut servir d'<b>instrument de crédit</b> dans les
            affaires.</li>
            <li>L'assurance vie appartient à la branche des <b>assurances privées</b>. Les
            principes de l'assurance sociale ne lui sont applicables que dans le secteur de
            la <b>prévoyance liée (pilier 3a)</b>.</li>
          </ul>
          <p>Autrement dit : <b>tout 3a n'est pas une assurance vie, et toute assurance vie
          n'est pas de la prévoyance.</b> Les deux cercles se recoupent sans se
          confondre.</p>
        </div>`
    },
    {
      h: "Les six bases légales de l'assurance vie",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Loi</th><th>Ce qu'elle règle</th></tr>
          <tr><td><b>LCA</b></td><td>Les <b>rapports juridiques entre le client et l'assureur</b>. Les <b>CGA</b> et les <b>CPA</b> traduisent cette réglementation dans la pratique.</td></tr>
          <tr><td><b>LPP</b></td><td>En tant qu'instrument de la prévoyance vieillesse du 3<sup>e</sup> pilier, l'assurance vie est soumise à la loi sur la prévoyance professionnelle et à son Ordonnance. Ces dispositions règlent entre autres les <b>avantages fiscaux du pilier 3a</b>.</td></tr>
          <tr><td><b>LSA</b></td><td>Des exigences supplémentaires s'appliquent à la distribution des <b>assurances vie qualifiées</b> — par exemple les assurances vie liées à des fonds.</td></tr>
          <tr><td><b>CC</b> (successions)</td><td>Les assurances vie couvrent la vie d'une personne et donc le <b>risque de décès</b> : les successions y ont un rôle à jouer. Les règles se trouvent au <b>Livre 5<sup>e</sup> du code civil suisse</b>.</td></tr>
          <tr><td><b>Législation fiscale</b></td><td>De la Confédération <b>et</b> des cantons : elle règle l'<b>imposition</b> des assurances vie.</td></tr>
          <tr><td><b>LBA</b></td><td>Impose un <b>devoir de diligence</b> aux assureurs vie quant à l'acceptation des fonds pour les <b>assurances de capitaux dans le pilier 3b</b>.</td></tr>
        </table></div>
        <div class="keybox"><h4>Pourquoi les CGA d'une assurance vie ne changent jamais</h4>
          <p>L'assurance vie est en général conclue pour une <b>longue période</b> — 20,
          30 ans ou plus. L'assureur est tenu de fournir la prestation convenue <b>pendant
          toute la durée</b> : <b>il n'a pas la possibilité de se départir du contrat ni de
          le modifier avant terme</b>.</p>
          <p>Lorsqu'un assureur modifie les dispositions de ses CGA ou de ses CPA, <b>les
          nouvelles règles s'appliquent uniquement aux nouveaux contrats</b>. Un contrat
          signé il y a vingt ans reste régi par les conditions de l'époque.</p>
        </div>`
    },
    {
      h: "La personne assurée et le preneur d'assurance",
      html: `
        <p>La <b>personne assurée</b> est celle <b>dont le sort déclenche le versement</b>
        de la prestation assurée. Ce n'est pas nécessairement celle qui paie, ni celle qui
        touche.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Forme d'assurance vie</th><th>Personne assurée</th></tr>
          <tr><td><b>Assurances de risque</b></td><td>La personne qui <b>décède</b> (assurance risque décès) ou qui est <b>frappée d'incapacité de gain</b> (assurance pour incapacité de gain) et qui, le cas échéant, déclenche l'obligation de fournir la prestation.</td></tr>
          <tr><td><b>Assurances de capitaux</b></td><td>La personne à qui échoit le capital accumulé <b>si elle est en vie à la fin du contrat</b>.</td></tr>
          <tr><td><b>Assurances de rentes viagères</b></td><td>La personne qui ne reçoit la rente <b>que si elle reste en vie</b> pendant la période convenue.</td></tr>
        </table></div>
        <p>En général, la personne assurée est <b>aussi celle qui conclut l'assurance</b> :
        elle est à la fois <b>preneur d'assurance et personne assurée</b>. Mais il est
        possible de conclure une assurance <b>sur la vie de quelqu'un d'autre</b> — on parle
        alors d'<b>assurance sur la vie d'autrui</b>, et le preneur et la personne assurée
        sont <b>deux personnes différentes</b>.</p>
        <p><b>Assurance sur une ou sur deux têtes.</b> L'assurance vie peut prévoir la
        couverture d'une, de deux ou même de plusieurs personnes. Si elle assure <b>une
        personne</b>, on parle d'<b>assurance sur une tête</b> ; si elle en assure
        <b>deux</b>, d'<b>assurance vie sur deux têtes</b>.</p>`
    },
    {
      h: "Les bénéficiaires et la clause bénéficiaire standard",
      html: `
        <p>Le <b>bénéficiaire</b> est la personne qui <b>reçoit la prestation</b>. Il faut
        distinguer les prestations en cas de décès et celles en cas de vie.</p>
        <ul>
          <li><b>Prestations en cas de décès</b> : lorsque l'obligation de fournir la
          prestation est déclenchée <b>par le décès de l'assuré</b>, la prestation échoit à
          la personne <b>encore en vie</b>. Le preneur d'assurance peut <b>désigner
          lui-même</b> la ou les personnes qu'il institue comme bénéficiaires.</li>
          <li><b>Prestations en cas de vie</b> : lorsque la prestation dépend de la
          <b>survie</b> de l'assuré à un moment donné — en général à l'échéance du
          contrat — <b>le preneur d'assurance est presque toujours le destinataire</b>. Mais
          il peut ici aussi en avoir disposé autrement.</li>
        </ul>
        <p>Le preneur peut en principe <b>désigner librement</b> ses bénéficiaires. Peu
        importe qu'il s'agisse d'une <b>personne physique</b> — conjoint, compagnon ou
        compagne de vie, enfants, petits-enfants, associé en affaires, ami — ou d'une
        <b>personne morale</b>, comme le WWF ou Greenpeace. <b>La situation est différente
        dans la prévoyance liée (pilier 3a)</b> : sa marge de manœuvre y est <b>limitée par
        les dispositions légales</b>.</p>
        <div class="keybox"><h4>La clause bénéficiaire standard du pilier 3b</h4>
          <p>Une clause bénéficiaire figure en principe <b>dans toutes les propositions</b>
          d'assurance vie. Elle <b>fait foi si le preneur n'en a pas disposé autrement</b>.
          Pour les contrats d'<b>assurance risque décès</b>, elle définit l'ordre
          suivant :</p>
          <p style="text-align:center"><b>1. le conjoint survivant → 2. à défaut, ses
          enfants → 3. à défaut, les parents → 4. puis les frères et sœurs → 5. ensuite les
          autres héritiers.</b></p>
        </div>
        <div class="keybox"><h4>Exemple : Mme Richard et sa fille Bianca</h4>
          <p>Mme Richard élève seule sa fille. Elle conclut une assurance risque décès et
          institue Bianca comme bénéficiaire. À quelles rentes sociales Bianca aurait-elle
          droit si sa mère venait à manquer ?</p>
          <ul>
            <li><b>Si Mme Richard est employée de bureau</b> : rente d'orpheline
            <b>AVS</b>, rente d'orpheline <b>AA</b> en cas de décès par accident, ou rente
            d'orpheline <b>PP</b> en cas de décès des suites d'une maladie.</li>
            <li><b>Si Mme Richard est indépendante</b> : rente d'orpheline <b>AVS</b>
            seulement.</li>
          </ul>
          <p>C'est toute la lacune de l'indépendant résumée en deux lignes — et l'argument
          le plus direct pour une assurance vie privée.</p>
        </div>
        <div class="keybox"><h4>Nouveauté : plus de souplesse dans le 3a dès juin 2027</h4>
          <p>À partir de <b>début juin 2027</b>, les titulaires d'un compte du <b>pilier
          3a</b> bénéficieront d'une <b>plus grande flexibilité</b> pour désigner les
          bénéficiaires de leur capital de prévoyance <b>en cas de décès</b>. Ils pourront
          par exemple désigner <b>leurs enfants comme premiers bénéficiaires, même s'ils
          sont mariés ou vivent en partenariat enregistré</b>.</p>
          <p>Cette marge de manœuvre permet de tenir compte des situations des <b>familles
          recomposées</b>. C'est une nouveauté toute récente : notez bien la date, elle est
          très probablement testable.</p>
        </div>`
    },
    {
      h: "Les trois grandes formes d'assurance vie",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th colspan="2">Assurances de risque</th></tr>
          <tr><th>Assurances risque décès</th><th>Assurances pour incapacité de gain</th></tr>
          <tr>
            <td><b>Protection</b> : les conséquences économiques d'un <b>décès</b>.<br>
            <b>Prestation</b> : la somme convenue échoit au bénéficiaire <b>si l'assuré meurt avant l'échéance du contrat</b>.</td>
            <td><b>Protection</b> : la <b>perte de la capacité de gain</b> due à la maladie ou à un accident.<br>
            <b>Prestation</b> : la somme d'assurance inscrite dans la police. Elle est versée sous forme de <b>rentes payables jusqu'à l'échéance du contrat</b>.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>L'assurance additionnelle qu'il ne faut jamais oublier</h4>
          <p>La plupart des assurances vie prévoient en complément l'<b>assurance de
          libération du paiement des primes en cas d'incapacité de gain</b>. Grâce à cette
          assurance additionnelle, <b>l'assurance principale ne s'éteint pas</b> lorsque
          l'assuré perd sa capacité de gain : l'assureur paie les primes à sa place. Sans
          elle, l'invalidité ferait tomber la prévoyance au moment précis où elle devient
          indispensable.</p>
        </div>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Assurances de capitaux</th><td>
            <b>Protection</b> : elles comprennent une <b>partie épargne</b> et très souvent une <b>partie risque décès</b>. On les appelle aussi <b>assurances constitutives de capital</b>.<br>
            <b>Prestation</b> :
            <ul>
              <li><b>Composante épargne</b> — lorsque l'assuré est <b>en vie à la fin du contrat</b>, la prestation en espèces échoit au <b>preneur d'assurance</b> ou au bénéficiaire désigné dans la police ;</li>
              <li><b>Composante risque décès</b> — lorsque l'assuré <b>décède en cours d'assurance</b>, la somme assurée est versée au <b>bénéficiaire désigné</b> dans la police.</li>
            </ul>
          </td></tr>
          <tr><th>Assurances de rentes vieillesse<br><i>(rentes viagères)</i></th><td>
            <b>Protection</b> : la personne assurée <b>achète une rente</b> qui lui sera versée à partir de la date convenue.<br>
            <b>Prestation</b> :
            <ul>
              <li>à la date prévue, l'assureur verse une rente du montant convenu, <b>aussi longtemps que le contrat le prévoit</b> — la plupart du temps <b>la vie durant</b>. Les rentes sont versées <b>périodiquement</b> ;</li>
              <li>lorsque l'assuré <b>décède avant d'avoir épuisé le capital</b> qu'il a versé ou accumulé, l'assureur rembourse le bénéficiaire désigné dans la police, conformément aux conventions (police et CGA). Ce remboursement s'appelle la <b>restitution</b>.</li>
            </ul>
          </td></tr>
        </table></div>`
    },
    {
      h: "Les modes de paiement de la prime",
      html: `
        <p>Le preneur d'assurance a le choix entre <b>deux modes</b> de paiement.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Prime annuelle</th><th>Prime unique</th></tr>
          <tr>
            <td>Le preneur paie la prime convenue <b>une fois par année</b> pendant toute la
            durée de l'assurance. Elle peut être <b>fragmentée</b> — versement trimestriel
            par exemple — si le client le désire, moyennant toutefois une <b>légère
            augmentation de la prime</b> pour les frais supplémentaires.<br>
            Très répandue dans les <b>assurances de risque pur</b> et dans les
            <b>assurances de capitaux</b>.</td>
            <td>Le preneur paie la prime intégrale <b>en une seule fois au début du
            contrat</b>. Les montants sont la plupart du temps très importants, surtout
            lorsqu'ils sont affectés à l'<b>achat de rentes de vieillesse</b> — et en partie
            aussi lorsque le preneur choisit ce mode au lieu de la prime annuelle dans les
            assurances de capitaux.</td>
          </tr>
          <tr>
            <td><i><b>Mme Burdet</b> a conclu une assurance de capitaux dont l'échéance
            coïncide avec le début de sa retraite. Elle devra payer <b>6 000 fr.</b> de
            prime par an jusqu'à l'expiration du contrat.</i></td>
            <td><i><b>M. Simon</b> vient de faire un héritage. Comme il pense à une retraite
            anticipée, il l'investit dans l'achat d'une <b>assurance de rentes</b> pour
            combler la perte de gain jusqu'à l'ouverture de son droit à la retraite.</i></td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Le dépôt de primes</h4>
          <p>C'est un <b>compte que l'assureur ouvre et tient au nom de l'assuré</b>. Le
          client peut l'alimenter <b>quand il veut et du montant qu'il veut</b>, et les
          sommes versées sont <b>productives d'intérêts</b> — comme un compte d'épargne. La
          prime est <b>prélevée sur ce compte une fois par année</b>, à la date de son
          exigibilité.</p>
          <p>Une seule limite : le preneur <b>ne peut pas créditer ce compte d'un montant
          supérieur au total de toutes les futures primes</b>. Le dépôt sert à payer des
          primes, pas à placer de l'argent.</p>
        </div>`
    },
    {
      h: "Les trois éléments de la prime",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Prime =</th><th>Prime de risque</th><th>+</th><th>Prime d'épargne</th><th>+</th><th>Prime de frais</th></tr>
        </table></div>
        <p><b>La prime de risque</b> est la partie affectée à la <b>couverture des risques
        assurés</b>. Elle se calcule sur la base de <b>tables</b> indiquant les probabilités
        de décès (assurance risque décès) ou les probabilités d'invalidité (assurance en cas
        d'invalidité), établies à partir de <b>données statistiques</b>. Le <b>montant de la
        prestation</b>, l'<b>âge</b> et le <b>sexe</b> de l'assuré sont également des
        facteurs déterminants.</p>
        <p><b>La prime d'épargne</b> joue un rôle important dans les <b>assurances
        constitutives de capital</b>. C'est elle qui, année après année, <b>forme le
        capital</b> versé à l'expiration du contrat : plus elle est élevée, plus le capital
        est important.</p>
        <div class="keybox"><h4>Le taux technique et la réserve mathématique</h4>
          <p>Les assureurs vie rémunèrent les primes d'épargne à un <b>taux minimal fixé à
          la conclusion du contrat</b> : c'est le <b>taux technique</b>. Il doit avoir été
          <b>approuvé par la FINMA</b>, et il est en général <b>inférieur</b> aux taux
          pratiqués sur le marché des capitaux.</p>
          <p>Pourquoi cette prudence ? Parce que l'assureur doit fixer <b>un seul taux pour
          toute la durée du contrat</b> — en général longue — <b>sans pouvoir prévoir
          l'évolution des taux du marché</b> pendant cette période.</p>
          <p>Les primes d'épargne et les intérêts produits par leur rémunération au taux
          technique constituent la <b>réserve mathématique</b>, aussi appelée <b>capital de
          couverture</b>. <b>À la fin du contrat, elle doit correspondre à la somme
          d'assurance.</b></p>
        </div>
        <p><b>La prime de frais</b> couvre les coûts, formés des <b>frais d'acquisition,
        d'encaissement et d'administration</b>. Les assureurs en répercutent une partie sur
        les assurés.</p>`
    },
    {
      h: "Les excédents et la participation aux excédents",
      html: `
        <p>Les assureurs vie doivent garantir la <b>prestation convenue</b> et la <b>même
        prime</b> pendant toute la durée du contrat — une très longue période, puisque la
        plupart des assurances vie sont conclues pour <b>10 à 30 ans</b>.</p>
        <p>Bien des choses peuvent arriver en si longtemps. C'est pourquoi les assureurs
        doivent être <b>très prudents</b> dans leurs calculs : ils s'accordent une <b>marge
        de sécurité</b> en <b>surévaluant les coûts et les risques</b> et en
        <b>sous-estimant le rendement des capitaux</b> — l'intérêt technique. Ils peuvent
        ainsi fournir les prestations promises même au prix de fluctuations défavorables.</p>
        <p>Les affaires se déroulant en général <b>mieux que prévu</b> grâce à ces
        hypothèses prudentes, les assureurs bouclent leur exercice sur des <b>excédents</b>.
        Ils peuvent découler de <b>trois sources</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Source</th><th>Origine</th></tr>
          <tr><td><b>Excédent sur primes de risque</b></td><td>Le <b>cours du risque a été plus favorable</b> que ce que l'assureur avait calculé dans sa tarification.</td></tr>
          <tr><td><b>Excédent sur primes d'épargne</b></td><td>La <b>différence entre le taux du marché et le taux technique</b> : lorsque les taux du marché sont plus élevés, le rendement dépasse le taux technique.</td></tr>
          <tr><td><b>Excédent sur primes de frais</b></td><td>Les <b>frais effectifs</b> de l'assureur se révèlent <b>inférieurs à ceux qu'il avait prévus</b>.</td></tr>
        </table></div>
        <div class="keybox"><h4>Ce qui est garanti et ce qui ne l'est pas</h4>
          <p>La participation aux excédents <b>n'est pas garantie</b> : l'assureur ne les
          répartit que <b>s'il a effectivement bouclé son exercice sur des excédents</b>.
          Les clients ne doivent pas compter les recevoir chaque année.</p>
          <p>Mais <b>ce qui a été donné ne peut être repris</b> : les parts d'excédents
          redistribués <b>appartiennent aux clients</b>, et l'assureur ne peut en exiger le
          remboursement si ses affaires se dégradent par la suite.</p>
        </div>
        <p><b>Trois modes de répartition</b> des parts aux excédents :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Mode</th><th>Mécanisme</th></tr>
          <tr><td><b>Le bonus</b>, ou accumulation des parts</td><td>Accumulation des excédents sur un <b>compte rémunéré</b>.</td></tr>
          <tr><td><b>La bonification d'épargne</b>, ou augmentation de la somme d'assurance</td><td>Augmentation de la <b>prestation</b>. Ce mode est <b>plutôt rare</b>.</td></tr>
          <tr><td><b>La réduction de la prime</b></td><td>Imputation des excédents <b>sur la prime</b> : les parts en sont déduites, et le client paie l'année suivante une prime réduite du montant qui lui a été redistribué.</td></tr>
        </table></div>
        <div class="keybox"><h4>Les deux exemples chiffrés</h4>
          <ul>
            <li><b>Accumulation des parts</b> — l'assurance de <b>M. Tille</b>, conclue il y
            a 20 ans, arrive à échéance. L'assureur lui verse la somme d'assurance garantie
            par contrat de <b>100 000 fr.</b>, <b>plus</b> les parts aux excédents accumulées
            pendant toute la durée du contrat, soit <b>15 000 fr.</b></li>
            <li><b>Réduction de la prime</b> — <b>M. Valois</b> paie chaque année
            <b>1 000 fr.</b> de prime. Sa participation aux excédents se monte une année à
            <b>80 fr.</b> : l'année suivante, il ne paiera plus que <b>920 fr.</b></li>
          </ul>
        </div>
        <p><b>Financement.</b> Les assurances vie sont financées selon le <b>système de la
        capitalisation</b>. Dans les <b>assurances de capitaux et les rentes viagères</b>,
        les primes servent à constituer la <b>réserve mathématique</b> qui financera les
        prestations exigibles ; dans les <b>assurances de risques</b>, elles servent à
        constituer des <b>réserves</b>.</p>`
    },
    {
      h: "La conclusion du contrat : les trois étapes",
      html: `
        <p>Les règles sont en principe les mêmes que pour tout contrat d'assurance privée.
        Le preneur doit remplir une <b>proposition d'assurance</b> et l'envoyer à l'assureur
        sur le <b>formulaire prévu à cet effet</b>. Après examen, l'assureur décide s'il
        l'accepte, la refuse, ou s'il y a lieu de faire des réserves.</p>
        <div class="keybox"><h4>Les délais de réponse</h4>
          <p>L'assureur a <b>14 jours</b> pour faire connaître sa décision. Ce délai est
          <b>prolongé à 4 semaines lorsqu'un examen médical est exigé</b>.</p>
        </div>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>1<sup>re</sup> étape<br>Envoi de la proposition</th>
            <td>En vertu de la <b>LCA</b>, le proposant est tenu de <b>communiquer par
            écrit</b> à l'assureur <b>toutes les informations importantes</b> pour
            l'évaluation du risque. Il doit répondre de manière <b>précise et conforme à la
            vérité</b> aux questions du formulaire. Pour les assurances sur la vie, sont
            particulièrement importants : l'<b>état de santé</b> de l'assuré, <b>mais aussi
            sa situation économique</b>.</td>
          </tr>
          <tr>
            <th>2<sup>e</sup> étape<br>Examen de la proposition</th>
            <td>L'assureur examine la proposition sous l'angle à la fois <b>médical</b> et
            <b>économique</b>.
              <ul>
                <li><b>Médical</b> : se faire une idée de l'état de santé du proposant.
                Lorsque la <b>somme assurée n'est pas très importante</b>, l'assureur s'en
                tient aux <b>déclarations écrites</b>. Il exige un <b>examen médical</b>
                lorsque la somme est élevée — la limite dépend du type d'assurance et de la
                politique de l'entreprise ; dans les assurances risque décès, l'examen est
                exigé <b>à partir de 250 000 fr. environ</b>.</li>
                <li><b>Économique</b> : l'assurance demandée est-elle judicieuse ? Le
                proposant est-il <b>surassuré</b>, ou existe-t-il des indices permettant de
                penser que son but est de <b>profiter injustement de l'assurance</b> au
                détriment de la communauté des assurés ? Il s'agit là d'un <b>risque
                typiquement subjectif</b>.</li>
              </ul>
              <p>L'analyse a un caractère <b>actuariel</b>. L'assureur doit en outre
              s'assurer qu'elle ne contrevient pas aux normes de la <b>LBA</b> : il doit
              surtout <b>vérifier l'authenticité des documents du preneur d'assurance et du
              bénéficiaire</b>.</p>
            </td>
          </tr>
          <tr>
            <th>3<sup>e</sup> étape<br>Décision</th>
            <td>L'assureur peut réagir de <b>trois manières</b> :
              <ul>
                <li><b>Accepter</b> la proposition ;</li>
                <li><b>Accepter</b> en y mettant :
                  <ul>
                    <li>une <b>réserve</b> — à condition par exemple qu'une certaine maladie ne se déclare pas dans les <b>5 premières années</b> du contrat ; et / ou</li>
                    <li>une <b>exclusion</b> — un certain risque ne sera pas couvert <b>pendant toute la durée du contrat</b> ; et / ou</li>
                    <li>une <b>surprime</b> — supplément de prime pour risque de santé prévisible ;</li>
                  </ul>
                </li>
                <li><b>Refuser</b> la proposition.</li>
              </ul>
            </td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Réserve, exclusion, surprime : la nuance</h4>
          <p>La <b>réserve</b> est <b>temporaire</b> (5 ans par exemple) et conditionnelle.
          L'<b>exclusion</b> vaut <b>toute la durée</b> du contrat. La <b>surprime</b> ne
          retire rien de la couverture : elle la fait simplement payer plus cher.</p>
        </div>`
    },
    {
      h: "Résiliation anticipée, rachat et transformation",
      html: `
        <p>Les assurances vie impliquent un <b>engagement financier de longue durée</b> —
        les contrats courant sur 20, 30 ans et plus ne sont pas rares. En contrepartie, ils
        bénéficient d'une protection appropriée à leurs besoins… <b>du moins à ceux de
        l'époque où le contrat a été conclu</b>. Par la suite, la situation peut varier
        voire changer du tout au tout :</p>
        <ul>
          <li>l'assuré ne peut ou ne veut plus payer les primes en raison de <b>difficultés
          financières</b> ;</li>
          <li>ou son <b>besoin de protection a changé</b> — mariage, charge d'enfants,
          ouverture d'un magasin, création de sa propre entreprise.</li>
        </ul>
        <p>Trois instruments répondent à ces situations, tous <b>réglés par la LCA</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>La résiliation anticipée</th>
            <td>La LCA prévoit que le preneur <b>peut résilier le contrat après un an</b>,
            <b>par écrit ou par tout autre moyen permettant d'en établir la preuve par un
            texte</b>, <b>quelle que soit la durée convenue</b>, lorsqu'il a <b>payé la
            première prime annuelle</b>.</td>
          </tr>
          <tr>
            <th>Le rachat<br><i>(extinction de l'assurance)</i></th>
            <td>Le rachat <b>n'est possible que pour les assurances dont les prestations
            sont financées par la réserve mathématique</b> : les <b>assurances de
            capitaux</b> et les <b>assurances de rentes viagères avec restitution</b>.<br>
            La <b>valeur de rachat</b> correspond en principe à la <b>réserve
            mathématique</b> nécessaire au paiement de la prestation assurée, y compris les
            éventuelles parts aux excédents. L'assureur <b>déduit de ce montant les frais
            d'acquisition non amortis</b> — c'est pourquoi la valeur de rachat est <b>très
            peu élevée en début de contrat</b>.</td>
          </tr>
          <tr>
            <th>La transformation<br><i>(en assurance libérée du paiement des primes)</i></th>
            <td>L'assurance est transformée en une assurance <b>de même nature et de même
            durée</b>, à la différence que l'assuré <b>ne doit plus verser de primes</b>.<br>
            Les primes déjà versées sont utilisées comme <b>prime unique</b> et créditées de
            l'<b>intérêt technique</b> jusqu'à la fin du contrat. La <b>prestation est
            réduite</b> en fonction de la réserve mathématique ainsi constituée — et elle est
            <b>d'autant plus faible que le contrat en est à ses débuts</b>.</td>
          </tr>
        </table></div>
        <p>Les transformations ont principalement lieu :</p>
        <ul>
          <li><b>sur initiative de l'assureur</b>, lorsque le preneur n'a toujours pas payé
          la prime à l'expiration du <b>délai de grâce</b> malgré la <b>sommation écrite</b>
          de l'assureur — avec fixation d'un délai supplémentaire et mention de la
          transformation ;</li>
          <li>dans les assurances <b>ayant une valeur de rachat</b>, mais seulement <b>à la
          demande du client</b> ;</li>
          <li>dans les <b>assurances de risque pur</b>.</li>
        </ul>
        <div class="keybox"><h4>La LCA pose un minimum, les CGA font souvent mieux</h4>
          <p>La renonciation, le rachat et la transformation sont les moyens prévus par la
          <b>LCA</b> pour se départir d'un contrat ou le modifier. <b>Ce ne sont pas les
          seuls</b> : les assureurs prévoient dans leurs CGA et leurs CPA des solutions plus
          avantageuses pour les clients — par exemple la <b>prise en compte des cotisations
          déjà versées</b> et la <b>garantie d'assurabilité</b>.</p>
        </div>`
    },
    {
      h: "Les assurances vie qualifiées",
      html: `
        <p>Par <b>assurances vie qualifiées</b>, on entend les assurances sur la vie dans
        lesquelles le preneur d'assurance supporte un <b>risque de perte dans le processus
        d'épargne</b>, ainsi que les <b>opérations de capitalisation</b> et les
        <b>opérations tontinières</b> (<b>art. 39a LSA</b>).</p>
        <div class="keybox"><h4>Les opérations tontinières</h4>
          <p>Ce sont des contrats qui prévoient que les versements opérés par les personnes
          assurées soient <b>capitalisés en commun</b> ; les contrats règlent aussi la
          répartition de l'avoir ainsi constitué, soit entre les <b>survivants</b>, soit
          entre les <b>ayants droit des personnes décédées</b>.</p>
        </div>
        <p><b>L'élément déterminant</b> pour l'assujettissement aux nouvelles <b>normes de
        protection de la clientèle</b> de la LSA est le <b>risque de perte potentiel dans le
        processus d'épargne</b>. L'assurance vie liée à des fonds en est l'exemple type :
        c'est l'assuré qui porte le risque de placement.</p>
        <p>Avant la conclusion d'une assurance vie qualifiée, il convient, sur le point de
        vente, de remettre au client une <b>feuille d'information de base</b> et d'effectuer
        une <b>vérification du caractère approprié</b>.</p>`
    },
    {
      h: "La feuille d'information de base",
      html: `
        <p>Elle contient toutes les indications essentielles permettant aux preneurs de
        <b>comparer des assurances similaires</b> (<b>art. 39c LSA</b>) :</p>
        <ul>
          <li>le <b>nom de l'assurance</b> et l'<b>identité de l'entreprise</b> qui la
          propose ;</li>
          <li>le <b>type et les caractéristiques</b> de l'assurance ;</li>
          <li>le <b>profil de risque et de rendement</b>, avec la mention de la <b>perte
          maximale sur le capital investi</b> qui menace les preneurs ;</li>
          <li>les <b>coûts</b> de l'assurance ;</li>
          <li>les informations sur les <b>autorisations et approbations</b> liées à
          l'assurance.</li>
        </ul>
        <p>Elle doit être <b>compréhensible</b> et constituer un <b>document à part
        entière</b>, qui se distingue clairement du <b>matériel publicitaire</b>.</p>
        <div class="keybox"><h4>La sanction</h4>
          <p>Quiconque fournit des indications <b>inexactes, trompeuses ou non conformes aux
          exigences légales</b> dans la feuille d'information de base <b>répond du dommage
          ainsi causé</b> (<b>art. 39g LSA</b>). C'est une responsabilité personnelle, pas
          une simple règle de forme.</p>
        </div>
        <p><b>Les obligations de l'intermédiaire.</b> Lorsqu'ils recommandent une assurance
        vie qualifiée, les entreprises d'assurance et les intermédiaires mettent
        <b>gratuitement</b> la feuille d'information de base à disposition <b>avant la
        conclusion du contrat</b>. Les entreprises informent également les preneurs des
        <b>rémunérations acceptées de tiers</b> en lien avec des assurances vie qualifiées
        (<b>art. 39h LSA</b>).</p>
        <p><b>La publicité</b> pour des assurances vie qualifiées doit être <b>clairement
        identifiable</b> comme telle. Elle doit <b>mentionner la feuille d'information de
        base et la manière de l'obtenir</b>, et son contenu doit <b>concorder</b> avec les
        indications qui y figurent.</p>`
    },
    {
      h: "La vérification du caractère approprié et la documentation",
      html: `
        <p>Avant de recommander une assurance vie qualifiée, l'entreprise d'assurance ou
        l'intermédiaire doivent se renseigner sur les <b>connaissances et l'expérience</b>
        du preneur d'assurance et vérifier si l'assurance en question est <b>appropriée</b>
        pour lui (<b>art. 39j LSA</b>).</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation</th><th>Obligation</th></tr>
          <tr><td><b>Estimation négative</b></td><td>Ils doivent lui <b>déconseiller</b> la conclusion d'un contrat.</td></tr>
          <tr><td><b>Informations insuffisantes</b></td><td>Ils doivent <b>signaler au preneur qu'ils ne procéderont pas</b> à la vérification du caractère approprié.</td></tr>
        </table></div>
        <div class="keybox"><h4>Les deux soupapes</h4>
          <ul>
            <li>Lorsque l'assurance vie qualifiée est conclue <b>à la demande du preneur
            d'assurance et sans conseil personnalisé préalable</b>, la vérification <b>n'est
            pas nécessaire</b>.</li>
            <li>Un <b>manque de connaissances et d'expériences peut être compensé</b> par les
            renseignements pris par le preneur d'assurance lui-même.</li>
          </ul>
        </div>
        <p><b>La documentation.</b> L'entreprise ou l'intermédiaire <b>documente de manière
        appropriée</b> : l'assurance vie qualifiée qui a été conclue, les connaissances et
        l'expérience du preneur qu'ils ont constatées, la <b>non-vérification</b> du
        caractère approprié, et le fait qu'ils ont <b>déconseillé</b> au preneur de conclure.
        <b>Sur demande, les preneurs reçoivent une copie de la documentation.</b></p>
        <div class="keybox"><h4>Ce que cela change pour vous, intermédiaire</h4>
          <p>Pour une assurance vie qualifiée, trois gestes sont désormais obligatoires
          <b>avant</b> la signature : remettre la <b>feuille d'information de base</b>
          gratuitement, procéder à la <b>vérification du caractère approprié</b>, et
          <b>documenter</b> le tout — y compris lorsque vous avez déconseillé la conclusion
          ou renoncé à vérifier. Et le client peut en demander copie.</p>
        </div>`
    },
    {
      h: "L'assurance vie, instrument diversifié et outil de crédit",
      html: `
        <p>Selon sa conception, l'assurance vie permet de poursuivre des objectifs très
        différents. À chaque besoin correspond un instrument :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Prestation recherchée</th><th>Instrument</th></tr>
          <tr><td>Prestation en espèces versée au <b>bénéficiaire en cas de décès</b> de l'assuré</td><td><b>Assurances risque décès</b></td></tr>
          <tr><td>Prestation en espèces en cas d'<b>incapacité de gain</b> de l'assuré</td><td><b>Assurances pour incapacité de gain</b></td></tr>
          <tr><td><b>Constitution d'un capital</b> pendant la durée de l'assurance</td><td><b>Assurances de capitaux</b></td></tr>
          <tr><td><b>Revenu de substitution</b> en cas de perte de gain</td><td><b>Assurances rentes de vieillesse</b></td></tr>
        </table></div>
        <div class="keybox"><h4>La grille de conseil en quatre lignes</h4>
          <p>Ce tableau est l'outil de vente le plus direct de toute la leçon : on part
          <b>du besoin du client</b>, pas du produit. « De quoi avez-vous besoin —
          protéger vos proches, protéger votre revenu, constituer un capital, ou remplacer
          un revenu ? » Chacune des quatre réponses désigne un produit et un seul.</p>
          <p>Et rappelez-vous le quatrième usage, hors prévoyance : l'assurance vie sert
          aussi d'<b>instrument de crédit</b> — nantie en garantie d'un prêt ou d'une
          hypothèque.</p>
        </div>`
    }
,
    {
      h: "L'assurance vie comme instrument de prévoyance privée",
      html: `
        <p>L'assurance vie est un instrument important de la prévoyance individuelle et par
        conséquent du 3<sup>e</sup> pilier : elle <b>complète la protection des assurances
        sociales et en comble les lacunes</b>. Trois besoins, qui peuvent se combiner
        (« et / ou ») :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Invalidité</th>
            <td>L'assurance vie protège l'assuré <b>et sa famille</b> des conséquences
            économiques d'une éventuelle <b>incapacité de gain</b>.</td>
          </tr>
          <tr>
            <th>Décès</th>
            <td>Elle permet à l'assuré de pourvoir aux besoins financiers de <b>sa famille
            et aussi d'autres personnes</b> au cas où il décéderait. La prestation en
            espèces permet par exemple au bénéficiaire :
              <ul>
                <li>de <b>payer les impôts successoraux</b> ;</li>
                <li>d'<b>amortir l'hypothèque d'une maison</b>, évitant ainsi de devoir la vendre ;</li>
                <li>de <b>poursuivre des études</b>.</li>
              </ul>
              Cette sécurité financière est <b>ouverte à tous</b> : aux couples mariés comme
              à ceux qui vivent en <b>union libre</b> ou sous d'autres formes de communauté.
            </td>
          </tr>
          <tr>
            <th>Formation d'un capital<br><i>pour la prévoyance vieillesse ou pour d'autres objectifs</i></th>
            <td>L'assurance vie est aussi un <b>moyen d'épargne</b> pour des objectifs à
            atteindre, par exemple :
              <ul>
                <li><b>acquérir son propre logement</b> ;</li>
                <li><b>prendre une retraite anticipée</b> — capital ou <b>rente pont</b> jusqu'à l'ouverture du droit à la retraite ;</li>
                <li><b>disposer de moyens supplémentaires à la retraite</b>, en capital ou en rentes, en plus des prestations de l'assurance sociale.</li>
              </ul>
            </td>
          </tr>
        </table></div>
        <div class="keybox"><h4>L'argument de conseil le plus fort de cette page</h4>
          <p>« Cette sécurité financière est ouverte à tous, aux couples mariés <b>comme à
          ceux qui vivent en union libre</b>. » C'est exactement là que les assurances
          sociales s'arrêtent : <b>le concubin n'a droit à rien</b> ni de l'AVS ni, sauf
          règlement surobligatoire, de la PP. L'assurance vie privée est le seul instrument
          qui le protège.</p>
        </div>`
    },
    {
      h: "L'assurance vie comme instrument de crédit et de nantissement",
      html: `
        <p>La prévoyance n'est pas le seul objectif d'une assurance vie : elle peut aussi
        être utilisée comme <b>instrument de crédit</b> ou être <b>mise en gage</b>. Deux
        formes sont les plus connues.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Le prêt sur police</th>
            <td>Celui qui conclut une assurance vie du <b>pilier 3b avec composante
            d'épargne</b> reçoit le capital accumulé à la fin du contrat. <b>S'il a besoin
            de cet argent avant l'échéance</b>, il peut contracter un prêt <b>auprès de
            l'assureur</b> ; ce prêt est <b>garanti par la police</b>.<br>
            L'assuré doit payer, <b>en plus de ses primes</b>, les <b>intérêts</b> de
            l'argent prêté. Le prêt peut être remboursé, mais l'assuré peut aussi
            <b>attendre la fin du contrat</b> : il ne recevra alors que le <b>capital
            restant</b>, c'est-à-dire la somme d'assurance <b>moins le montant du
            prêt</b>.</td>
          </tr>
          <tr>
            <th>Le nantissement de la police</th>
            <td>Les banques n'accordent de crédits que sur présentation d'une <b>sûreté</b>.
            L'assurance vie peut être utilisée comme <b>gage</b> : c'est le nantissement de
            la police. Lorsque la prestation devient exigible — en cas de décès par
            exemple — <b>l'argent revient au créancier gagiste</b>, en remboursement du
            crédit ouvert.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Prêt sur police ou nantissement : à qui s'adresse-t-on</h4>
          <p>Dans le <b>prêt sur police</b>, le prêteur est <b>l'assureur lui-même</b> et
          l'argent sert à l'assuré. Dans le <b>nantissement</b>, le prêteur est un
          <b>tiers</b> — typiquement une banque — et la police ne fait que <b>garantir</b>
          son crédit. Dans les deux cas, la prestation finale est amputée d'autant.</p>
        </div>`
    },
    {
      h: "Les quatre avantages propres à l'assurance vie",
      html: `
        <p>L'assurance vie présente toute une série d'avantages qui la distinguent en partie
        des autres instruments de prévoyance et de placements de capitaux :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Privilèges en droit successoral</th><th>Privilèges en droit des poursuites</th><th>Privilèges fiscaux</th><th>Sécurité</th></tr>
        </table></div>
        <p><b>1. Les privilèges en droit successoral.</b> Lorsqu'un assuré décède, ses
        héritiers héritent <b>automatiquement de sa fortune comme de ses dettes</b>, et ils
        sont <b>solidairement responsables</b> des obligations <b>avec tous leurs
        biens</b>. Le défunt peut ne laisser que des dettes : le cas échéant, les héritiers
        ont le droit de <b>répudier la succession</b>, c'est-à-dire de renoncer à
        l'héritage.</p>
        <div class="keybox"><h4>Le privilège successoral en une phrase</h4>
          <p><b>La renonciation à la succession n'affecte pas les assurances vie.</b> Si les
          bénéficiaires sont le <b>conjoint survivant</b>, les <b>enfants ou
          petits-enfants</b>, les <b>parents</b>, ou les <b>frères et sœurs</b>, ils
          <b>toucheront la prestation quand bien même ils ont répudié la
          succession</b>.</p>
          <p><b>Exemple : M. Rostand</b> meurt en laissant une femme, deux enfants et des
          dettes dépassant largement son avoir. Sa femme et ses enfants <b>répudient la
          succession</b>, et l'office des poursuites se saisit des biens du défunt pour les
          réaliser. <b>L'assurance vie conclue en faveur de sa femme et de ses enfants est
          le seul bien qui ne sera pas réalisé</b> : ils recevront la somme d'assurance
          <b>immédiatement après le décès</b>, bien qu'ayant répudié la succession.</p>
        </div>
        <p><b>2. Le privilège en droit des poursuites</b> (privilège en cas de faillite).
        Les personnes qui ne paient pas leurs dettes sont mises en poursuite à la demande
        des créanciers. Selon la situation, les valeurs patrimoniales du débiteur sont
        <b>saisies</b> — poursuite par voie de saisie, pour les personnes privées — ou
        tombent dans la <b>masse en faillite</b> — poursuite par voie de faillite, pour les
        entreprises.</p>
        <p>Les polices d'assurance <b>peuvent</b> être saisies ou tomber dans la masse en
        faillite. Mais la <b>LCA prévoit quelques exceptions</b> : une de ses dispositions
        <b>privilégie le conjoint et / ou les enfants</b> du preneur d'assurance
        <b>lorsqu'ils ont été désignés comme bénéficiaires prioritaires</b>. Dans ce cas,
        <b>la police ne peut pas être saisie ni tomber dans la masse en faillite</b>.</p>
        <div class="keybox"><h4>Exemple : M. Faro</h4>
          <p>Il a conclu une assurance de capitaux avec clause bénéficiaire pour sa femme et
          ses deux enfants : à son décès, sa femme doit recevoir la moitié de la somme et
          ses enfants l'autre moitié. Ayant perdu beaucoup d'argent en bourse, il ne peut
          plus payer ses factures et il est mis en poursuite. L'office saisit son salaire et
          ses valeurs patrimoniales.</p>
          <p><b>Normalement, l'assurance vie devrait être saisie</b> : elle a une valeur de
          rachat, et cette valeur représente une valeur patrimoniale. <b>Tel ne sera
          pourtant pas le cas.</b> Mme Faro et ses enfants ayant été institués bénéficiaires,
          ils profitent du privilège en droit des poursuites : <b>la valeur de rachat ne
          sera pas réalisée et l'assurance reste dans les mains des Faro</b>.</p>
        </div>
        <p><b>3. Les privilèges de droit fiscal.</b> Les assurances vie bénéficient de
        plusieurs avantages fiscaux en raison de leur appartenance à <b>deux
        prévoyances</b> : celle du <b>pilier 3a</b> et celle du <b>pilier 3b</b>. Le détail
        fait l'objet d'une leçon séparée.</p>
        <p><b>4. La sécurité.</b> Les assurances vie sont avant tout des produits fiables :
        <b>la Suisse n'a connu jusqu'ici aucun cas de faillite d'un assureur vie</b>, la loi
        leur imposant des règles particulièrement strictes. Les placements des capitaux sont
        également sûrs : <b>le taux technique est garanti pour toute la durée du
        contrat</b>, de sorte que le client n'a pas à craindre les fluctuations du marché.
        De plus, il <b>participe aux excédents</b> — dont le montant, lui, <b>n'est pas
        garanti</b>.</p>
        <div class="keybox"><h4>Le couple à retenir sur la sécurité</h4>
          <p><b>Le taux technique est garanti ; les excédents ne le sont pas.</b> C'est la
          phrase qui résume toute la promesse d'une assurance vie classique — un plancher
          sûr, et un bonus incertain par-dessus.</p>
        </div>`
    },
    {
      h: "Récapitulation des bases de l'assurance vie",
      html: `
        <p>La synthèse reprend les six bases légales, la personne assurée, les
        bénéficiaires, les quatre formes et leurs prestations. Elle apporte <b>trois
        précisions</b> que le corps du cours laissait implicites.</p>
        <div class="keybox"><h4>Sur le dépôt de primes</h4>
          <p>« À la demande du client, un dépôt de primes peut être ouvert en son nom.
          L'assuré peut l'alimenter comme bon lui semble. Les primes sont <b>débitées</b> du
          dépôt. <b>L'avoir sur ce compte ne doit toutefois pas dépasser le montant total
          des primes encore exigibles.</b> » Noter la formulation : ce sont les primes
          <b>encore exigibles</b>, donc celles qui restent à payer — pas le total depuis le
          début du contrat.</p>
        </div>
        <div class="keybox"><h4>Sur le bonus (accumulation des parts)</h4>
          <p>Les excédents sont accumulés sur un <b>compte séparé productif d'intérêts</b>,
          et <b>l'avoir final sera versé à l'assuré en même temps que la somme d'assurance
          convenue</b>. C'est exactement ce qui se passe dans l'exemple de M. Tille :
          100 000 fr. de somme assurée <b>plus</b> 15 000 fr. d'excédents accumulés, versés
          ensemble à l'échéance.</p>
        </div>
        <div class="keybox"><h4>Sur le financement</h4>
          <p>Avec les primes qu'il encaisse, l'assureur constitue <b>la réserve
          mathématique</b> pour les assurances de capitaux et les rentes viagères, et
          <b>des réserves</b> pour les assurances de risques. Les deux mots ne sont pas
          interchangeables : la <b>réserve mathématique</b> est individuelle et doit
          correspondre à la somme d'assurance à l'échéance ; les <b>réserves</b> des
          assurances de risque sont collectives.</p>
        </div>`
    }
,
    {
      h: "L'assurance risque décès : structure de base et variantes",
      html: `
        <p>Trois familles de contrats composent cette leçon : l'<b>assurance risque
        décès</b>, la <b>protection contre l'incapacité de gain</b>, et les <b>assurances
        de capitaux et rentes de vieillesse</b>.</p>
        <p>L'assurance risque décès est un produit qui a donné naissance à de nombreux
        autres, mais toutes les variantes ont la même <b>structure de base</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Événement assuré</th><td>Le <b>décès de la personne assurée pendant la durée du contrat</b> d'assurance.</td></tr>
          <tr><th>Prestation d'assurance</th><td>Versement de la prestation en espèces <b>définie dans les CGA et concrétisée dans la police</b>.</td></tr>
          <tr><th>Destinataire</th><td>Le ou les <b>bénéficiaire(s)</b>.</td></tr>
        </table></div>
        <p>Les variations se répartissent sur <b>deux axes</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th colspan="2">Variantes quant au <b>nombre de personnes assurées</b></th><th colspan="2">Variantes quant à la <b>prestation d'assurance</b></th></tr>
          <tr><td>Sur une tête</td><td>Sur deux têtes</td><td>Capital décès <b>constant</b></td><td>Capital décès <b>décroissant</b></td></tr>
        </table></div>`
    },
    {
      h: "Risque décès sur une tête ou sur deux têtes",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Sur une tête</th><th>Sur deux têtes</th></tr>
          <tr><td><b>Est assuré</b></td><td>Une personne</td><td>Deux personnes</td></tr>
          <tr><td><b>Événement assuré</b></td><td>Décès de la personne assurée</td><td><b>Décès de l'une d'entre elles</b></td></tr>
          <tr><td><b>Bénéficiaire</b></td><td>La ou les personnes désignées dans la police</td><td>La ou les personnes désignées dans la police ; <b>en règle générale l'autre personne, qui reste en vie</b></td></tr>
          <tr><td><b>Prestation</b></td><td colspan="2">La prestation en espèces inscrite dans la police</td></tr>
          <tr>
            <td><b>Champ d'application</b></td>
            <td>Protection des personnes dont <b>l'assuré est le soutien financier</b>.<br>
            <i>Une personne, soutien de famille, veut protéger les siens — son conjoint et
            ses enfants non actifs — des conséquences économiques de son décès.</i></td>
            <td><b>Deux personnes financièrement indépendantes l'une de l'autre</b> désirent
            se protéger <b>mutuellement</b> des conséquences économiques du décès de l'une
            d'entre elles.<br>
            <i>Les personnes mariées ou vivant en union libre s'assurent mutuellement une
            sécurité économique. Deux <b>associés en affaires</b> assurent la survie
            financière de l'affaire qu'ils ont créée en commun.</i></td>
          </tr>
        </table></div>
        <div class="keybox"><h4>La logique de la distinction</h4>
          <p><b>Une tête = une dépendance</b> : quelqu'un fait vivre d'autres personnes, et
          on protège ces personnes. <b>Deux têtes = une réciprocité</b> : deux personnes
          indépendantes se couvrent l'une l'autre, et c'est le survivant qui touche. C'est
          la forme des couples à deux revenus et des associés.</p>
        </div>`
    },
    {
      h: "Capital constant ou capital décroissant",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Capital constant</th>
            <td>La somme d'assurance <b>reste la même pendant toute la durée</b> de
            l'assurance — d'où le terme. En cas de décès, la prestation est versée sous
            forme de capital appelé <b>capital décès</b>.</td>
          </tr>
          <tr>
            <th>Capital décroissant</th>
            <td>Il est convenu à la conclusion du contrat que la somme d'assurance
            <b>diminuera d'année en année d'un même montant</b>. Le capital décès qui échoit
            au bénéficiaire se réduit d'autant <b>dès la fin de la première année</b>
            d'assurance.</td>
          </tr>
        </table></div>
        <p>Dans les <b>deux cas</b>, la participation aux excédents est en règle générale
        redistribuée selon la <b>méthode de la réduction des primes</b> : la part allouée
        est déduite de la prime de la période suivante.</p>
        <div class="keybox"><h4>Laquelle conclure ? La question du besoin</h4>
          <p>La réponse dépend du but que veut atteindre le preneur d'assurance :</p>
          <ul>
            <li>si le <b>besoin de fortune du bénéficiaire reste le même</b> pendant la
            durée du contrat → <b>capital constant</b> ;</li>
            <li>si son besoin <b>diminue régulièrement</b> → <b>capital décroissant</b>, ce
            qui permet en outre d'<b>économiser sur les primes</b>.</li>
          </ul>
        </div>
        <div class="keybox"><h4>Les deux exemples, et pourquoi ils s'opposent</h4>
          <p><b>Capital constant — les époux Brand.</b> Deux enfants de 5 et 6 ans.
          M. Brand est indépendant ; sa femme s'occupe du ménage et envisage un retour à la
          vie professionnelle quand ils auront 12 ans. M. Brand veut protéger les siens
          jusqu'à ce que ses enfants aient 25 ans. Le besoin de <b>Mme Brand</b> ne sera pas
          de longue durée puisqu'elle va retravailler, mais celui des <b>enfants ira plutôt
          croissant</b> selon les statistiques — d'où la nécessité d'un <b>capital
          constant</b>.</p>
          <p><b>Capital décroissant — M. et Mme Hess.</b> Tous deux actifs, ils achètent une
          maison <b>500 000 fr.</b> et contractent une hypothèque de <b>350 000 fr.</b>
          qu'ils comptent réduire à <b>200 000 fr. en 10 ans</b> — soit un amortissement de
          <b>15 000 fr. par année</b>. Si l'un d'eux décède entre-temps, la charge risque de
          devenir trop lourde pour le survivant. Ils optent donc pour une somme d'assurance
          qui <b>décroîtra de 15 000 fr. par année</b>, exactement au rythme de la dette.</p>
          <p><i>Vérification : (350 000 − 200 000) ÷ 10 = 15 000.</i> La leçon de méthode :
          <b>la courbe de l'assurance épouse la courbe du besoin</b>.</p>
        </div>`
    },
    {
      h: "À qui s'adresse l'assurance risque décès",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Privés et personnes avec famille</th>
            <td>
              <ul>
                <li><b>Salariés</b> : pour compléter la rente du 1<sup>er</sup> et du 2<sup>e</sup> pilier en faveur de la famille (conjoint et enfants).</li>
                <li><b>Indépendants</b> : ils n'ont l'obligation de s'assurer <b>qu'au premier pilier</b>. L'assurance risque décès leur offre la possibilité d'étendre cette protection insuffisante pour leur famille.</li>
                <li><b>Personnes non actives</b> : le décès d'un conjoint non actif peut également avoir des conséquences économiques, surtout lorsqu'il laisse des enfants en bas âge — le conjoint survivant doit faire face à des <b>dépenses supplémentaires pour les faire garder</b>.</li>
                <li><b>Sûreté d'un prêt hypothécaire</b> contracté pour acquérir son propre logement : le capital décès garantit que le partenaire survivant pourra rembourser le prêt <b>sans être obligé de vendre</b> la maison ou l'appartement.</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>Couple vivant en union libre</th>
            <td>L'assurance risque décès est une sécurité pour les personnes vivant en union
            libre. <b>Dans les assurances de risque pur, la clause bénéficiaire ne s'aligne
            pas sur l'ordre prescrit par le droit successoral : les héritiers du défunt ne
            peuvent donc pas contester le droit du partenaire à recevoir le capital
            décès.</b></td>
          </tr>
          <tr>
            <th>Associés en affaires</th>
            <td>
              <ul>
                <li><b>Sûreté pour d'autres prêts</b> — par exemple un crédit bancaire pour l'entreprise. Le preneur de crédit conclut une assurance vie et la <b>donne en gage</b> à la banque : si le débiteur décède, la créance de la banque est couverte.</li>
                <li><b>Sûreté pour des relations d'affaires à long terme</b> dans lesquelles le succès de l'affaire <b>repose sur la compétence de la personne assurée</b>. L'assurance compense les charges supplémentaires qu'occasionnerait son décès.</li>
              </ul>
            </td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Le point juridique le plus fort de la leçon</h4>
          <p>Pour un couple en <b>union libre</b>, la clause bénéficiaire d'une assurance de
          <b>risque pur</b> <b>échappe à l'ordre successoral</b>. Les héritiers légaux —
          parents, frères et sœurs — <b>ne peuvent pas la contester</b>. C'est le seul
          instrument qui met le concubin à l'abri de manière incontestable, là où un
          testament resterait exposé aux réserves héréditaires.</p>
        </div>`
    },
    {
      h: "L'assurance pour incapacité de gain",
      html: `
        <p>Lorsqu'une personne perd sa capacité de gain, elle perd du même coup la
        possibilité de gagner sa vie par ses propres moyens — et <b>sont également touchées
        les personnes à l'entretien desquelles elle pourvoyait</b>.</p>
        <p><b>L'événement assuré</b> est l'incapacité de gain découlant d'une <b>maladie ou
        d'un accident</b>. Est réputé incapable de gain celui qui, <b>durablement ou pour
        une durée indéterminée</b>, n'est plus en mesure de gagner sa vie avec l'activité
        lucrative qu'il exerçait jusque-là <b>ni dans une autre profession</b>.</p>
        <p><b>Le degré d'invalidité</b> est calculé <b>de la même manière que dans les
        assurances sociales</b> : pour les personnes actives, on compare le revenu réalisé
        avant l'invalidité avec celui que l'assuré est encore capable de gagner comme
        invalide, et la différence constitue le degré ; pour les personnes non actives, on
        évalue la perte de leur capacité à remplir les tâches qu'elles accomplissaient
        jusque-là.</p>
        <div class="keybox"><h4>Un barème différent de celui des assurances sociales</h4>
          <p>L'échelonnement des rentes est défini dans les <b>CGA</b>, et le schéma est en
          général le suivant :</p>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th>Degré d'invalidité</th><th>Rente</th></tr>
            <tr><td>En dessous de <b>25 %</b></td><td>Pas de rente</td></tr>
            <tr><td>Dès <b>25 %</b></td><td>Rente partielle, échelonnée selon le degré d'invalidité</td></tr>
            <tr><td>Dès <b>66 %</b></td><td><b>Rente complète</b></td></tr>
          </table></div>
          <p><b>Ne pas confondre les trois barèmes</b> — c'est un piège d'examen presque
          certain :</p>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th>Régime</th><th>Seuil d'entrée</th><th>Rente entière dès</th></tr>
            <tr><td><b>AI et PP</b></td><td>40 %</td><td>70 %</td></tr>
            <tr><td><b>LAA</b></td><td>10 %</td><td>pas de palier — la rente suit le degré</td></tr>
            <tr><td><b>Assurance vie privée</b> (CGA)</td><td><b>25 %</b></td><td><b>66 %</b></td></tr>
          </table></div>
        </div>
        <p><b>La prestation</b> est servie sous forme de <b>rentes</b> dont la première
        n'est versée qu'à la <b>fin du délai d'attente convenu</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Délai d'attente</th><td>Il <b>ne commence à courir qu'au moment où l'invalidité a été reconnue</b>. Il peut être <b>choisi librement</b> et est en général compris entre <b>3 et 24 mois</b>.</td></tr>
          <tr><th>Durée</th><td>La durée maximale des versements dépend de la durée du contrat, qui s'éteint en général à l'<b>âge ordinaire de la retraite</b>. La rente cesse d'être versée avant lorsque l'assuré <b>retrouve sa capacité de gain</b> ou <b>décède</b>.</td></tr>
          <tr><th>Paiement</th><td>Les rentes sont en principe versées <b>trimestriellement</b> ; d'autres modalités peuvent être convenues.</td></tr>
        </table></div>
        <div class="keybox"><h4>Exemple : M. Sali</h4>
          <p>Il se met à son compte et conclut une assurance pour incapacité de gain afin de
          compenser celle du <b>2<sup>e</sup> pilier auquel il n'a plus droit</b> dans sa
          nouvelle situation.</p>
          <ul>
            <li>Estimant pouvoir financer par ses propres moyens les 12 premiers mois d'une
            éventuelle perte de gain, il fixe un <b>délai d'attente de 12 mois</b> — ce qui
            réduit sa prime.</li>
            <li>Comme il a également conclu une prévoyance vieillesse, il fait <b>coïncider
            la durée de l'assurance avec l'ouverture de son droit à la rente AVS</b>.</li>
          </ul>
          <p>Deux réglages, deux raisons : le délai d'attente s'ajuste à sa capacité
          d'auto-financement, la durée à la prise de relais par l'AVS.</p>
        </div>
        <p><b>Champ d'application.</b> L'assurance pour incapacité de gain est un
        <b>instrument très important pour les indépendants</b>, pour qui elle est le plus
        souvent un complément nécessaire à la protection de base du 1<sup>er</sup> pilier.
        Elle permet aux <b>salariés</b> de compléter les prestations d'invalidité des
        1<sup>er</sup> et 2<sup>e</sup> piliers lorsqu'elles sont insuffisantes. Pour les
        <b>personnes non actives</b>, elle compense les charges supplémentaires résultant de
        leur invalidité — frais de garde, travaux que la personne doit faire faire contre
        paiement.</p>
        <p>Elle est aussi conclue <b>en complément</b> de la plupart des assurances vie
        (assurance complémentaire ou additionnelle) : c'est l'assurance <b>« libération du
        paiement des primes en cas d'incapacité de gain »</b>, qui paie les primes de
        l'assurance vie et décharge ainsi le preneur d'un souci financier en cas
        d'invalidité.</p>`
    },
    {
      h: "Les assurances de capitaux : survie avec restitution et vie mixte",
      html: `
        <p>Les assurances de capitaux, ou <b>constitutives de capital</b>, sont des
        assurances vie auxquelles est lié un <b>mode d'épargne</b>. Leur but principal est
        la <b>constitution d'un capital</b> par le biais de l'épargne. Trois types :
        <b>l'assurance en cas de survie avec restitution</b>, <b>l'assurance vie mixte</b>
        et <b>l'assurance liée à un fonds</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th colspan="2">1. L'assurance en cas de survie avec restitution</th></tr>
          <tr><td colspan="2">C'est la <b>forme la plus simple</b> des assurances de capitaux : elle vise avant tout la constitution d'un capital. Les primes versées par l'assuré forment le capital, et elles sont calculées de façon à pouvoir financer la prestation convenue <b>avec l'intérêt technique</b>.</td></tr>
          <tr><td><b>En cas de vie</b></td><td>L'assurance verse la <b>somme d'assurance</b> (capital en cas de vie) <b>et les éventuels excédents</b>.</td></tr>
          <tr><td><b>En cas de décès</b></td><td>Les bénéficiaires reçoivent <b>au moins les primes d'épargne versées</b>, et en plus, selon les CGA, les <b>excédents et / ou les intérêts</b>.</td></tr>
        </table></div>
        <div class="keybox"><h4>Pourquoi la préférer à l'épargne bancaire</h4>
          <p>Elle convient tout spécialement aux personnes qui <b>poursuivent un certain
          objectif</b>. À la différence de l'épargne bancaire, les assurés ont ici
          <b>l'obligation de payer régulièrement leurs primes</b> — une <b>discipline</b>
          en général appréciée des épargnants, parce qu'elle <b>garantit que leur but sera
          atteint</b>. C'est l'argument de vente décisif de ce produit : la contrainte est
          la prestation.</p>
        </div>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th colspan="2">2. L'assurance vie mixte</th></tr>
          <tr><td colspan="2">Elle comprend une <b>composante épargne</b> et une <b>composante risque décès</b> — d'où son nom.</td></tr>
          <tr><td><b>En cas de vie à la fin du contrat</b></td><td>L'assuré reçoit la <b>somme d'assurance convenue</b> (capital en cas de survie) et les <b>éventuelles parts d'excédents</b>.</td></tr>
          <tr><td><b>En cas de décès avant la fin</b></td><td>Le <b>capital décès inscrit dans la police</b> et les éventuelles parts d'excédents sont versés <b>au bénéficiaire</b>.</td></tr>
        </table></div>
        <p>L'assurance vie mixte <b>combine les deux objectifs</b> : la <b>protection
        financière des survivants</b> et la <b>prévoyance vieillesse</b>. Elle est très
        prisée des familles, qui l'utilisent comme instrument de prévoyance dans le
        3<sup>e</sup> pilier.</p>`
    },
    {
      h: "L'assurance vie liée à un fonds",
      html: `
        <p>C'est également une <b>assurance mixte</b> : elle contient elle aussi une
        composante épargne et une composante risque décès. En ce qui concerne la
        <b>couverture du risque décès</b>, elle fonctionne <b>de la même manière</b> que
        l'assurance mixte classique :</p>
        <ul>
          <li>en cas de décès de l'assuré avant la fin du contrat, le bénéficiaire reçoit
          <b>en tout cas le capital décès convenu</b> ;</li>
          <li>si, au décès de l'assuré, la <b>valeur des parts du fonds est supérieure au
          capital décès</b>, le bénéficiaire reçoit la <b>contre-valeur des parts</b>.</li>
        </ul>
        <p><b>La particularité</b> réside dans le fait que la <b>réserve mathématique est
        placée au profit de l'épargne</b> : le placement est foncièrement différent de celui
        des assurances de capitaux traditionnelles.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Assurance de capitaux traditionnelle</th><th>Assurance vie liée à un fonds</th></tr>
          <tr><td><b>Qui décide du placement</b></td><td>L'assureur encaisse la prime et la place <b>à ses risques et périls</b></td><td>Le <b>preneur d'assurance décide lui-même</b> comment sa prime d'épargne doit être placée</td></tr>
          <tr><td><b>Ce qui est garanti</b></td><td>Un <b>montant minimal rémunéré au taux technique</b>, plus une part des éventuels excédents</td><td><b>Aucune somme garantie</b>, ou tout au plus un <b>faible montant</b></td></tr>
          <tr><td><b>Qui porte le risque</b></td><td><b>L'assureur seul.</b> Le preneur n'assume aucunement ce risque</td><td><b>Le preneur.</b> Il joue un <b>rôle actif</b> dans le placement</td></tr>
          <tr><td><b>À l'échéance, en cas de vie</b></td><td>La somme d'assurance et les excédents</td><td>La <b>contrepartie de ses parts de fonds au prix du marché</b></td></tr>
        </table></div>
        <p>L'assureur propose au preneur une <b>sélection de fonds de placement</b>
        représentant différents risques sur le marché des capitaux. Il peut choisir ses
        parts <b>en fonction du risque qu'il veut encourir</b> : s'il opte pour un fonds à
        haut risque, son gain en capital sera plus élevé, mais il pourra aussi <b>essuyer
        de lourdes pertes</b>. En règle générale, l'assuré peut <b>changer de fonds pendant
        la durée du contrat</b>.</p>
        <div class="keybox"><h4>Gagnant ou perdant</h4>
          <p>En compensation de l'absence de garantie, l'assuré peut espérer une
          intéressante plus-value <b>en cas de bonne tenue des marchés financiers</b>. Si
          tel est le cas, il sera <b>gagnant</b> : il recevra un capital <b>plus élevé</b>
          que celui auquel il aurait eu droit avec une assurance de capitaux traditionnelle.
          <b>Dans le cas contraire, il sera perdant.</b> Le support ne l'édulcore pas —
          et c'est exactement ce que la <b>feuille d'information de base</b> doit mentionner
          sous « perte maximale sur le capital investi ».</p>
        </div>
        <div class="keybox"><h4>Les excédents : seulement deux sur trois</h4>
          <p>Dans les assurances mixtes liées à un fonds, <b>il n'y a d'excédents que sur la
          prime de risque et sur la prime de frais</b> — <b>pas sur la prime
          d'épargne</b>, puisque celle-ci n'est plus rémunérée au taux technique mais placée
          en fonds. Ces excédents sont en général <b>investis dans des parts de fonds</b>.
          La récapitulation va plus loin encore : pour la prestation en cas de vie, « <b>il
          n'y a pas de participation aux excédents</b> » — l'assuré reçoit la contre-valeur
          des parts, et rien d'autre.</p>
        </div>
        <p><b>Utilisation.</b> Elle convient tout spécialement aux personnes qui désirent
        assurer la libération du paiement des primes en cas d'incapacité de gain ou protéger
        les survivants en cas de décès, <b>tout en étant prêtes à encourir plus de
        risques</b> pour se constituer un capital.</p>`
    },
    {
      h: "Les rentes de vieillesse : le mécanisme et ses quatre axes",
      html: `
        <p>Les rentes de vieillesse — plus communément appelées <b>rentes viagères</b> —
        protègent l'assuré contre la <b>perte de gain au moment de la retraite</b>. Il en
        existe de nombreuses variantes, mais leur fondement est toujours le même :</p>
        <ul>
          <li>le preneur d'assurance <b>achète</b> ses rentes de vieillesse : il doit
          <b>fournir le capital</b> pour les financer ;</li>
          <li>l'assureur encaisse ce capital — le <b>prix d'achat</b> — et l'affecte à la
          <b>réserve mathématique</b> à partir de laquelle les rentes seront payées.</li>
        </ul>
        <p>Quatre axes de variation, <b>combinables entre eux</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>1. Début du versement</th><th>2. Durée du versement</th><th>3. Personnes assurées</th><th>4. Restitution</th></tr>
          <tr>
            <td>Rentes <b>immédiates</b><br>Rentes <b>différées</b></td>
            <td>Rentes <b>viagères</b><br>Rentes <b>temporaires</b></td>
            <td><b>Une</b> tête<br><b>Deux</b> têtes</td>
            <td><b>Avec</b> restitution<br><b>Sans</b> restitution</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Un produit se décrit par ses quatre coordonnées</h4>
          <p>« Une rente viagère différée sur deux têtes avec restitution » n'est pas un
          jargon : c'est une position sur chacun des quatre axes. Pour répondre à une
          question d'examen, il suffit de reconstruire les quatre réglages à partir du
          besoin du client.</p>
        </div>`
    },
    {
      h: "Rentes immédiates et rentes différées",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Rente de vieillesse immédiate</th>
            <td>La rente est versée <b>immédiatement après la conclusion du contrat</b>. Le
            preneur paie une <b>prime unique</b> : il verse en une seule fois le montant
            nécessaire au financement. L'assureur l'utilise comme <b>capital de
            couverture</b> à partir duquel il paiera les rentes <b>annuellement,
            semestriellement, trimestriellement ou mensuellement</b> selon convention.<br>
            <i>Le plus souvent conclues par les personnes qui vont <b>bientôt prendre leur
            retraite légale</b> et qui ont les moyens de verser une prime unique. Ce capital
            peut avoir été constitué au moyen d'une <b>assurance de capitaux dont l'échéance
            coïncide avec le début de la retraite</b>.</i></td>
          </tr>
          <tr>
            <th>Rente viagère différée</th>
            <td>Il est convenu que les rentes ne commenceront à être versées qu'à <b>une
            certaine date après la conclusion</b> du contrat.
              <ul>
                <li><b>Prime unique</b> : payée à la conclusion, l'assureur l'affecte directement à la réserve mathématique qu'il rémunère au taux technique.</li>
                <li><b>Primes annuelles</b> : le preneur utilise le laps de temps entre le paiement de la prime et le premier versement de la rente — le <b>différé</b> — pour constituer le capital de couverture nécessaire. Ces primes sont également affectées à la réserve mathématique, elle aussi rémunérée au taux technique, et <b>l'assuré participe aux excédents</b>.</li>
                <li>Les <b>deux modes de paiement peuvent être combinés</b>.</li>
              </ul>
              <i>Conclues la plupart du temps par les personnes qui doivent <b>tout d'abord
              constituer un capital de couverture</b>.</i></td>
          </tr>
        </table></div>
        <div class="keybox"><h4>La charnière entre les deux</h4>
          <p>La rente <b>immédiate</b> suppose que le capital <b>existe déjà</b> — on
          l'achète. La rente <b>différée</b> sert à <b>le constituer</b> pendant le différé.
          Les deux s'enchaînent d'ailleurs naturellement : une assurance de capitaux qui
          arrive à échéance à la retraite finance la prime unique d'une rente immédiate.</p>
        </div>`
    },
    {
      h: "Rente viagère ou temporaire, une ou deux têtes, avec ou sans restitution",
      html: `
        <p><b>Rente viagère et rente temporaire.</b> Les rentes de vieillesse payées aussi
        longtemps que l'assuré reste en vie s'appellent <b>rentes viagères</b> : il les
        reçoit <b>jusqu'à son décès</b>. Mais toutes les rentes de vieillesse ne sont pas
        versées à vie — il est parfois judicieux d'en limiter la durée, et l'on conclut
        alors des <b>assurances de rentes temporaires</b>.</p>
        <ul>
          <li>C'est le cas notamment lorsqu'en prévision d'une <b>retraite anticipée</b> on
          veut se constituer un <b>pont financier</b> jusqu'à l'ouverture du droit aux
          prestations AVS et PP.</li>
          <li>Autre raison : l'allongement de l'espérance de vie a <b>fortement renchéri le
          prix des rentes de vieillesse</b> — le capital à verser est bien plus élevé qu'il
          y a 20 ans. Mais vivre plus longtemps signifie aussi profiter de la vie jusqu'à un
          âge avancé : nombreuses sont les personnes qui <b>planifient une vie active
          jusqu'à 80 ans</b>, projets de voyages compris. Encore faut-il pouvoir les
          financer — et les rentes temporaires conclues pour cette tranche de vie leur
          assurent un <b>revenu plus élevé</b> que la rente viagère.</li>
        </ul>
        <div class="keybox"><h4>Le raisonnement contre-intuitif à retenir</h4>
          <p>À capital égal, <b>une rente temporaire est plus élevée qu'une rente
          viagère</b> : le même capital est réparti sur moins d'années. D'où la stratégie
          moderne — concentrer le revenu sur les années où l'on peut encore en profiter,
          plutôt que de l'étaler jusqu'à 95 ans.</p>
        </div>
        <p><b>Rentes sur une et sur deux têtes.</b></p>
        <ul>
          <li>La rente <b>sur une tête</b> est versée jusqu'au <b>décès de la personne
          assurée</b>.</li>
          <li>La rente <b>sur deux têtes</b> est versée aussi longtemps qu'<b>une des deux
          personnes assurées vit</b>. Il est aussi possible de prévoir dans le contrat que
          la rente sera <b>réduite au premier décès</b>. Ce type de rentes convient bien aux
          personnes <b>mariées ou vivant en union libre</b>.</li>
        </ul>
        <p><b>Rentes de vieillesse avec et sans droit de restitution.</b> La restitution
        concerne le <b>capital restant</b>, c'est-à-dire la partie qui n'avait pas encore
        été utilisée au décès de l'assuré.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Avec restitution</th><th>Sans restitution</th></tr>
          <tr><td><b>Au décès</b></td><td>Le capital restant <b>échoit aux bénéficiaires ou aux héritiers</b>. La prestation est <b>d'autant plus faible que l'assuré vit longtemps</b>.</td><td>L'éventuel capital restant <b>n'est pas remboursé</b>.</td></tr>
          <tr><td><b>Montant de la rente</b></td><td>Plus faible</td><td>Pour un <b>capital de départ identique</b>, la rente sera <b>un peu plus élevée</b></td></tr>
          <tr><td><b>À qui elle convient</b></td><td>Aux personnes qui <b>ont des proches</b> — elles l'optent le plus souvent, <b>même au prix d'une rente moins élevée</b></td><td>Aux personnes qui <b>ne veulent pas désigner de bénéficiaires</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Le prix de la restitution</h4>
          <p>La restitution n'est pas gratuite : <b>elle se paie en rente plus basse</b>.
          C'est un arbitrage pur entre « profiter du capital de son vivant » et « en laisser
          à ses proches », et c'est la question de conseil à poser frontalement au
          client.</p>
        </div>`
    }
,
    {
      h: "Récapitulation des types de contrat",
      html: `
        <p>La synthèse reprend les quatre familles. Trois formulations y méritent d'être
        relevées parce qu'elles précisent — ou nuancent — le corps de la leçon.</p>
        <div class="keybox"><h4>1. Le délai d'attente de l'incapacité de gain</h4>
          <p>La récapitulation écrit que la rente ne sera versée qu'à l'expiration du délai
          d'attente, « <b>normalement 3 à 24 mois après la perte de la capacité de
          gain</b> ». Le corps du cours disait que le délai <b>commence à courir au moment
          où l'invalidité a été reconnue</b>. Les deux formulations ne disent pas tout à
          fait la même chose — <b>retenez celle du corps</b>, qui est la plus précise : le
          compteur part de la <b>reconnaissance</b> de l'invalidité, pas de la perte de
          revenu.</p>
        </div>
        <div class="keybox"><h4>2. Jusqu'à quand court la rente d'incapacité de gain</h4>
          <p>« La rente est versée <b>à vie</b> ou jusqu'à ce que l'assuré ait retrouvé sa
          pleine capacité de gain, <b>mais au plus tard jusqu'à l'échéance du contrat</b>
          — en général à l'âge de la retraite. » Les trois bornes à citer dans une réponse :
          <b>guérison, décès, échéance du contrat</b>.</p>
        </div>
        <div class="keybox"><h4>3. Pas d'excédents en cas de vie dans l'assurance liée à un fonds</h4>
          <p>« En cas de vie de l'assuré à la fin du contrat, l'assurance lui verse la
          contre-valeur des parts de fonds placées selon ses indications. <b>Il n'y a pas de
          participation aux excédents.</b> » C'est la différence la plus nette avec
          l'assurance mixte classique, qui verse la somme d'assurance <b>plus</b> les parts
          d'excédents.</p>
        </div>
        <p><b>Le tableau de synthèse des quatre familles :</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Famille</th><th>En cas de vie à l'échéance</th><th>En cas de décès avant l'échéance</th></tr>
          <tr><td><b>Risque décès</b></td><td><b>Rien</b></td><td>Le capital décès, au bénéficiaire</td></tr>
          <tr><td><b>Incapacité de gain</b></td><td>— <i>(rente pendant l'incapacité, après le délai d'attente)</i></td><td>— <i>(la rente cesse au décès)</i></td></tr>
          <tr><td><b>Survie avec restitution</b></td><td>Somme d'assurance <b>+ excédents</b></td><td><b>Au moins les primes d'épargne versées</b>, plus selon CGA les excédents et / ou intérêts</td></tr>
          <tr><td><b>Mixte</b></td><td>Somme d'assurance <b>+ excédents</b></td><td>Le <b>capital décès</b> de la police <b>+ excédents</b></td></tr>
          <tr><td><b>Liée à un fonds</b></td><td>La <b>contre-valeur des parts</b>, <b>sans excédents</b></td><td>Le capital décès convenu <b>en tout cas</b> ; la contre-valeur des parts si elle est supérieure</td></tr>
          <tr><td><b>Rente de vieillesse</b></td><td>La rente, dès la date convenue</td><td>Le capital restant <b>si</b> restitution convenue</td></tr>
        </table></div>`
    }
  ]);
})();
