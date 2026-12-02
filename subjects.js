// Seconde C : toutes les matières. Maths = l'appli existante (content.js / engine.js).
// Chapitre : { id, title, short, icon, color, html, cards: [[question, réponse]], qcm: [{ q, o: [options], a: index bonne réponse, e: explication }] }
const B = (k, t) => `<div class="box ${k}">${t}</div>`;

// ================= SES =================
const SES_CH = [
  {
    id: 'ses-socia', short: 'Socialisation', icon: 'Soc', color: '#00B894',
    title: 'Comment devenons-nous des acteurs sociaux ? La socialisation',
    html: `
<h3>1. La socialisation : un processus qui dure toute la vie</h3>
${B('def', '<b>Socialisation</b> : processus par lequel un individu apprend et intériorise les <b>normes</b> (règles de conduite) et les <b>valeurs</b> (idéaux) de la société dans laquelle il vit.')}
<ul><li><b>Socialisation primaire</b> : pendant l'enfance (famille, école, pairs, médias).</li>
<li><b>Socialisation secondaire</b> : à l'âge adulte (travail, couple, associations…). Elle peut <b>renforcer</b> ou <b>transformer</b> ce qui a été appris enfant.</li></ul>
${B('ex', '<b>Les femmes chirurgiennes</b> (E. Zolesio, 2009) : souvent des « garçons manqués » enfants (endurance, autorité, combativité) → socialisation primaire atypique. À l\'internat (milieu masculin) elles se <b>masculinisent</b> davantage = socialisation secondaire. Ensuite certaines « mettent en veille » ces dispositions. Les dispositions sont <b>activées ou mises en veille selon le contexte</b>.')}
<p>Chirurgie très genrée : gynécologie 62,8 % de femmes, chirurgie générale 36,3 %, vasculaire 29,2 %, neurochirurgie 23,2 %, orthopédie ≈ 10 % (98 femmes pour 869 hommes).</p>
<h3>2. Durkheim : la société façonne l'individu</h3>
<p>Émile Durkheim (fin XIXe s.) est le <b>fondateur de la sociologie française</b> (<i>De la division du travail social</i>, 1893).</p>
${B('prop', '<b>L\'homme a 2 dimensions</b> : un être <b>individuel</b> (égoïste, asocial) et un être <b>social</b> (morale, empathie) qui s\'apprend par l\'<b>éducation</b>. À travers les parents et les enseignants, c\'est <b>la société</b> qui agit.')}
<p><i>Éducation et sociologie</i> (1922) : l'enfant est une « table presque rase » ; l'éducation lui ajoute un être capable de vie morale et sociale. <i>L'Éducation morale</i> : l'enfant est réceptif et imite.</p>
${B('def', '<b>Fait social</b> (<i>Les Règles de la méthode sociologique</i>, 1895) : manières d\'agir, de penser et de sentir<br>1) qui s\'imposent à nous (<b>contrainte</b>) ;<br>2) communes à tous (<b>collectives, générales</b>) ;<br>3) qui viennent de l\'<b>extérieur</b> (la société).')}
<h3>3. Une socialisation différenciée selon le milieu social</h3>
<ul>
<li><b>Famille</b> : habitudes alimentaires (F. Régnier, 2009). Milieux populaires : repas convivial, plaisir ; milieux favorisés : équilibre, diététique. Surpoids/obésité (2024) : <b>cadres 41,2 %</b>, prof. intermédiaires 46,1 %, employés 47,3 %, <b>ouvriers 53,5 %</b>. Loisirs : détente (ouvriers) / épanouissement (cadres).</li>
<li><b>École</b> : les enfants n'arrivent pas avec les mêmes acquis et l'école <b>valorise inégalement</b> ces dispositions → elle peut <b>reproduire les inégalités</b>. Langage en maternelle 270 vs 238 ; compréhension écrite à 15 ans (PISA) ≈ <b>530 favorisés vs 460 défavorisés</b> ; études supérieures envisagées 89 % vs 69 %.</li>
<li><b>Groupe de pairs</b> : rallyes de la jeunesse bourgeoise (Pinçon &amp; Pinçon-Charlot, <i>Les ghettos du gotha</i>, 2007 : « esprit de cercle », la culture comme « seconde nature ») ; jeunesse populaire (D. Lepoutre, <i>Cœur de banlieue</i> : codes, rites, langage, valorisation de la dureté/masculinité) ; D. Pasquier (<i>Cultures lycéennes</i>, 2005) : la <b>génération</b> rapproche, pression à la conformité (« tyrannie de la majorité »).</li>
<li><b>Médias</b> : TF1 regardée par 56 % des ouvriers vs 29 % des cadres ; Arte 4 % vs 18 %. V. Goulet : la réception est <b>active</b>, le regard critique varie.</li>
</ul>
${B('warn', 'Les instances de socialisation agissent <b>ensemble</b> ; les trajectoires ne sont <b>pas entièrement déterminées</b>.')}
<h3>4. La socialisation de genre</h3>
<ul>
<li><b>Margaret Mead</b> (<i>Mœurs et sexualité en Océanie</i>) : chez les <b>Arapesh</b> hommes et femmes sont doux ; chez les <b>Mundugumor</b> tous deux agressifs ; chez les <b>Chambuli</b> les rôles sont inversés (femme dominante, homme émotif). → Les traits « masculins/féminins » sont <b>construits par la culture</b>, pas naturels.</li>
<li><b>Françoise Héritier</b> : stéréotypes hérités des sociétés anciennes ; catégories dualistes (fort/faible, actif/passif, raison/émotion). On peut s'en défaire : comprendre qu'ils sont <b>socialement construits</b>, volonté politique (manuels scolaires), éducation familiale (« pleurer comme une fille »).</li>
<li><b>Édith Maruéjouls</b> : cour de récré — les garçons occupent le centre (foot), les filles les bords.</li>
<li><b>S. Ruel</b> (2010) : les pairs sont un pôle décisif de l'identité de genre.</li>
<li><b>Anorexie</b> (Scodellaro et al., 2017) : touche plus les filles, adolescentes, de milieux aisés (normes d'excellence et de contrôle de soi) → explication <b>sociale</b> d'un comportement individuel.</li>
</ul>`,
    cards: [
      ['Socialisation', 'Processus par lequel on apprend et intériorise les normes et les valeurs de la société'],
      ['Socialisation primaire / secondaire', 'Primaire : enfance (famille, école…). Secondaire : âge adulte (travail, couple…)'],
      ['Norme / valeur', 'Norme : règle de conduite. Valeur : idéal auquel on adhère'],
      ['Les 3 caractères du fait social (Durkheim)', 'Contraignant, collectif (général), extérieur à l\'individu'],
      ['Instances de socialisation', 'Famille, école, groupe de pairs, médias'],
      ['Ce que montre Margaret Mead', 'Les traits masculins/féminins sont construits par la culture (Arapesh, Mundugumor, Chambuli)'],
      ['Zolesio et les chirurgiennes', 'Socialisation primaire atypique puis masculinisation à l\'internat ; dispositions activées ou mises en veille selon le contexte'],
      ['Obésité : cadres vs ouvriers (2024)', '41,2 % vs 53,5 %'],
      ['Durkheim : l\'enfant à la naissance', '« Table presque rase », être égoïste et asocial que l\'éducation socialise'],
    ],
    qcm: [
      { q: 'La socialisation secondaire se déroule surtout :', o: ['à l\'âge adulte', 'pendant la petite enfance', 'uniquement à l\'école', 'avant la naissance'], a: 0, e: 'Primaire = enfance ; secondaire = âge adulte (travail, couple, associations).' },
      { q: 'Qui est considéré comme le fondateur de la sociologie française ?', o: ['Émile Durkheim', 'Margaret Mead', 'Léon Walras', 'Françoise Héritier'], a: 0, e: 'Durkheim, fin XIXe s. (<i>De la division du travail social</i>, 1893 ; <i>Les Règles</i>, 1895).' },
      { q: 'Lequel n\'est PAS un caractère du fait social selon Durkheim ?', o: ['Il est naturel / biologique', 'Il est contraignant', 'Il est collectif', 'Il est extérieur à l\'individu'], a: 0, e: 'Le fait social est social, donc extérieur, collectif et contraignant — pas naturel.' },
      { q: 'Chez les Chambuli étudiés par M. Mead :', o: ['les rôles de genre sont inversés par rapport à l\'Occident', 'hommes et femmes sont tous doux', 'hommes et femmes sont tous agressifs', 'il n\'y a pas de différence de genre'], a: 0, e: 'Arapesh : tous doux ; Mundugumor : tous agressifs ; Chambuli : femme dominante, homme émotif.' },
      { q: 'Que montre l\'étude de Zolesio sur les femmes chirurgiennes ?', o: ['Les dispositions peuvent être activées ou mises en veille selon le contexte', 'Les femmes sont naturellement moins douées', 'La socialisation s\'arrête à 18 ans', 'La famille ne joue aucun rôle'], a: 0, e: 'Socialisation primaire atypique, puis secondaire (internat) masculinisante, puis mise en veille de certaines dispositions.' },
      { q: 'En 2024, le taux de surpoids/obésité des ouvriers est d\'environ :', o: ['53,5 %', '41,2 %', '29 %', '18 %'], a: 0, e: 'Ouvriers 53,5 % contre 41,2 % pour les cadres : les habitudes alimentaires dépendent du milieu social.' },
      { q: 'Pourquoi l\'école peut-elle reproduire les inégalités ?', o: ['Elle valorise des dispositions déjà familières aux enfants favorisés', 'Les professeurs choisissent leurs élèves', 'Les élèves favorisés ont plus d\'heures de cours', 'Elle ne note que le sport'], a: 0, e: 'Les enfants n\'arrivent pas avec les mêmes acquis ; l\'école récompense ce que certains ont déjà appris en famille.' },
      { q: 'Selon D. Pasquier (<i>Cultures lycéennes</i>), chez les lycéens :', o: ['la génération et les pairs pèsent beaucoup (pression à la conformité)', 'seule la famille compte', 'les médias n\'ont aucun rôle', 'l\'origine sociale ne joue jamais'], a: 0, e: '« La tyrannie de la majorité » : les pairs imposent une conformité, la famille perd une partie de son pouvoir.' },
      { q: 'La chaîne Arte est regardée par :', o: ['18 % des cadres contre 4 % des ouvriers', '56 % des ouvriers', 'autant de cadres que d\'ouvriers', '90 % des cadres'], a: 0, e: 'TF1 : 56 % ouvriers vs 29 % cadres ; Arte : 4 % vs 18 %.' },
      { q: 'L\'anorexie touche davantage les adolescentes de milieux aisés. C\'est un exemple :', o: ['d\'explication sociale d\'un comportement individuel', 'de fait purement biologique', 'de socialisation secondaire au travail', 'd\'homo oeconomicus'], a: 0, e: 'Comme Durkheim avec le suicide : un acte individuel a des causes sociales (normes d\'excellence, de minceur).' },
    ],
  },
  {
    id: 'ses-marche', short: 'Marché & prix', icon: '€', color: '#0984E3',
    title: 'Comment se forment les prix sur un marché ?',
    html: `
<h3>1. Des marchés concrets au modèle</h3>
<p><b>Pourquoi achète-t-on ?</b> intérêt personnel, valeurs (acheter français), traditions (religieuses), pulsions. <b>Pourquoi produit-on ?</b> battre la concurrence (bénéfices), écologie, plaisir d'innover, répondre à la demande…</p>
<table class="tbl"><tr><th>Type de marché</th><th>Vendeurs</th><th>Exemple</th></tr>
<tr><td><b>Monopole</b></td><td>1 seul</td><td>SNCF (ferroviaire) : peut fixer le prix</td></tr>
<tr><td><b>Duopole</b></td><td>2</td><td>Avions : Airbus / Boeing</td></tr>
<tr><td><b>Concurrentiel</b></td><td>très nombreux</td><td>T-shirts : prix fixé par l'offre et la demande</td></tr></table>
${B('def', '<b>Modèle</b> : représentation <b>simplifiée</b> de la réalité. Hypothèses du modèle de marché : 1) <b>concurrence</b> ; 2) <b>rationalité</b> : chacun cherche à satisfaire au mieux son intérêt par un calcul coût/avantage (<b>homo oeconomicus</b>). Le producteur maximise son <b>profit</b>, le consommateur sa <b>satisfaction</b>.')}
<p>Raisonnement <b>hypothético-déductif</b> : on part d'hypothèses et on en déduit des conséquences. La science économique est la « science des choix rationnels ».</p>
<h3>2. Offre et demande</h3>
<ul><li><b>Demande</b> (acheteurs) : <b>décroissante</b> avec le prix (prix élevé → on achète peu).</li>
<li><b>Offre</b> (vendeurs) : <b>croissante</b> avec le prix (prix élevé → on produit plus).</li></ul>
<h3>3. L'équilibre du marché</h3>
${B('prop', 'L\'<b>équilibre</b> est à l\'intersection des courbes : <b>prix d\'équilibre P*</b> et <b>quantité d\'équilibre Q*</b> (quantité échangée).')}
<ul><li>Si <b>D &gt; O</b> (pénurie) → le prix <b>monte</b> → la demande baisse, l'offre monte → O = D.</li>
<li>Si <b>O &gt; D</b> (surplus) → le prix <b>baisse</b> → la demande monte, l'offre baisse → O = D.</li></ul>
<p>C'est un mécanisme d'<b>autorégulation</b> (Léon Walras). Le marché est un lieu d'<b>allocation des ressources</b>.</p>
<h3>4. Taxe et subvention</h3>
<table class="tbl"><tr><th></th><th>Taxe sur le producteur</th><th>Subvention</th></tr>
<tr><td>Courbe d'offre</td><td>se déplace vers la <b>gauche</b></td><td>se déplace vers la <b>droite</b></td></tr>
<tr><td>Prix d'équilibre</td><td>↑ augmente</td><td>↓ baisse</td></tr>
<tr><td>Quantité</td><td>↓ diminue</td><td>↑ augmente</td></tr></table>
${B('ex', '<b>Pourquoi taxer ?</b> recettes fiscales (routes, écoles, hôpitaux, fonctionnaires, aides sociales), réduire la consommation nocive (tabac, alcool, sucre), réduire la pollution (taxe plastique).<br><b>Pourquoi subventionner ?</b> favoriser une activité (agriculture), être compétitif face aux autres pays, augmenter la consommation, encourager les produits non polluants.')}`,
    cards: [
      ['Monopole', 'Un seul vendeur face à de nombreux acheteurs (ex : SNCF)'],
      ['Duopole', 'Deux vendeurs (ex : Airbus et Boeing)'],
      ['Modèle', 'Représentation simplifiée de la réalité'],
      ['Homo oeconomicus', 'Individu rationnel qui calcule coûts et avantages pour maximiser son intérêt'],
      ['Sens de la courbe de demande', 'Décroissante : plus le prix monte, moins on achète'],
      ['Sens de la courbe d\'offre', 'Croissante : plus le prix monte, plus on produit'],
      ['Si la demande dépasse l\'offre', 'Le prix augmente jusqu\'à l\'équilibre'],
      ['Effet d\'une taxe sur le producteur', 'Offre vers la gauche → prix ↑, quantité ↓'],
      ['Effet d\'une subvention', 'Offre vers la droite → prix ↓, quantité ↑'],
    ],
    qcm: [
      { q: 'Le marché ferroviaire avec la SNCF seule est :', o: ['un monopole', 'un duopole', 'un marché concurrentiel', 'un oligopole à 10'], a: 0, e: 'Une seule entreprise face à de nombreux acheteurs : monopole.' },
      { q: 'Airbus et Boeing forment :', o: ['un duopole', 'un monopole', 'un marché concurrentiel', 'une subvention'], a: 0, e: 'Deux vendeurs = duopole.' },
      { q: 'La courbe de demande est :', o: ['décroissante avec le prix', 'croissante avec le prix', 'horizontale', 'verticale'], a: 0, e: 'Plus c\'est cher, moins on achète.' },
      { q: 'Si l\'offre est supérieure à la demande, le prix :', o: ['baisse', 'monte', 'ne change pas', 'devient nul'], a: 0, e: 'Surplus : les vendeurs baissent le prix, la demande remonte et l\'offre baisse jusqu\'à O = D.' },
      { q: 'Une taxe sur le producteur entraîne :', o: ['une hausse du prix et une baisse de la quantité', 'une baisse du prix et une hausse de la quantité', 'une hausse du prix et de la quantité', 'aucun effet'], a: 0, e: 'L\'offre se déplace vers la gauche : prix ↑, quantité ↓.' },
      { q: 'Une subvention déplace la courbe d\'offre :', o: ['vers la droite', 'vers la gauche', 'vers le haut uniquement', 'elle ne bouge pas'], a: 0, e: 'Le producteur peut produire plus au même prix : offre vers la droite, prix ↓, quantité ↑.' },
      { q: 'L\'hypothèse de rationalité signifie que les individus :', o: ['calculent coûts et avantages pour satisfaire au mieux leur intérêt', 'agissent par pulsion', 'suivent toujours la tradition', 'ne pensent qu\'aux autres'], a: 0, e: 'C\'est l\'homo oeconomicus.' },
      { q: 'Le prix d\'équilibre se lit :', o: ['à l\'intersection des courbes d\'offre et de demande', 'au plus haut de la courbe d\'offre', 'à l\'origine du repère', 'là où la demande est nulle'], a: 0, e: 'À l\'intersection : P* et Q*.' },
      { q: 'Un raisonnement qui part d\'hypothèses pour en déduire des conséquences est :', o: ['hypothético-déductif', 'inductif', 'empirique', 'historique'], a: 0, e: 'C\'est la démarche du modèle de marché.' },
      { q: 'Laquelle est une raison de taxer le tabac ?', o: ['Réduire la consommation pour la santé', 'Augmenter la consommation', 'Faire baisser son prix', 'Aider les producteurs'], a: 0, e: 'La taxe fait monter le prix et baisser la quantité consommée.' },
    ],
  },
];

// ================= FRANÇAIS =================
const FR_CH = [
  {
    id: 'fr-belami', short: 'Bel-Ami', icon: 'BA', color: '#E17055',
    title: 'Fiche livre : Bel-Ami, Guy de Maupassant (1885)',
    html: `
<h3>L'essentiel</h3>
${B('def', '<b>Auteur</b> : Guy de Maupassant (1850-1893), écrivain <b>réaliste</b> (proche du naturalisme), maître de la nouvelle.<br><b>Genre</b> : roman réaliste, 1885.<br><b>Lieu / époque</b> : Paris, sous la IIIe République (années 1880).<br><b>Thèmes</b> : <b>l\'arrivisme</b>, l\'ascension sociale, le pouvoir de la presse, l\'argent, la séduction, la corruption politique.')}
<h3>Résumé</h3>
<p><b>Georges Duroy</b>, ancien sous-officier en Algérie, pauvre employé aux Chemins de fer du Nord, rencontre son ancien camarade <b>Forestier</b> qui le fait entrer au journal <i>La Vie française</i> (dirigé par <b>M. Walter</b>). Beau garçon, il utilise les <b>femmes</b> pour monter dans la société : <b>Clotilde de Marelle</b> (sa maîtresse ; c'est sa fille <b>Laurine</b> qui le surnomme « Bel-Ami »), <b>Madeleine Forestier</b> (qu'il épouse après la mort de Forestier et qui écrit ses articles), <b>Mme Walter</b>, puis <b>Suzanne Walter</b>, la fille du patron, qu'il « enlève » pour forcer son mariage. Devenu « Du Roy de Cantel », il finit riche et puissant, promis à une carrière politique.</p>
<h3>La fiche de la prof</h3><div class="prof">
<p>Bel-Ami s’inscrit dans la veine des romans réalistes du XIXe. Le Paris des années 1880 y est décrit, la IIIe République peine à asseoir un régime politique stable. La presse est soumise aux milieux d’argent et révèle une société corrompue, aux mains d’affairistes et de banquiers véreux. Dans ce contexte, le héros, Georges Duroy, ambitieux, comprend parfaitement le système et saura en jouer. Le roman donne à lire sa fulgurante ascension sociale.</p>
<h4>Un roman réaliste : le milieu de la presse à la solde d’un pouvoir politique corrompu</h4>
<p>L’action du roman se déroule  de 1880 à 1883. Il aura donc fallu trois ans à Georges Duroy pour réussir son ascension sociale. Maupassant nous livre donc bien le portrait d’un arriviste, figure dominante de la littérature du XIXe. La société de la IIIe République, corrompue et politiquement peu stable, permet l’émergence d’arrivistes comme Duroy.Le roman montre la collusion entre politique et affaires.  La Vie française, le journal auquel Duroy collabore, est présenté comme entièrement à la solde de l’homme d’affaires Walter, il n’a été fondé que pour soutenir ses « opérations de bourse et entreprises de toute sorte ». La « bande à Walter » est en fait constituée de députés intéressés par toutes les spéculations lancées par le directeur, tous ne pensent qu’à s’enrichir et ce sont eux qui dictent les articles de fond du journal. Ainsi, cette presse sans aucune déontologie manipule l’opinion publique. L’exemple de ces combinaisons frauduleuses est montré dans le roman avec l’affaire du Maroc, inspirée de faits s’étant déroulés dans la réalité en Tunisie. On y voit Duroy, émissaire de Walter, mener une campagne de dénigrement vis-à-vis de la politique coloniale du gouvernement. Cela a pour effet de faire tomber le ministère et de faire chuter à la bourse le cours des valeurs marocaines. Walter et sa bande ont manigancé leur coup en rachetant tout l’emprunt du Maroc pour pouvoir gagner ensuite beaucoup d’argent. Walter en effet s’enrichit considérablement, achète l’hôtel particulier du faubourg Saint-Honoré et son acolyte, le député Laroche-Mathieu gagne un ministère. On voit ainsi une société d’intrigants qui combinent l’argent, la presse et la politique pour conquérir place et fortune.</p>
<h4>La trajectoire ascensionnelle d’un arriviste séduisant</h4>
<p>Georges Duroy est issu d’un milieu très modeste, ses parents tiennent une petite auberge dans un village normand proche de Rouen. Il n’a pas fait d’études mais rêve de réussite. Alors qu’il est installé à Paris, seul lieu possible pour s’élever socialement, son manque d’argent, au début du roman, le ronge : on comprend qu’il est ambitieux et fera tout pour réussir. Sa rencontre avec son ancien camarade de régiment, Forestier, lui sert de tremplin à sa nouvelle vie : il l’introduit dans le monde de la presse et son ascension sociale peut débuter. Engagé comme reporter, Duroy est habile à rédiger de petits textes drôles plein de verve. Il sera très vite nommé chef des échos puis rédacteur politique après son mariage avec la veuve de Forestier, Madeleine, qui contribue pour une grande part à la rédaction des articles. A la fin du roman, il devient rédacteur en chef. Ainsi, on voit que Duroy est animé d’une énergie dévastatrice, il a une ambition effrénée qui ne le fait reculer devant rien. A peine rentré dans le journalisme, il en comprend les ficelles, progresse rapidement. Son enrichissement l’incite à changer de nom et à se faire passer pour noble. Ce marqueur de réussite sociale révèle en lui l’ambitieux. La dernière scène le montre rêvant à sa future carrière politique car, devenu riche et en vu, rien ne lui résistera.</p>
<p>Les femmes participent grandement à son ascension sociale, déjà en lui fournissant de l’argent ou en payant les factures lorsqu’il est désargenté au début du roman, puis en lui permettant des gains, comme Mme Walter qui l’informe de la spéculation possible sur l’affaire du Maroc et lui offre une somme d’argent pour y participer. Duroy détournera aussi une partie de l’héritage du comte Vaudrec destiné à Madeleine. Enfin, l’enlèvement consenti de Suzanne, la fille de son patron Walter, devenu richissime,  lui permet de l’épouser dans la scène finale ; il devient alors très riche et pourra briguer une carrière politique. Duroy semble ainsi avoir mis en pratique les conseils donnés par Forestier au début du récit : « c’est encore par elles [les femmes] qu’on arrive le plus vite ». Duroy a ainsi parfaitement compris sa société où règnent en maître le paraître, le pouvoir de l’argent, la corruption et, pour lui, la femme n’est qu’un moyen de promotion sociale.</p>
<p>Si Duroy réussit par les femmes, c’est qu’il joue de son physique avantageux, il se dit « émerveillé d’être vraiment aussi joli garçon ». Il est sûr de lui, a « la parole facile, du charme dans la voix, beaucoup de grâce dans le regard et une séduction irrésistible dans la moustache », il a « confiance en cette force de séduction qu’il sent en lui, force vague et irrésistible que subissaient toutes les femmes ». Les maîtresses de Duroy au cours du roman sont nombreuses et vont de la prostituée Rachel aux femmes du beau monde, rencontrées après son introduction dans le monde du journalisme. Son surnom de « Bel-Ami » lui est donné par la fille d’une de ses maîtresses, Laurine, la fille de Clotilde de Marelle, qui n’est encore qu’une enfant mais est déjà sensible au charme de Duroy. Le charisme de Duroy est tel que les hommes sont également sensibles à son charme. Walter finit par reconnaître qu’il émane un magnétisme de son rusé rédacteur. Même M. de Marelle, le mari de Clotilde, le trouve « charmant », tout comme le protecteur de Madeleine, le comte de Vaudrec, avec qui il se lie d’amitié.</p>
<h4>Conclusion</h4>
<p>On peut lire Bel-Ami comme un roman d’apprentissage, le  héros évoluant au cours de trois ans socialement et intellectuellement.  Si Duroy réussit dans sa quête arriviste, c’est parce qu’il est représentatif de cette société corrompue où d’habiles parvenus peuvent s’élever socialement. Son ascension fulgurante montre qu’il a compris plus que tout autre le fonctionnement de cette société.</p>
</div>
<h3>Les extraits étudiés et leurs procédés</h3>
<ul>
<li><b>Incipit</b> : portrait d'un « mauvais sujet des romans populaires » ; moustache qui « semblait mousser » (<b>métaphore</b>). Paris « chaude comme une étuve » (<b>comparaison</b>, <b>hyperbole</b>) ; la ville « sue », les égouts « soufflaient par leurs bouches de granit » (<b>personnifications</b>) ; « tous les jours, tous les soirs » (<b>parallélisme</b>) ; « Comment se présenterait-elle ? » (<b>discours indirect libre</b>) ; <b>focalisation interne</b>.</li>
<li><b>La rêverie</b> : « il s'était remis à rêvasser, il imaginait, il épousait » (<b>gradation</b>) ; la locomotive « comme un gros lapin » (comparaison) ; « un baiser d'amour…, un baiser de désir vers la fortune convoitée » (parallélisme).</li>
<li><b>Mme de Marelle</b> : « une femme mariée ! une femme du monde ! du vrai monde ! » (<b>gradation</b>, exclamations, discours indirect libre) ; énumération des « soins infinis… soupirs, cadeaux ».</li>
<li><b>Suzanne à la soirée</b> : « yeux d'émail fin », « ravissante poupée » (<b>métaphores</b>) ; « Papa… paon » (jeu de mots, image du père vaniteux) ; « Comment n'y ai-je pas songé ? » (<b>anaphore</b>, monologue intérieur) ; l'envie « goutte à goutte comme un fiel » (<b>comparaison</b>).</li>
<li><b>L'enlèvement de Suzanne</b> : « l'irrésistible filet de sa tendresse » (<b>métaphore</b> de la chasse, du piège) ; « il la séduisait, la captivait, la conquérait » (<b>gradation</b>) ; « âme légère de poupée » (<b>périphrase péjorative</b>) ; « il songeait » / « Suzanne aussi songeait » (<b>parallélisme</b> : calcul de Duroy contre rêve romantique de Suzanne).</li>
<li><b>Un arriviste déterminé</b> : « Le monde est aux forts », « La victoire est aux audacieux » ; jalousie envers Forestier ; l'Arc de triomphe « géant informe » (<b>personnification</b>) = la conquête de Paris.</li>
</ul>
${B('ex', '<b>Problématique type</b> : « La réussite sociale de Duroy permet de nous questionner sur la société de l\'époque » (presse corrompue, argent, place des femmes).')}`,
    cards: [
      ['Auteur et date de Bel-Ami', 'Guy de Maupassant, 1885'],
      ['Mouvement littéraire', 'Réalisme (proche du naturalisme)'],
      ['Nom complet du héros', 'Georges Duroy, puis « Du Roy de Cantel »'],
      ['Le journal de Duroy', '<i>La Vie française</i>, dirigé par M. Walter'],
      ['Qui surnomme Duroy « Bel-Ami » ?', 'Laurine, la fille de Clotilde de Marelle'],
      ['Durée de l\'action', '1880 à 1883 : 3 ans d\'ascension'],
      ['Origine sociale de Duroy', 'Très modeste : parents aubergistes dans un village normand près de Rouen'],
      ['Carrière de Duroy au journal', 'Reporter → chef des échos → rédacteur politique → rédacteur en chef'],
      ['L\'affaire du Maroc', 'Campagne de presse qui fait tomber le ministère : Walter s\'enrichit, Laroche-Mathieu devient ministre'],
      ['Conseil de Forestier sur les femmes', '« c\'est encore par elles qu\'on arrive le plus vite »'],
      ['Bel-Ami : quel type de roman ?', 'Roman réaliste, et roman d\'apprentissage (d\'un arriviste)'],
      ['« chaude comme une étuve »', 'Comparaison (+ hyperbole)'],
      ['« il la séduisait, la captivait, la conquérait »', 'Gradation'],
      ['« l\'irrésistible filet de sa tendresse »', 'Métaphore (chasse, piège)'],
      ['Thème principal du roman', 'L\'arrivisme : réussir socialement grâce aux femmes et à la presse'],
    ],
    qcm: [
      { q: 'Bel-Ami a été publié en :', o: ['1885', '1789', '1933', '2019'], a: 0, e: 'Maupassant, 1885, sous la IIIe République.' },
      { q: 'Georges Duroy est avant tout :', o: ['un arriviste', 'un révolutionnaire', 'un saint', 'un paysan heureux'], a: 0, e: 'Il utilise les femmes et la presse pour monter dans la société.' },
      { q: 'Avant le journalisme, Duroy travaille :', o: ['aux Chemins de fer du Nord', 'dans une banque', 'à l\'armée en Chine', 'chez un notaire'], a: 0, e: 'Il est un modeste employé aux Chemins de fer du Nord, après avoir été sous-officier en Algérie.' },
      { q: '« la ville chaude comme une étuve » est :', o: ['une comparaison', 'une métaphore', 'une anaphore', 'une antithèse'], a: 0, e: 'Outil de comparaison « comme ».' },
      { q: '« les égouts soufflaient par leurs bouches de granit » est :', o: ['une personnification', 'une litote', 'une gradation', 'une périphrase'], a: 0, e: 'On prête aux égouts une bouche et un souffle humains.' },
      { q: '« une femme mariée ! une femme du monde ! du vrai monde ! » est :', o: ['une gradation', 'une antithèse', 'un euphémisme', 'une comparaison'], a: 0, e: 'Les termes sont de plus en plus forts.' },
      { q: '« Comment se présenterait-elle ? » (pensée de Duroy sans guillemets) est du :', o: ['discours indirect libre', 'discours direct', 'discours indirect', 'récit au passé simple'], a: 0, e: 'On entend la pensée du personnage sans verbe introducteur ni guillemets.' },
      { q: 'Dans Bel-Ami, la focalisation dominante est :', o: ['interne (on suit Duroy)', 'externe uniquement', 'omnisciente uniquement', 'il n\'y a pas de narrateur'], a: 0, e: 'Le lecteur voit souvent par les yeux de Duroy.' },
      { q: 'Quelle femme Duroy épouse-t-il en premier ?', o: ['Madeleine Forestier', 'Suzanne Walter', 'Mme de Marelle', 'Mme Walter'], a: 0, e: 'Il épouse la veuve de Forestier, qui l\'aide à écrire ses articles ; il épousera Suzanne à la fin.' },
      { q: 'Qui donne à Duroy le surnom de « Bel-Ami » ?', o: ['Laurine, la fille de Clotilde de Marelle', 'Madeleine Forestier', 'M. Walter', 'Rachel'], a: 0, e: 'C\'est une enfant, déjà sensible à son charme (fiche de la prof).' },
      { q: 'Combien de temps dure l\'ascension de Duroy ?', o: ['3 ans (1880-1883)', '3 mois', '20 ans', 'toute une vie'], a: 0, e: 'L\'action se déroule de 1880 à 1883 : une ascension fulgurante.' },
      { q: 'Le journal <i>La Vie française</i> sert surtout à :', o: ['soutenir les opérations de bourse de Walter', 'informer honnêtement le public', 'défendre les ouvriers', 'publier des romans'], a: 0, e: 'Presse sans déontologie, à la solde de l\'argent et de la politique.' },
      { q: 'L\'affaire du Maroc montre :', o: ['la collusion entre presse, politique et argent', 'la victoire de l\'armée française', 'l\'honnêteté des députés', 'la pauvreté de Walter'], a: 0, e: 'Walter s\'enrichit, Laroche-Mathieu devient ministre.' },
      { q: 'D\'où vient Georges Duroy ?', o: ['D\'un milieu très modeste : ses parents tiennent une auberge près de Rouen', 'D\'une famille noble', 'D\'une famille de banquiers parisiens', 'D\'Algérie'], a: 0, e: 'Il change ensuite de nom (Du Roy de Cantel) pour se faire passer pour noble.' },
      { q: '« c\'est encore par elles qu\'on arrive le plus vite » : qui donne ce conseil sur les femmes ?', o: ['Forestier', 'Walter', 'Madeleine', 'Laroche-Mathieu'], a: 0, e: 'Au début du récit ; Duroy l\'appliquera à la lettre.' },
      { q: 'À la fin du roman, Duroy devient :', o: ['rédacteur en chef et épouse Suzanne Walter', 'pauvre et seul', 'ministre de la Guerre', 'reporter débutant'], a: 0, e: 'Riche, il peut viser une carrière politique.' },
      { q: '« Le monde est aux forts » montre que Duroy :', o: ['est prêt à tout pour réussir', 'est timide', 'refuse l\'argent', 'veut quitter Paris'], a: 0, e: 'C\'est la devise de l\'arriviste.' },
    ],
  },
  {
    id: 'fr-grumberg', short: 'La plus précieuse…', icon: 'PM', color: '#636E72',
    title: 'Fiche livre : La plus précieuse des marchandises, Jean-Claude Grumberg (2019)',
    html: `
<h3>L'essentiel</h3>
${B('def', '<b>Auteur</b> : Jean-Claude Grumberg (né en 1939), dramaturge ; son père a été déporté.<br><b>Genre</b> : un <b>conte</b> (« Il était une fois… »), court récit publié en 2019 (adapté en film d\'animation en 2024).<br><b>Contexte</b> : la <b>Seconde Guerre mondiale</b> et la <b>Shoah</b> (génocide des Juifs par les nazis).<br><b>Thèmes</b> : la déportation, l\'humanité au milieu de la barbarie, l\'amour maternel, l\'espoir.')}
<h3>Résumé</h3>
<p>Dans un grand bois vivent une <b>pauvre bûcheronne</b> et un pauvre bûcheron. Elle regarde passer les <b>trains</b> (qui vont à <b>Auschwitz</b>) et croit qu'ils transportent des « marchandises ». Un jour, d'un wagon de déportés, un <b>père</b> jette l'un de ses jumeaux, une petite fille (<b>Rose</b>), enveloppée dans un <b>châle de prière</b>. La bûcheronne recueille l'enfant : c'est pour elle « la plus précieuse des marchandises ». Le <b>bûcheron</b> la rejette d'abord (c'est une enfant de « sans-cœur »), puis change : il tue les miliciens venus la chercher et le paie de sa vie. <b>L'homme à la tête cassée</b> aide aussi la bûcheronne. Le père, lui, survit au camp, où il est employé comme <b>coiffeur</b>.</p>
<h3>La fiche de la prof</h3><div class="prof">
<p>J-C. Grumberg s’inspire du conte pour son récit La plus précieuse des marchandises (2019). Il en reprend les codes narratifs (cadre de la forêt, personnages archétypaux, morale implicite) tout en les détournant pour traiter un sujet historique tragique. L’histoire est celle d’un bébé jeté d’un train de déportés à destination d’Auschwitz et recueilli par un couple de bûcherons. Ainsi, Grumberg, avec ce récit en forme de conte prolonge-t-il ce que l’on a nommé la littérature de la Shoah, des textes rédigés au lendemain de la Seconde Guerre mondiale et témoignant des expériences vécues par des déportés ayant survécu aux camps de la mort.</p>
<h4>Un conte pour dire l’horreur</h4>
<p>Plutôt que de décrire l’horreur de la déportation, avec l’acheminement en train des déportés, leur arrivée  dans les camps, Grumberg préfère recourir à des images, des allusions, des détours narratifs. Il n’évoque jamais explicitement Auschwitz ni les chambres à gaz mais parle d’un « endroit dont on ne revient pas », « un lieu où l’on se transforme en fumée ». Le père des jumeaux qui survit au camp est employé comme coiffeur, il a la charge de raser les nouveaux arrivants et de ce fait participe au processus de mise à mort voulue par les nazis avec les Sonderkommandos.</p>
<p>L’antisémitisme ambiant est aussi présent et tourné en dérision par le conteur. Le texte ne parle pas de juifs mais de « sans-cœur ». Le bûcheron, lorsqu’il refuse d’accueillir le bébé, rend compte des préjugés existant contre les juifs. Mais l’antisémitisme est tourné en dérision par le conteur qui en souligne l’absurdité par le biais de l’ironie. De même, les figures de SS et de miliciens sont dépeintes comme des caricatures grotesques et effrayantes par leur brutalité.</p>
<h4>Un conte proposant une leçon humaine</h4>
<p>Les personnages du conte incarnent différentes facettes de l’humanité confrontés à la peur, à l’horreur. La bûcheronne représente l’amour inconditionnel, le don de soi. Miséreuse, elle fait tout pour sauver l’enfant et elle l’aime simplement. L’homme à la tête cassée incarne aussi cette forme d’altruisme. Le bûcheron qui rejette d’abord l’enfant parce que juif évolue au cours du récit. Ainsi, lorsque les miliciens le lui demandent, il les tue mais le paie de sa vie. Ce personnage illustre l’idée que chacun a le pouvoir de changer, que la haine n’est pas une fatalité.</p>
<p>Le père de Rose, en jetant son enfant hors du train dans l’espoir qu’elle survive, agit dans un acte de désespoir et d’amour. Ce geste paradoxal est à la fois un abandon et un sauvetage. Il sait que le bébé a peu de chance de survivre mais il veut lui offrir la possibilité d’échapper à la mort. Ce sacrifice met en lumière la puissance de l’amour parental, qui transcende toute logique et tout instinct de possession.</p>
<h4>Un conte pour faire réfléchir sur l’Histoire</h4>
<p>L’extermination des juifs voulue par le régime nazi est montrée dans le conte comme une haine irrationnelle conduisant à l’inhumanité la plus totale. Elle transforme les bourreaux en exécutants insensibles et les victimes en « marchandises » destinées aux fours crématoires. Le conte illustre cette période de l’Histoire de la Seconde Guerre mondiale avec la barbarie nazie et leur entreprise de déshumanisation et d’extermination. La description de ce processus de destruction, où tout est organisé pour anéantir jusqu’à la mémoire des victimes, rend compte de l’horreur absolue du système nazi.</p>
<p>L’image de la « marchandise » est au centre du conte. Elle permet de mettre en lumière la manière dont les nazis ont réduit les êtres humains à de simples objets dépourvus de valeur. Dès leur arrivée dans les camps, les déportés sont dépouillés de leurs biens et sont triés, ou éliminés immédiatement ou jugés aptes au travail. Cette déshumanisation est renforcée à la fin du conte, lors de la libération des camps par les armées des Alliés, à la fin de la guerre. Les nazis ne veulent laisser aucune trace et tentent de se débarrasser des derniers corps comme des fours crématoires. Mais Grumberg détourne aussi l’image du corps marchandisé avec le bébé sauvé, devenu « la plus précieuse des marchandises », ce qui inverse totalement la logique nazie. Là où le régime nazi considérait les juifs comme des marchandises sans valeur, l’auteur attribue à cette enfant une importance infinie et affirme que la vie humaine est ce qu’il y a de plus précieux. En redonnant une place centrale à l’enfant, en faisant d’elle un symbole de survie et d’espoir, Grumberg oppose à la logique de destruction nazie une logique de préservation et de transmission.</p>
<h4>Conclusion</h4>
<p>Un conte comme La plus précieuse des marchandises permet de représenter l’indicible de la Shoah. En choisissant le conte, Grumberg ajoute une distance ironique et philosophique pour évoquer un drame historique.</p>
</div>
<h3>Les passages étudiés</h3>
<ul>
<li><b>Le bébé jeté du train</b> : un vieillard asthmatique crie « Ne fais pas ça ! » en <b>yiddish</b> ; l'instinct du père pour sauver son enfant ; <b>parallélismes</b> et <b>anaphores</b> ; présenté comme une fiction, une anecdote racontée.</li>
<li><b>Chapitre 18 : la fin de la guerre</b> : la <b>libération des camps</b> (armée soviétique, en Pologne) ; têtes de mort des SS, crématoires ; les nazis veulent <b>effacer les traces du crime</b> ; « Tenir, tenir, ça va bien finir » (répétition, <b>discours indirect libre</b>).</li>
</ul>
${B('ex', '<b>Problématique</b> : comment une scène dramatique peut-elle donner une <b>lueur d\'espoir</b> ? → la forme du conte rend l\'horreur lisible pour tous, et le geste du père et de la bûcheronne montre que l\'humanité survit.')}
${B('warn', 'Le titre est <b>ironique et bouleversant</b> : pour les nazis, les déportés sont traités comme des marchandises ; pour la bûcheronne, l\'enfant est la chose la plus précieuse au monde.')}`,
    cards: [
      ['Genre de La plus précieuse des marchandises', 'Un conte (« Il était une fois… »)'],
      ['Auteur et date', 'Jean-Claude Grumberg, 2019'],
      ['Contexte historique', 'Seconde Guerre mondiale, Shoah, déportation en train'],
      ['Qui recueille le bébé ?', 'La pauvre bûcheronne (le bébé s\'appelle Rose)'],
      ['Dans quoi le bébé est-il enveloppé ?', 'Un châle de prière (tallit)'],
      ['Langue du cri « Ne fais pas ça ! »', 'Le yiddish'],
      ['Sens du titre', 'Les déportés traités comme des marchandises / l\'enfant, trésor le plus précieux'],
      ['Que raconte le chapitre 18 ?', 'La fin de la guerre et la libération des camps'],
      ['Comment le conte nomme-t-il les Juifs ?', 'Les « sans-cœur » (l\'antisémitisme est tourné en dérision par l\'ironie)'],
      ['Comment est évoqué Auschwitz ?', 'Jamais nommé : « un endroit dont on ne revient pas », « un lieu où l\'on se transforme en fumée »'],
      ['Que fait le père au camp ?', 'Il est coiffeur : il rase les nouveaux arrivants'],
      ['Évolution du bûcheron', 'Il rejette l\'enfant puis la défend : il tue les miliciens et meurt. La haine n\'est pas une fatalité'],
      ['Ce que représente la bûcheronne', 'L\'amour inconditionnel, le don de soi'],
      ['Le geste du père', 'À la fois un abandon et un sauvetage : un acte de désespoir et d\'amour'],
      ['Comment le titre inverse la logique nazie', 'Les nazis traitent les Juifs en marchandises sans valeur ; l\'enfant devient la plus précieuse : la vie humaine vaut tout'],
    ],
    qcm: [
      { q: 'La plus précieuse des marchandises est :', o: ['un conte', 'une pièce de théâtre', 'un recueil de poèmes', 'une autobiographie'], a: 0, e: 'Il commence comme un conte : « Il était une fois… ».' },
      { q: 'Le récit se déroule pendant :', o: ['la Seconde Guerre mondiale', 'la Révolution française', 'la Première croisade', 'la guerre du Péloponnèse'], a: 0, e: 'Les trains de déportés de la Shoah.' },
      { q: 'Que croit transporter le train pour la bûcheronne ?', o: ['des marchandises', 'des soldats', 'du bois', 'des touristes'], a: 0, e: 'D\'où le titre : les déportés sont traités comme des marchandises.' },
      { q: 'Le père jette son enfant du train pour :', o: ['le sauver', 'le punir', 'l\'abandonner par colère', 'le vendre'], a: 0, e: 'C\'est un geste d\'amour et d\'instinct pour lui donner une chance de vivre.' },
      { q: 'Le bébé est enveloppé dans :', o: ['un châle de prière', 'un drapeau', 'un manteau militaire', 'un journal'], a: 0, e: 'Le châle de prière juif (tallit).' },
      { q: 'Quel est l\'effet de la forme du conte ?', o: ['Rendre l\'horreur lisible et garder une lueur d\'espoir', 'Rendre le récit comique', 'Cacher la Shoah', 'Faire un récit scientifique'], a: 0, e: 'Le conte met à distance l\'horreur et montre que l\'humanité survit.' },
      { q: 'Au chapitre 18, que veulent faire les nazis ?', o: ['Effacer les traces de leur crime', 'Libérer les déportés', 'Ouvrir les camps', 'Fêter la victoire'], a: 0, e: 'À la fin de la guerre, ils cherchent à effacer les preuves.' },
      { q: 'Comment le conte désigne-t-il les Juifs ?', o: ['les « sans-cœur »', 'les « marchands »', 'les « voyageurs »', 'il les nomme directement'], a: 0, e: 'Le conteur tourne en dérision l\'antisémitisme par l\'ironie.' },
      { q: 'Le mot « Auschwitz » ou « chambre à gaz » apparaît-il dans le conte ?', o: ['Non : Grumberg utilise des images et des allusions', 'Oui, à chaque chapitre', 'Seulement dans le titre', 'Oui, dans la première phrase'], a: 0, e: '« un endroit dont on ne revient pas », « un lieu où l\'on se transforme en fumée ».' },
      { q: 'Que devient le bûcheron ?', o: ['Il finit par défendre l\'enfant, tue les miliciens et meurt', 'Il livre l\'enfant aux miliciens', 'Il part en Amérique', 'Il devient SS'], a: 0, e: 'Chacun peut changer : la haine n\'est pas une fatalité.' },
      { q: 'Quel travail fait le père au camp ?', o: ['Coiffeur', 'Cuisinier', 'Bûcheron', 'Médecin'], a: 0, e: 'Il rase les nouveaux arrivants et participe ainsi malgré lui au processus de mise à mort.' },
      { q: 'La bûcheronne incarne :', o: ['l\'amour inconditionnel et le don de soi', 'la cupidité', 'la peur et la lâcheté', 'l\'antisémitisme'], a: 0, e: 'Misérable, elle fait tout pour sauver l\'enfant.' },
      { q: 'Le geste du père qui jette son enfant est :', o: ['à la fois un abandon et un sauvetage', 'un acte de colère', 'un accident', 'un ordre des SS'], a: 0, e: 'Un acte de désespoir et d\'amour parental.' },
      { q: 'Pourquoi Grumberg choisit-il le conte ?', o: ['Pour représenter l\'indicible avec une distance ironique et philosophique', 'Pour faire un livre pour bébés', 'Pour inventer une histoire sans lien avec l\'Histoire', 'Pour écrire un manuel d\'histoire'], a: 0, e: 'Conclusion de la fiche : le conte permet de dire l\'horreur de la Shoah.' },
      { q: '« Tenir, tenir, ça va bien finir » est :', o: ['une répétition (pensée du personnage)', 'une antithèse', 'une métaphore filée', 'une litote'], a: 0, e: 'Répétition de « tenir », en discours indirect libre.' },
    ],
  },
  {
    id: 'fr-khadra', short: 'Dieu n\'habite pas…', icon: 'DH', color: '#FDCB6E',
    title: 'Fiche livre : Dieu n\'habite pas La Havane, Yasmina Khadra (2016)',
    html: `
<h3>L'essentiel</h3>
${B('def', '<b>Auteur</b> : Yasmina Khadra, pseudonyme de <b>Mohammed Moulessehoul</b>, écrivain algérien (ancien officier de l\'armée, il a pris les prénoms de sa femme).<br><b>Genre</b> : roman, 2016.<br><b>Lieu</b> : <b>Cuba</b>, La Havane, à la fin de l\'ère Castro.<br><b>Thèmes</b> : la musique (la rumba), la vieillesse, la liberté, l\'amour, un pays qui change.')}
<h3>Résumé (début du roman)</h3>
<p><b>Juan Del Monte Jonava</b>, surnommé <b>« Don Fuego »</b>, est un chanteur de rumba d'une soixantaine d'années, célèbre dans les cabarets de La Havane. Avec l'essoufflement du régime castriste et les privatisations, il <b>perd son travail</b>. Errant dans la ville, il rencontre <b>Mayensi</b>, une jeune fille mystérieuse qui a fui sa campagne, et en tombe amoureux. Le roman suit ce dernier élan de vie d'un homme vieillissant dans un Cuba en pleine transformation.</p>
${B('warn', 'Complète cette fiche avec ce que ton professeur a dit en cours (passages étudiés, fin du livre).')}
<h3>Pistes d'analyse</h3>
<ul><li>Un <b>narrateur à la 1re personne</b> (Don Fuego) : focalisation interne, nostalgie.</li>
<li>Le titre : un pays où l'on a perdu ses repères, où la foi et l'espoir semblent absents.</li>
<li>La musique comme <b>raison de vivre</b> et comme identité.</li>
<li>Le contexte historique : la fin d'une époque politique à Cuba (Fidel Castro).</li></ul>`,
    cards: [
      ['Auteur de Dieu n\'habite pas La Havane', 'Yasmina Khadra (Mohammed Moulessehoul), écrivain algérien'],
      ['Date de publication', '2016'],
      ['Surnom du héros Juan Del Monte', '« Don Fuego »'],
      ['Métier du héros', 'Chanteur de rumba dans les cabarets de La Havane'],
      ['Jeune fille rencontrée par Don Fuego', 'Mayensi'],
      ['Lieu et contexte', 'Cuba, fin de l\'ère Castro, privatisations'],
    ],
    qcm: [
      { q: 'Yasmina Khadra est le pseudonyme de :', o: ['Mohammed Moulessehoul', 'Fabrice Caro', 'Jean-Claude Grumberg', 'Guy de Maupassant'], a: 0, e: 'Ancien officier algérien, il a pris les prénoms de sa femme.' },
      { q: 'Le roman se déroule :', o: ['à Cuba', 'en Algérie', 'à Paris', 'au Mexique'], a: 0, e: 'À La Havane, capitale de Cuba.' },
      { q: 'Don Fuego est :', o: ['un chanteur de rumba', 'un médecin', 'un soldat', 'un journaliste'], a: 0, e: 'Il chante la rumba dans les cabarets.' },
      { q: 'Pourquoi Don Fuego perd-il son travail ?', o: ['Le régime change et privatise', 'Il est malade', 'Il part en exil', 'Il se dispute avec sa femme'], a: 0, e: 'Le régime castriste s\'essouffle et les établissements sont privatisés.' },
      { q: 'Mayensi est :', o: ['une jeune fille qui a fui sa campagne', 'la fille de Don Fuego', 'une chanteuse célèbre', 'une policière'], a: 0, e: 'Don Fuego tombe amoureux de cette jeune fille mystérieuse.' },
      { q: 'Le livre a été publié en :', o: ['2016', '1885', '2024', '1927'], a: 0, e: 'Dieu n\'habite pas La Havane : 2016.' },
    ],
  },
  {
    id: 'fr-alamo', short: 'Fort Alamo', icon: 'FA', color: '#A29BFE',
    title: 'Fiche livre : Fort Alamo, Fabrice Caro (Fabcaro), 2024',
    html: `
<h3>Carte d'identité du livre</h3>
${B('def', '<b>Auteur</b> : <b>Fabrice Caro</b>, dit <b>Fabcaro</b> (né en 1973). Auteur de BD (<i>Zaï zaï zaï zaï</i>, scénariste d\'<i>Astérix</i>) et romancier (<i>Le Discours</i>, <i>Broadway</i>, <i>Samouraï</i>, <i>Journal d\'un scénario</i>).<br><b>Genre</b> : roman, <b>comédie noire</b> mêlée de mélancolie.<br><b>Parution</b> : Gallimard, collection Sygne, <b>3 octobre 2024</b> (rentrée littéraire), environ 190 pages. En poche chez <b>Folio</b> depuis février 2026.')}
<h3>Résumé</h3>
<p><b>Le point de départ.</b> Cyril, le narrateur, est un père de famille et professeur dans un lycée. Au supermarché, un homme lui passe devant à la caisse. Agacé, Cyril lui souhaite intérieurement le pire. Quelques instants plus tard, l'homme s'effondre, foudroyé (un AVC). Cyril s'en veut, et se demande s'il n'y est pas pour quelque chose.</p>
<p><b>Une série inquiétante.</b> D'autres incidents suivent : le chien du voisin, qui aboyait sans cesse, meurt ; un automobiliste pressé qui l'a doublé finit dans le fossé ; une collègue désagréable du lycée meurt à son tour. Tous ont un point commun : ils avaient agacé Cyril. Il finit par se croire doté d'un <b>pouvoir terrible</b> : faire mourir ceux qui l'énervent. Ce doute le plonge dans une <b>angoisse existentielle</b>.</p>
<p><b>En toile de fond, le deuil.</b> Cyril vient de perdre sa <b>mère</b>. Avec son frère <b>Laurent</b>, il doit vider la <b>maison de son enfance</b>, mais il repousse sans cesse le moment : c'est un champion de la procrastination. Approchent aussi les <b>fêtes de Noël</b> : les cadeaux, le repas chez son frère et sa belle-sœur… et la peur de « tuer » quelqu'un d'autre, sa belle-sœur par exemple.</p>
${B('warn', 'La fin n\'est pas racontée ici : appuie-toi sur ta lecture et sur ce qui a été vu en classe.')}
<h3>Les personnages</h3>
<ul>
<li><b>Cyril</b> : narrateur, professeur, marié, deux enfants. Un anti-héros ordinaire, râleur et lâche, au regard <b>sarcastique</b> sur le monde.</li>
<li><b>Laurent</b> : son frère, avec qui il doit vider la maison familiale.</li>
<li><b>La belle-sœur</b> : chez qui a lieu le repas de Noël, et que Cyril a peur de « tuer ».</li>
<li><b>La mère</b> : morte avant le début du roman, présente à travers les souvenirs et la maison d'enfance.</li>
<li><b>Les « victimes »</b> : le resquilleur du supermarché, le chien du voisin, le conducteur pressé, une collègue du lycée. Ce sont des figures des petites contrariétés de la vie quotidienne.</li>
</ul>
<h3>Narration et construction</h3>
<ul>
<li>Récit à la <b>1re personne</b> : on est dans la tête de Cyril, on partage ses pensées, ses mauvaises pensées et sa culpabilité.</li>
<li>Pas de découpage en chapitres : le texte se lit <b>d'une seule traite</b>, comme un long monologue intérieur.</li>
<li>Un <b>fil fantastique</b> (le pouvoir est-il réel ou n'est-ce qu'une suite de coïncidences ?) qui rappelle le doute du récit fantastique, à rapprocher par exemple du <i>Veston ensorcelé</i> de Buzzati.</li>
</ul>
<h3>Les thèmes</h3>
<ul>
<li><b>La culpabilité</b> et la responsabilité : peut-on être coupable d'une pensée ?</li>
<li><b>Le deuil</b> et la <b>nostalgie de l'enfance</b> : vider la maison, c'est dire adieu à son passé.</li>
<li><b>Les irritations du quotidien</b> : files d'attente, voisins, conducteurs, hiérarchie, cadeaux de Noël… une satire de la vie de la classe moyenne.</li>
<li><b>La famille</b> : les repas de fêtes, les relations entre frères.</li>
<li><b>L'angoisse</b> et la solitude derrière le rire.</li>
</ul>
<h3>Le titre : pistes d'interprétation</h3>
<p>Le roman n'explique pas directement son titre ; c'est à toi de l'interpréter. Le <b>fort Alamo</b> (Texas, 1836) est le symbole d'un siège désespéré. On peut y voir :</p>
<ul><li>un homme <b>assiégé</b> par le monde extérieur et ses agacements, qui se défend comme il peut ;</li>
<li>la <b>maison d'enfance</b> comme dernier refuge, le « fort » qu'on n'arrive pas à abandonner ;</li>
<li>un clin d'œil aux <b>westerns</b> et aux jeux d'enfants, en lien avec la nostalgie.</li></ul>
<h3>Le style et l'humour</h3>
<ul><li><b>L'absurde</b> : une idée folle (tuer par la pensée) traitée avec le plus grand sérieux.</li>
<li><b>Le sarcasme qui se retourne contre le narrateur</b> : en se moquant des autres, Cyril révèle ses propres défauts et fragilités.</li>
<li><b>L'ironie</b> et l'<b>autodérision</b>.</li>
<li><b>L'hyperbole</b> : l'exagération des petits malheurs.</li>
<li>Le <b>mélange des registres</b> : comique et tragique (la mort, le deuil) dans la même scène.</li>
<li>Une écriture simple et fluide, proche de l'oral.</li></ul>
${B('ex', '<b>Problématique possible</b> : comment Fabcaro fait-il rire avec la mort et le deuil ?<br><b>I.</b> Un comique de l\'absurde né du quotidien (situations banales qui dérapent, pouvoir imaginaire).<br><b>II.</b> Un narrateur sarcastique qui se démasque lui-même (lâcheté, mauvaise foi, culpabilité).<br><b>III.</b> Un rire mélancolique : derrière l\'humour, le deuil, l\'enfance perdue et l\'angoisse.')}
<h3>La réception</h3>
<p>Le livre a été plutôt bien accueilli : les lecteurs saluent l'humour et la justesse du regard. Certains critiques le trouvent toutefois plus triste que les précédents romans de l'auteur, et jugent le dernier tiers un peu répétitif.</p>`,
    cards: [
      ['Vrai nom de Fabcaro', 'Fabrice Caro'],
      ['Éditeur et date', 'Gallimard, octobre 2024 (Folio en 2026)'],
      ['Narrateur', 'Cyril, professeur et père de famille, à la 1re personne'],
      ['Scène de départ', 'Un resquilleur au supermarché s\'effondre juste après que Cyril lui a souhaité le pire'],
      ['Le « pouvoir » de Cyril', 'Il se croit capable de faire mourir ceux qui l\'agacent'],
      ['Frère de Cyril', 'Laurent, avec qui il doit vider la maison de leur mère'],
      ['Deuil dans le roman', 'La mort récente de la mère de Cyril'],
      ['Période de l\'action', 'Avant et pendant les fêtes de Noël'],
      ['Ton de Fabcaro', 'Comédie noire : absurde, sarcasme, autodérision, mélancolie'],
      ['Ironie', 'Dire le contraire de ce qu\'on pense pour se moquer'],
      ['Absurde', 'Situation illogique racontée comme si elle était normale'],
      ['Le fort Alamo historique', 'Siège au Texas (1836) : symbole d\'une résistance désespérée'],
    ],
    qcm: [
      { q: 'Fabcaro est :', o: ['Fabrice Caro, auteur de BD et romancier', 'un peintre espagnol', 'un philosophe des Lumières', 'un chanteur de rumba'], a: 0, e: 'Auteur de <i>Zaï zaï zaï zaï</i>, du <i>Discours</i>, de <i>Fort Alamo</i>…' },
      { q: 'Le ton de Fort Alamo est surtout :', o: ['une comédie noire et mélancolique', 'épique et guerrier', 'tragique et en vers', 'scientifique'], a: 0, e: 'Humour absurde et sarcasme, mêlés au deuil.' },
      { q: 'Dire le contraire de ce que l\'on pense pour se moquer, c\'est :', o: ['l\'ironie', 'la litote', 'l\'anaphore', 'la comparaison'], a: 0, e: 'Procédé clé de l\'humour de Fabcaro.' },
      { q: 'Fort Alamo est paru en :', o: ['2024', '2016', '1885', '2019'], a: 0, e: 'Gallimard, octobre 2024.' },
      { q: 'Le titre évoque :', o: ['un siège célèbre, l\'image d\'un homme assiégé', 'une plage', 'un roi de France', 'un tableau'], a: 0, e: 'Le fort Alamo (Texas, 1836) : résistance désespérée.' },
      { q: 'Où commence l\'histoire ?', o: ['à la caisse d\'un supermarché', 'dans une tranchée', 'sur un bateau', 'au tribunal'], a: 0, e: 'Un homme passe devant Cyril, qui lui souhaite le pire ; l\'homme s\'effondre.' },
      { q: 'Que croit Cyril ?', o: ['qu\'il fait mourir ceux qui l\'agacent', 'qu\'il est immortel', 'qu\'il lit dans les pensées', 'qu\'il voyage dans le temps'], a: 0, e: 'Une suite de morts le persuade qu\'il a un pouvoir terrible.' },
      { q: 'Quel deuil Cyril traverse-t-il ?', o: ['la mort de sa mère', 'la mort de sa femme', 'la mort de son fils', 'aucun'], a: 0, e: 'Il doit vider la maison d\'enfance avec son frère Laurent.' },
      { q: 'Comment s\'appelle le frère de Cyril ?', o: ['Laurent', 'Georges', 'Fabrice', 'Davy'], a: 0, e: 'Ils doivent vider ensemble la maison de leur mère.' },
      { q: 'Le roman est raconté :', o: ['à la 1re personne par Cyril', 'à la 3e personne par un narrateur omniscient', 'sous forme de lettres', 'en vers'], a: 0, e: 'On partage les pensées et la culpabilité du narrateur.' },
      { q: 'Qu\'est-ce que Cyril repousse sans cesse ?', o: ['vider la maison de sa mère', 'passer son permis', 'déménager à l\'étranger', 'écrire un roman'], a: 0, e: 'Il est un champion de la procrastination.' },
      { q: 'À quelle période de l\'année se passe le roman ?', o: ['à l\'approche de Noël', 'en plein été', 'à la rentrée de septembre', 'à Pâques'], a: 0, e: 'Cadeaux, repas de famille chez le frère et la belle-sœur.' },
      { q: 'Le sarcasme de Cyril finit surtout par :', o: ['révéler ses propres défauts', 'le rendre héroïque', 'faire de lui un saint', 'n\'avoir aucun effet'], a: 0, e: 'Le rire se retourne contre le narrateur.' },
      { q: 'Mêler le comique et la mort dans une même scène, c\'est :', o: ['un mélange des registres', 'une rime', 'une didascalie', 'un alexandrin'], a: 0, e: 'Comédie noire : on rit de choses graves.' },
    ],
  },
  {
    id: 'fr-nommur', short: 'Le Nom sur le mur', icon: 'NM', color: '#A29BFE',
    title: 'Fiche livre : Le Nom sur le mur, Hervé Le Tellier (2024)',
    html: `
<h3>Carte d'identité du livre</h3>
${B('def', '<b>Auteur</b> : <b>Hervé Le Tellier</b> (né en 1957), prix <b>Goncourt 2020</b> pour <i>L\'Anomalie</i>, membre et président de l\'<b>Oulipo</b> (groupe d\'écrivains qui joue avec les contraintes d\'écriture, comme Perec et Queneau).<br><b>Genre</b> : <b>récit</b> à mi-chemin entre l\'<b>enquête</b>, la biographie et l\'autobiographie ; illustré de photos et de documents.<br><b>Parution</b> : Gallimard, <b>avril 2024</b>, environ 170 pages. En poche chez Folio.')}
<h3>Résumé</h3>
<p><b>Le point de départ.</b> Hervé Le Tellier achète une maison dans la <b>Drôme provençale</b>. Sur un mur, il découvre un nom gravé : <b>André Chaix</b>. Il apprend qu'il s'agit d'un jeune <b>résistant</b> tué par les soldats allemands en <b>1944</b>, à <b>20 ans</b>.</p>
<p><b>L'enquête.</b> L'auteur ne sait presque rien de lui et part à sa recherche à partir de traces fragmentaires : témoignages, archives, une exposition sur la Résistance dans la Drôme (avec des photos d'André et de son frère), une boîte contenant ses papiers d'identité et l'article de journal annonçant ses obsèques. Il découvre un jeune homme ordinaire, fils de boulanger, amoureux de sa fiancée <b>Simone</b>, engagé dans le maquis.</p>
<p><b>Les réflexions.</b> Le récit s'élargit : l'auteur s'interroge sur l'<b>Occupation</b>, la <b>collaboration</b>, ce qui pousse les uns à résister et les autres à obéir. Il convoque le film <i>Nuit et Brouillard</i> (Resnais, 1956), l'<b>expérience de Milgram</b> sur la soumission à l'autorité et le film <i>La Vague</i>. Il fait aussi des liens avec sa propre vie, notamment le souvenir d'une jeune femme qu'il a aimée, morte à 20 ans. Il montre enfin ses choix d'écrivain, ce qu'il décide d'écrire ou non.</p>
<h3>Les personnes du livre</h3>
<ul>
<li><b>André Chaix</b> : jeune résistant drômois (maquis, FFI), mort en 1944 à 20 ans. Une vie brève et une mort « sans éclat », comme beaucoup d'autres.</li>
<li><b>Simone</b> : sa fiancée.</li>
<li><b>Hervé Le Tellier</b> : l'auteur, à la fois <b>narrateur et enquêteur</b>, qui intervient à la 1re personne.</li>
<li><b>Des figures citées</b> : Stanley Milgram, Alain Resnais, et les auteurs de l'Oulipo.</li>
</ul>
${B('warn', 'Attention : ce ne sont pas des personnages inventés. André Chaix a réellement existé ; c\'est ce qui fait de ce livre un <b>récit</b> et non un roman de fiction.')}
<h3>Narration et construction</h3>
<ul>
<li>Un <b>narrateur-auteur</b> : Le Tellier raconte son enquête et ses doutes.</li>
<li>Un texte en <b>fragments</b> qui mêle plusieurs fils : la vie d'André Chaix, l'enquête de l'auteur, sa propre vie, des réflexions sur l'Histoire.</li>
<li>Des <b>documents</b> insérés (photos, papiers, article) qui servent de preuves, comme dans une enquête historique.</li>
<li>Un récit <b>réflexif</b> : l'auteur commente sa façon d'écrire et ses hésitations.</li>
</ul>
<h3>Les thèmes</h3>
<ul>
<li><b>La mémoire</b> : sauver de l'oubli un nom, une vie ordinaire.</li>
<li><b>La Résistance et l'Occupation</b> (1940-1944).</li>
<li><b>L'obéissance et la liberté</b> : pourquoi certains collaborent, pourquoi d'autres résistent ?</li>
<li><b>La fragilité de la démocratie</b> face aux extrêmes, hier et aujourd'hui.</li>
<li><b>La jeunesse fauchée</b> : mourir à 20 ans.</li>
<li><b>Le rapport entre histoire et littérature</b> : comment écrire sur une personne réelle sans la trahir ?</li>
</ul>
<h3>Le titre</h3>
<p>« Le nom sur le mur » désigne le nom gravé d'André Chaix, point de départ de l'enquête. On peut y voir aussi les <b>noms des monuments aux morts et des plaques commémoratives</b> : des noms que l'on lit sans savoir qui se cache derrière. Le livre redonne une histoire à ce nom.</p>
<h3>Le style</h3>
<ul><li>Une écriture <b>sobre</b>, qui refuse le grand discours héroïque.</li>
<li>Un ton parfois <b>malicieux</b>, typique de l'auteur.</li>
<li>Un mélange de genres : <b>enquête, biographie, autobiographie, essai</b>.</li></ul>
${B('ex', '<b>Lien avec le programme</b> (le roman et le récit : littérature et histoire) : comme Stendhal à Waterloo ou Malraux à Shanghai, Le Tellier écrit sur un moment historique, mais du point de vue d\'un individu ordinaire. Différence : ici, tout est réel et l\'auteur se met en scène dans son enquête.')}
<h3>La réception</h3>
<p>Le livre a été bien accueilli : la presse a salué la façon dont l'auteur « fait revivre » un résistant oublié. Certains critiques ont trouvé l'enquête un peu dispersée.</p>`,
    cards: [
      ['Auteur du Nom sur le mur', 'Hervé Le Tellier (Goncourt 2020 pour L\'Anomalie)'],
      ['Oulipo', 'Groupe d\'écrivains qui écrivent sous contrainte (Perec, Queneau, Le Tellier)'],
      ['Date et éditeur', 'Gallimard, avril 2024'],
      ['Genre', 'Récit : enquête, biographie et autobiographie mêlées'],
      ['André Chaix', 'Jeune résistant drômois tué en 1944, à 20 ans'],
      ['Point de départ', 'Un nom gravé sur le mur de la maison achetée par l\'auteur dans la Drôme'],
      ['Simone', 'La fiancée d\'André Chaix'],
      ['Expérience de Milgram', 'Expérience sur la soumission à l\'autorité, citée par l\'auteur'],
      ['Nuit et Brouillard', 'Film d\'Alain Resnais (1956) sur les camps, cité dans le livre'],
      ['Thème central', 'La mémoire : sauver une vie ordinaire de l\'oubli'],
    ],
    qcm: [
      { q: 'Qui a écrit Le Nom sur le mur ?', o: ['Hervé Le Tellier', 'Max de Paz', 'Fabcaro', 'Jean-Claude Grumberg'], a: 0, e: 'Prix Goncourt 2020 pour <i>L\'Anomalie</i>.' },
      { q: 'Quel est le point de départ du livre ?', o: ['un nom gravé sur un mur de sa maison', 'une lettre trouvée dans un grenier', 'un rêve', 'une photo sur Internet'], a: 0, e: 'Le nom d\'André Chaix, dans une maison de la Drôme.' },
      { q: 'Qui était André Chaix ?', o: ['un jeune résistant tué en 1944', 'un général de Napoléon', 'un écrivain de l\'Oulipo', 'un soldat de 14-18'], a: 0, e: 'Il est mort à 20 ans, tué par les soldats allemands.' },
      { q: 'Dans quel département se passe l\'enquête ?', o: ['la Drôme', 'la Bretagne', 'le Nord', 'la Corse'], a: 0, e: 'La Drôme provençale.' },
      { q: 'Le Nom sur le mur est plutôt :', o: ['un récit-enquête sur une personne réelle', 'un roman de science-fiction', 'une pièce de théâtre', 'un recueil de poèmes'], a: 0, e: 'André Chaix a réellement existé.' },
      { q: 'Comment s\'appelle la fiancée d\'André ?', o: ['Simone', 'Élise', 'Madeleine', 'Clotilde'], a: 0, e: 'Simone, évoquée à travers leur amour.' },
      { q: 'Quelle expérience sur l\'obéissance l\'auteur cite-t-il ?', o: ['l\'expérience de Milgram', 'l\'expérience de Pavlov', 'la loi de Newton', 'l\'expérience de Rutherford'], a: 0, e: 'Pour comprendre pourquoi des gens obéissent à des ordres inhumains.' },
      { q: 'Le narrateur du livre est :', o: ['l\'auteur lui-même, qui mène l\'enquête', 'André Chaix', 'un narrateur omniscient', 'Simone'], a: 0, e: 'Le Tellier se met en scène et commente ses choix d\'écriture.' },
      { q: 'L\'Oulipo est :', o: ['un groupe d\'écrivains qui écrivent sous contrainte', 'un réseau de résistants', 'un prix littéraire', 'un journal'], a: 0, e: 'Fondé en 1960 ; Perec, Queneau, Le Tellier en font partie.' },
      { q: 'Le thème principal du livre est :', o: ['la mémoire d\'une vie ordinaire', 'la conquête spatiale', 'la vie à la cour de Versailles', 'le sport'], a: 0, e: 'Redonner une histoire à un nom oublié.' },
    ],
  },
  {
    id: 'fr-manche', short: 'La Manche', icon: 'LM', color: '#A29BFE',
    title: 'Fiche livre : La Manche, Max de Paz (2024)',
    html: `
<h3>Carte d'identité du livre</h3>
${B('def', '<b>Auteur</b> : <b>Max de Paz</b>, né en <b>2002</b>, étudiant parisien (philosophie, sciences sociales). C\'est son <b>premier roman</b>, écrit à une vingtaine d\'années.<br><b>Genre</b> : <b>roman</b> court, sous forme de <b>monologue</b>.<br><b>Parution</b> : Gallimard, <b>février 2024</b>, environ 125 pages. En poche chez Folio (2025).<br><b>Dédicace</b> : à un sans-abri mort de froid à Paris en février 2023.')}
<h3>Résumé</h3>
<p><b>La situation.</b> Le narrateur a une vingtaine d'années. Il vit dans la rue à <b>Paris</b>, dans le <b>Ve arrondissement</b>, autour du <b>Panthéon</b>, de la rue Mouffetard et de la Contrescarpe. Il « fait la manche » : il demande de l'argent aux passants.</p>
<p><b>Le quotidien de la rue.</b> Il raconte ses journées : le froid, la faim, les pièces qu'on donne ou qu'on refuse, le regard (ou l'indifférence) des passants, la police, les disputes pour les meilleurs emplacements. Il présente ses compagnons : <b>Philippe</b>, <b>Moussa</b>, <b>Tamás</b>.</p>
<p><b>Son histoire.</b> Peu à peu, par petites touches, il révèle comment il en est arrivé là : une famille qui s'est défaite, un frère aîné tombé dans l'alcool et la drogue, la chute dans la rue.</p>
<p><b>Élise.</b> Il rencontre <b>Élise</b>, une jeune femme de la rue, poétesse « écorchée vive ». Elle prend une place à part dans sa vie et lui redonne de l'espoir. Sa <b>colère</b>, d'abord retenue, se transforme en <b>révolte</b> contre l'injustice.</p>
${B('warn', 'La fin n\'est pas racontée ici : appuie-toi sur ta lecture et sur le travail fait en classe.')}
<h3>Les personnages</h3>
<ul>
<li><b>Le narrateur</b> : jeune sans-abri d'une vingtaine d'années, lucide, drôle et en colère.</li>
<li><b>Philippe</b> : installé place du Panthéon, il lit beaucoup ; c'est le « chouchou » des passants, celui qui reçoit le plus.</li>
<li><b>Moussa</b> : installé rue de l'Estrapade ; il reçoit moins de dons que Philippe, ce qui montre une <b>charité inégale</b> (et parfois raciste).</li>
<li><b>Tamás</b> : un Rom qui vit dans la rue avec sa famille, plus agressif avec les passants.</li>
<li><b>Élise</b> : jeune femme poétesse, tourmentée ; elle compte beaucoup pour le narrateur.</li>
<li><b>Le frère aîné</b> : apprenti pâtissier, tombé dans l'alcool et la drogue ; il était un modèle pour le narrateur.</li>
<li><b>Les passants</b> : le « public » de la manche, généreux, gênés ou indifférents.</li>
</ul>
<h3>Narration et construction</h3>
<ul>
<li>Récit à la <b>1re personne</b> : le narrateur nous parle directement, comme dans un <b>monologue</b>.</li>
<li><b>Chapitres très courts</b>, comme des instantanés de la vie de rue.</li>
<li>Le passé du narrateur est révélé <b>par fragments</b> au fil du livre (retours en arrière).</li>
</ul>
<h3>Les thèmes</h3>
<ul>
<li><b>La pauvreté et l'exclusion</b> : la vie des sans-abri à Paris.</li>
<li><b>Le regard des autres</b> : être vu, ignoré, jugé.</li>
<li><b>La charité</b> et ses limites : qui reçoit, qui ne reçoit pas, et pourquoi.</li>
<li><b>L'injustice sociale</b> : des gens dorment dehors à côté d'immeubles vides.</li>
<li><b>La dignité</b>, la solidarité et l'amour (Élise) dans la misère.</li>
<li><b>La colère et la révolte</b>.</li>
</ul>
<h3>Le titre</h3>
<p>« Faire <b>la manche</b> », c'est mendier, demander de l'argent dans la rue (à l'origine, en tendant sa manche ou la main). Le titre résume le quotidien du narrateur : sa survie dépend des pièces des autres.</p>
<h3>Le style</h3>
<ul><li>Une <b>langue orale</b> et familière : suppression du « ne » de la négation (« je vais pas me plaindre »), argot.</li>
<li>Des <b>phrases courtes</b> et percutantes.</li>
<li>Un <b>humour</b> qui allège la noirceur sans la cacher : on rit, puis on est touché.</li>
<li>Un <b>registre réaliste</b> : description précise des lieux réels de Paris.</li></ul>
${B('ex', '<b>Problématique possible</b> : comment Max de Paz donne-t-il une voix aux invisibles ?<br><b>I.</b> Un narrateur qui parle directement au lecteur (1re personne, oralité, monologue).<br><b>II.</b> Une peinture réaliste et sans misérabilisme de la rue (lieux précis, humour, compagnons).<br><b>III.</b> Une critique de la société (indifférence, charité inégale, injustice) qui fait naître la révolte.')}
<h3>La réception</h3>
<p>Le roman a été salué comme un <b>premier roman « coup de poing »</b>, plein d'humour et d'empathie. Quelques critiques trouvent que les sans-abri y sont parfois un peu idéalisés.</p>`,
    cards: [
      ['Auteur de La Manche', 'Max de Paz, né en 2002 (premier roman)'],
      ['Date et éditeur', 'Gallimard, février 2024'],
      ['Narrateur', 'Un jeune sans-abri d\'une vingtaine d\'années, à la 1re personne'],
      ['Lieu', 'Paris, Ve arrondissement (Panthéon, Mouffetard, Contrescarpe)'],
      ['Faire la manche', 'Mendier, demander de l\'argent aux passants'],
      ['Élise', 'Jeune poétesse de la rue qui redonne espoir au narrateur'],
      ['Philippe', 'Le sans-abri du Panthéon, grand lecteur, « chouchou » des passants'],
      ['Moussa', 'Sans-abri qui reçoit moins que Philippe : charité inégale'],
      ['Style de La Manche', 'Oral, familier, phrases courtes, humour'],
      ['Thèmes', 'Pauvreté, regard des autres, charité, injustice, révolte'],
    ],
    qcm: [
      { q: 'Qui a écrit La Manche ?', o: ['Max de Paz', 'Hervé Le Tellier', 'Guy de Maupassant', 'Yasmina Khadra'], a: 0, e: 'Premier roman d\'un auteur né en 2002.' },
      { q: 'Que signifie « faire la manche » ?', o: ['mendier dans la rue', 'traverser la mer', 'coudre un vêtement', 'faire du sport'], a: 0, e: 'Demander de l\'argent aux passants.' },
      { q: 'Où vit le narrateur ?', o: ['dans la rue, dans le Ve arrondissement de Paris', 'dans un château en Normandie', 'à Marseille', 'à la campagne'], a: 0, e: 'Autour du Panthéon et de la rue Mouffetard.' },
      { q: 'Le récit est mené :', o: ['à la 1re personne par le narrateur sans-abri', 'à la 3e personne', 'sous forme de lettres', 'en vers'], a: 0, e: 'Un monologue qui s\'adresse au lecteur.' },
      { q: 'Qui est Élise ?', o: ['une jeune poétesse de la rue', 'la mère du narrateur', 'une policière', 'une passante riche'], a: 0, e: 'Elle redonne espoir au narrateur.' },
      { q: 'Pourquoi Philippe reçoit-il plus que Moussa ?', o: ['les passants ont une charité inégale', 'il chante mieux', 'il est plus jeune', 'il vend des journaux'], a: 0, e: 'Le roman montre une générosité sélective, parfois raciste.' },
      { q: 'Quelle caractéristique a la langue du roman ?', o: ['elle est orale et familière', 'elle est en vieux français', 'elle est en alexandrins', 'elle est très soutenue'], a: 0, e: 'Ex. : la négation sans « ne ».' },
      { q: 'En quelle année est paru La Manche ?', o: ['2024', '1885', '2016', '2020'], a: 0, e: 'Gallimard, février 2024.' },
      { q: 'Comment le passé du narrateur est-il raconté ?', o: ['par fragments, au fil du livre', 'en entier au premier chapitre', 'jamais', 'dans une préface'], a: 0, e: 'Famille défaite, frère aîné tombé dans la drogue…' },
      { q: 'Quel sentiment grandit chez le narrateur ?', o: ['la colère, qui devient révolte', 'l\'indifférence', 'la joie de vivre dans la rue', 'l\'ennui'], a: 0, e: 'Contre l\'injustice et l\'indifférence.' },
    ],
  },
  {
    id: 'fr-roman', short: 'Roman & histoire', icon: 'R', color: '#D63031',
    title: 'Le roman et le récit du XVIIIe au XXIe siècle : littérature et histoire',
    html: `
<h3>Texte 1 : Voltaire, Candide (1759)</h3>
${B('def', '<b>Voltaire</b> : philosophe des <b>Lumières</b> (XVIIIe s.) qui critique la société. <b>Candide</b> est un <b>conte philosophique</b> ; le titre est le nom du personnage principal. L\'épisode du <b>« nègre de Surinam »</b> dénonce l\'<b>esclavage</b> : « C\'est à ce prix que vous mangez du sucre en Europe ».')}
<h3>Texte 2 : Stendhal, La Chartreuse de Parme (1839)</h3>
<p>Fabrice del Dongo, jeune héros <b>idéaliste</b> qui admire <b>Napoléon</b>, se retrouve à la bataille de <b>Waterloo</b> sans rien comprendre : inexpérimenté, il ne mesure pas le danger. La guerre est vue par un regard naïf (<b>focalisation interne</b>), ce qui la démythifie.</p>
<h3>Texte 3 : Malraux, La Condition humaine (1933) — l'incipit</h3>
<ul><li><b>Roman historique</b> : Chine, <b>Shanghai, 21 mars 1927</b>, période pré-révolutionnaire (nationalistes de Tchang Kaï-chek alliés aux communistes).</li>
<li><b>Tchen</b>, terroriste, doit tuer un homme endormi sous une moustiquaire. Début <b>in medias res</b> (au milieu de l'action).</li></ul>
${B('ex', '<b>Problématique</b> : comment le romancier crée-t-il du <b>suspense</b> ?<br><b>I. Le débat intérieur de Tchen</b> : discours indirect libre, presque un roman policier, <b>antithèse</b> fermeté / « chair d\'homme », écriture <b>cinématographique</b> (lumière du building).<br><b>II. Un passage à l\'acte difficile</b> : dilemme entre ses idées et l\'acte (« Assassiner n\'est pas seulement tuer ») ; champ lexical du malaise ; scène immobile comme un arrêt sur image ; hyperbole.')}
<h3>Méthode : le paragraphe argumenté</h3>
<ol><li>Une phrase générale (thème, contexte).</li><li>2 à 4 arguments développés avec des <b>exemples</b> précis (« Dans… de…, le personnage de… »).</li><li>Une phrase <b>bilan</b>.</li></ol>`,
    cards: [
      ['Genre de Candide', 'Conte philosophique (Voltaire, Lumières)'],
      ['Ce que dénonce « le nègre de Surinam »', 'L\'esclavage'],
      ['In medias res', 'Le récit commence au milieu de l\'action'],
      ['Incipit', 'Le début d\'un roman'],
      ['Cadre de La Condition humaine', 'Shanghai, 21 mars 1927'],
      ['Personnage de l\'incipit de Malraux', 'Tchen, qui doit tuer un homme endormi'],
      ['Fabrice chez Stendhal', 'Jeune idéaliste, admirateur de Napoléon, perdu à Waterloo'],
    ],
    qcm: [
      { q: 'Candide de Voltaire est :', o: ['un conte philosophique', 'un roman réaliste', 'une tragédie', 'un recueil de poèmes'], a: 0, e: 'Voltaire, philosophe des Lumières, utilise le conte pour critiquer la société.' },
      { q: 'L\'épisode du « nègre de Surinam » dénonce :', o: ['l\'esclavage', 'la guerre de Cent Ans', 'la Révolution', 'la presse'], a: 0, e: '« C\'est à ce prix que vous mangez du sucre en Europe. »' },
      { q: 'L\'incipit de La Condition humaine commence :', o: ['in medias res', 'par un portrait de l\'auteur', 'par la fin de l\'histoire', 'par une lettre'], a: 0, e: 'On est plongé directement dans l\'action : Tchen va tuer.' },
      { q: 'La Condition humaine se déroule à :', o: ['Shanghai en 1927', 'Paris en 1885', 'Waterloo en 1815', 'La Havane'], a: 0, e: 'Chine pré-révolutionnaire, 21 mars 1927.' },
      { q: 'Quel procédé Malraux utilise-t-il pour créer du suspense ?', o: ['Le débat intérieur de Tchen et une scène presque immobile', 'Un narrateur qui raconte la fin dès le début', 'Des dialogues comiques', 'Une chanson'], a: 0, e: 'Discours indirect libre, hésitation, arrêt sur image.' },
      { q: 'Malraux a publié La Condition humaine en :', o: ['1933', '1759', '1885', '2019'], a: 0, e: 'Prix Goncourt 1933.' },
      { q: 'Chez Stendhal, Fabrice à Waterloo est :', o: ['naïf et inexpérimenté', 'un général expérimenté', 'un espion anglais', 'absent de la bataille'], a: 0, e: 'Son regard naïf démythifie la guerre.' },
    ],
  },
  {
    id: 'fr-langue', short: 'Syntaxe & récit', icon: 'Ab', color: '#00CEC9',
    title: 'Langue : formation des mots, syntaxe, discours et focalisation',
    html: `
<h3>1. Formation des mots</h3>
${B('ex', '<b>in</b> | <b>contest</b>able | <b>ment</b> = <b>préfixe</b> + <b>radical</b> + <b>suffixe</b> (ici suffixe adverbial « -ment »).')}
<h3>2. Relier les propositions</h3>
<table class="tbl"><tr><th>Relation</th><th>Comment ?</th><th>Exemple</th></tr>
<tr><td><b>Juxtaposition</b></td><td>ponctuation (virgule, point-virgule)</td><td>Je le vis, je marchai vers lui.</td></tr>
<tr><td><b>Coordination</b></td><td>conjonction de coordination (mais, ou, et, donc, or, ni, car) ou adverbe (puis…)</td><td>Je pris le métro puis me rendis au travail.</td></tr>
<tr><td><b>Subordination</b></td><td>principale + subordonnée (quand, que, parce que, qui…)</td><td>Quand je pris le métro, je trouvai qu'il y avait du monde.</td></tr></table>
${B('def', '<b>Proposition subordonnée relative</b> : introduite par un <b>pronom relatif</b> (qui, que, quoi, dont, où, lequel…), elle complète un nom (l\'antécédent). Ex : « Le livre <u>que je lis</u> ».<br><b>Relative substantive</b> (sans antécédent) : elle a la fonction d\'un GN. Ex : « <u>Qui dort</u> dîne », « Je sais <u>ce que tu veux</u> ».')}
<h3>3. Rapporter les paroles</h3>
<ul><li><b>Discours direct</b> : guillemets, verbe de parole, temps du dialogue. « Je viendrai », dit-il.</li>
<li><b>Discours indirect</b> : subordonnée introduite par un verbe de parole. Il dit qu'il viendrait.</li>
<li><b>Discours indirect libre</b> : les pensées/paroles du personnage sont mêlées au récit, <b>sans guillemets ni verbe introducteur</b>. Viendrait-il ? Oui, il viendrait.</li></ul>
<h3>4. Les points de vue (focalisations)</h3>
<ul><li><b>Interne</b> : on voit par les yeux d'un personnage.</li>
<li><b>Externe</b> : le narrateur décrit de l'extérieur, comme une caméra, sans connaître les pensées.</li>
<li><b>Omnisciente</b> : le narrateur sait tout (pensées de tous, passé, futur).</li></ul>`,
    cards: [
      ['Préfixe / radical / suffixe de « incontestablement »', 'in- / contest / -able-ment'],
      ['Juxtaposition', 'Propositions reliées par une ponctuation'],
      ['Coordination', 'Propositions reliées par une conjonction de coordination (mais, ou, et, donc, or, ni, car)'],
      ['Subordination', 'Une proposition principale + une proposition subordonnée'],
      ['Pronoms relatifs', 'qui, que, quoi, dont, où, lequel…'],
      ['Discours indirect libre', 'Paroles ou pensées mêlées au récit, sans guillemets ni verbe introducteur'],
      ['Focalisation interne', 'On voit par les yeux d\'un personnage'],
      ['Focalisation omnisciente', 'Le narrateur sait tout de tous les personnages'],
    ],
    qcm: [
      { q: '« Je le vis, je marchai vers lui » : les propositions sont :', o: ['juxtaposées', 'coordonnées', 'subordonnées', 'relatives'], a: 0, e: 'Elles sont reliées par une simple virgule.' },
      { q: '« Il pleut, donc je reste » : « donc » marque :', o: ['une coordination', 'une subordination', 'une juxtaposition', 'une relative'], a: 0, e: 'Donc fait partie de « mais, ou, et, donc, or, ni, car ».' },
      { q: 'Dans « Le livre que je lis est long », « que je lis » est :', o: ['une subordonnée relative', 'une principale', 'une proposition coordonnée', 'un complément circonstanciel de temps'], a: 0, e: 'Introduite par le pronom relatif « que », elle complète l\'antécédent « livre ».' },
      { q: 'Dans « incontestablement », « in- » est :', o: ['un préfixe', 'un suffixe', 'le radical', 'une terminaison verbale'], a: 0, e: 'Préfixe privatif placé avant le radical.' },
      { q: 'Quel pronom n\'est PAS un pronom relatif ?', o: ['mais', 'dont', 'où', 'lequel'], a: 0, e: '« mais » est une conjonction de coordination.' },
      { q: '« Viendrait-elle ? Il n\'en savait rien. » (sans guillemets) est du :', o: ['discours indirect libre', 'discours direct', 'discours indirect', 'dialogue théâtral'], a: 0, e: 'La pensée du personnage est fondue dans le récit.' },
      { q: 'Un narrateur qui connaît les pensées de tous les personnages adopte une focalisation :', o: ['omnisciente', 'interne', 'externe', 'neutre seulement'], a: 0, e: 'Omniscient = qui sait tout.' },
      { q: '« Quand je pris le métro, je trouvai qu\'il y avait du monde » contient :', o: ['des subordonnées', 'uniquement des juxtapositions', 'aucun verbe conjugué', 'une seule proposition'], a: 0, e: '« Quand je pris le métro » et « qu\'il y avait du monde » sont subordonnées à « je trouvai ».' },
    ],
  },
  {
    id: 'fr-figures', short: 'Figures de style', icon: 'FS', color: '#E84393',
    title: 'Les figures de style',
    html: `
<h3>Les figures d'analogie (rapprocher)</h3>
<table class="tbl"><tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
<tr><td><b>Comparaison</b></td><td>rapproche 2 éléments avec un <b>outil</b> (comme, tel, pareil à…)</td><td>Paris chaude <u>comme</u> une étuve</td></tr>
<tr><td><b>Métaphore</b></td><td>comparaison <b>sans outil</b></td><td>le filet de sa tendresse</td></tr>
<tr><td><b>Personnification</b></td><td>donner des traits humains à une chose/un animal</td><td>la ville sue ; les égouts soufflaient</td></tr>
<tr><td><b>Allégorie</b></td><td>représenter une idée abstraite par une image concrète</td><td>la Mort avec sa faux</td></tr></table>
<h3>Les figures d'insistance</h3>
<table class="tbl"><tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
<tr><td><b>Anaphore</b></td><td>répétition d'un mot <b>en début</b> de phrases/vers</td><td>Comment n'y ai-je pas songé ? Comment…</td></tr>
<tr><td><b>Gradation</b></td><td>termes d'intensité <b>croissante</b></td><td>il la séduisait, la captivait, la conquérait</td></tr>
<tr><td><b>Énumération</b></td><td>liste d'éléments</td><td>soins, attentes, galanteries, soupirs, cadeaux</td></tr>
<tr><td><b>Hyperbole</b></td><td><b>exagération</b></td><td>je meurs de faim</td></tr>
<tr><td><b>Parallélisme</b></td><td>même construction répétée</td><td>une voix jeune, une voix heureuse</td></tr></table>
<h3>Les figures d'opposition et d'atténuation</h3>
<table class="tbl"><tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
<tr><td><b>Antithèse</b></td><td>oppose 2 idées dans une phrase</td><td>fermeté / chair d'homme</td></tr>
<tr><td><b>Oxymore</b></td><td>2 mots contraires <b>collés</b></td><td>cette obscure clarté</td></tr>
<tr><td><b>Litote</b></td><td>dire moins pour suggérer plus</td><td>Va, je ne te hais point</td></tr>
<tr><td><b>Euphémisme</b></td><td>adoucir une réalité dure</td><td>il nous a quittés (= il est mort)</td></tr>
<tr><td><b>Périphrase</b></td><td>remplacer un mot par une expression</td><td>la Ville Lumière (Paris) ; « âme légère de poupée »</td></tr>
<tr><td><b>Ironie</b></td><td>dire le contraire de ce qu'on pense</td><td>Bravo, quelle réussite ! (après un échec)</td></tr></table>
${B('warn', '<b>Méthode</b> : on ne se contente jamais de nommer une figure. Toujours : <b>citation + figure + effet</b> (« la comparaison “chaude comme une étuve” souligne l\'atmosphère étouffante de Paris »).')}`,
    cards: [
      ['Comparaison', 'Rapprochement avec un outil (comme, tel, pareil à)'],
      ['Métaphore', 'Rapprochement sans outil de comparaison'],
      ['Personnification', 'Prêter des caractéristiques humaines à une chose ou un animal'],
      ['Anaphore', 'Répétition d\'un mot en début de phrase ou de vers'],
      ['Gradation', 'Suite de termes d\'intensité croissante'],
      ['Hyperbole', 'Exagération'],
      ['Antithèse vs oxymore', 'Antithèse : idées opposées dans la phrase. Oxymore : 2 mots contraires collés (« obscure clarté »)'],
      ['Litote', 'Dire moins pour suggérer plus (« Je ne te hais point »)'],
      ['Euphémisme', 'Atténuer une réalité pénible (« il s\'est éteint »)'],
      ['Périphrase', 'Remplacer un mot par une expression (« le roi des animaux »)'],
    ],
    qcm: [
      { q: '« Ses yeux brillaient comme des étoiles » :', o: ['comparaison', 'métaphore', 'anaphore', 'litote'], a: 0, e: 'Présence de l\'outil « comme ».' },
      { q: '« Cette femme est une rose » :', o: ['métaphore', 'comparaison', 'gradation', 'euphémisme'], a: 0, e: 'Rapprochement sans outil de comparaison.' },
      { q: '« Le vent hurlait dans la nuit » :', o: ['personnification', 'oxymore', 'litote', 'parallélisme'], a: 0, e: 'Hurler est une action humaine (ou animale) prêtée au vent.' },
      { q: '« Va, cours, vole, et nous venge ! » :', o: ['gradation', 'antithèse', 'litote', 'périphrase'], a: 0, e: 'Les verbes vont en s\'intensifiant (Corneille).' },
      { q: '« Cette obscure clarté » :', o: ['oxymore', 'antithèse', 'comparaison', 'hyperbole'], a: 0, e: 'Deux termes contraires directement accolés.' },
      { q: '« Va, je ne te hais point » (= je t\'aime) :', o: ['litote', 'hyperbole', 'métaphore', 'anaphore'], a: 0, e: 'On dit moins pour faire entendre plus.' },
      { q: '« Il nous a quittés » pour dire « il est mort » :', o: ['euphémisme', 'hyperbole', 'oxymore', 'gradation'], a: 0, e: 'On atténue une réalité pénible.' },
      { q: '« Je meurs de soif » :', o: ['hyperbole', 'litote', 'euphémisme', 'antithèse'], a: 0, e: 'Exagération.' },
      { q: '« Rome, l\'unique objet de mon ressentiment ! Rome… Rome… » : la répétition en tête est :', o: ['une anaphore', 'une litote', 'un oxymore', 'une périphrase'], a: 0, e: 'Répétition d\'un même mot en début de phrase.' },
      { q: '« La Ville Lumière » pour Paris :', o: ['périphrase', 'métaphore filée', 'oxymore', 'litote'], a: 0, e: 'Une expression remplace le nom.' },
      { q: '« Une voix jeune, une voix heureuse » :', o: ['parallélisme', 'oxymore', 'litote', 'euphémisme'], a: 0, e: 'Même construction répétée (nom + adjectif).' },
    ],
  },
];

// ================= HISTOIRE-GÉO =================
const HG_CH = [
  {
    id: 'hg-period', short: 'Périodisation', icon: 'Pé', color: '#B7791F',
    title: 'Histoire : la périodisation (pourquoi découper le temps ?)',
    html: `
<p><b>Problématique</b> : pourquoi le découpage du temps utilisé en France ne va-t-il pas de soi ?</p>
<h3>1. Les 4 grandes périodes (découpage français)</h3>
<table class="tbl"><tr><th>Période</th><th>Début</th><th>Fin</th></tr>
<tr><td><b>Antiquité</b></td><td>invention de l'écriture (≈ 3500 av. J.-C.)</td><td>chute de l'Empire romain d'Occident (<b>476</b>)</td></tr>
<tr><td><b>Moyen Âge</b></td><td>476</td><td>Christophe Colomb en Amérique (<b>12 octobre 1492</b>)</td></tr>
<tr><td><b>Époque moderne</b></td><td>1492</td><td>Révolution française (<b>14 juillet 1789</b>)</td></tr>
<tr><td><b>Époque contemporaine</b></td><td>1789</td><td>aujourd'hui</td></tr></table>
<h3>2. D'autres ruptures possibles</h3>
<ul><li>Antiquité / Moyen Âge : 337 (Constantin chrétien), <b>392</b> (Théodose fait du christianisme la religion officielle), <b>395</b> (partage de l'empire).</li>
<li>Moyen Âge / moderne : <b>1453</b> (prise de Constantinople) ou 1492.</li>
<li>Moderne / contemporaine : 1792 (République), 1815…</li></ul>
<h3>3. D'autres civilisations, d'autres découpages</h3>
<p>Chine : période ancienne (premiers caractères chinois), période <b>impériale</b> à partir de <b>221 av. J.-C.</b> (<b>Qin Shi Huang</b>, 1er empereur), période contemporaine avec la <b>République</b> proclamée en <b>1911</b> (<b>Sun Yat-sen</b>).</p>
<h3>4. Siècles, dynasties, époques</h3>
${B('def', '<b>Calendrier grégorien</b> (1582) : calendrier solaire utilisé en Occident. Un siècle commence l\'année 1 : le XVIIIe siècle = <b>1701-1800</b>.')}
<ul><li>Les historiens adaptent : le « <b>siècle des Lumières</b> » va de <b>1715</b> (mort de Louis XIV) à <b>1789</b>.</li>
<li><b>Dynasties</b> : Tudor (1485-1603), Stuart (à partir de 1603).</li>
<li><b>Époques</b> : entre-deux-guerres (1918-1939), Trente Glorieuses (1945-1975).</li></ul>
${B('warn', 'Les noms des périodes sont des <b>constructions des historiens</b>, faites après coup : la périodisation n\'est pas naturelle.')}`,
    cards: [
      ['Les 4 périodes de l\'histoire', 'Antiquité, Moyen Âge, époque moderne, époque contemporaine'],
      ['Début de l\'Antiquité', 'Invention de l\'écriture, vers 3500 av. J.-C.'],
      ['476', 'Chute de l\'Empire romain d\'Occident : fin de l\'Antiquité'],
      ['1492', 'Christophe Colomb en Amérique : début de l\'époque moderne'],
      ['1789', 'Révolution française : début de l\'époque contemporaine'],
      ['XVIIIe siècle', '1701-1800'],
      ['Siècle des Lumières', '1715 (mort de Louis XIV) – 1789'],
      ['221 av. J.-C. en Chine', 'Qin Shi Huang, premier empereur'],
      ['1911 en Chine', 'Proclamation de la République par Sun Yat-sen'],
    ],
    qcm: [
      { q: 'Le Moyen Âge commence en :', o: ['476', '1492', '1789', '3500 av. J.-C.'], a: 0, e: 'Chute de l\'Empire romain d\'Occident.' },
      { q: 'L\'époque moderne commence en :', o: ['1492', '476', '1789', '1453 uniquement'], a: 0, e: 'Arrivée de Christophe Colomb en Amérique (12 octobre 1492). On propose parfois 1453.' },
      { q: 'L\'Antiquité commence avec :', o: ['l\'invention de l\'écriture', 'la naissance de Rome', 'la fin de la préhistoire glaciaire', 'la mort d\'Auguste'], a: 0, e: 'Vers 3500 av. J.-C.' },
      { q: 'Le XVIIIe siècle correspond aux années :', o: ['1701-1800', '1800-1899', '1700-1799', '1801-1900'], a: 0, e: 'Un siècle commence l\'année 1.' },
      { q: 'Pour les historiens, le siècle des Lumières va de :', o: ['1715 à 1789', '1701 à 1800', '1789 à 1815', '1492 à 1789'], a: 0, e: 'De la mort de Louis XIV à la Révolution.' },
      { q: 'Qui proclame la République en Chine en 1911 ?', o: ['Sun Yat-sen', 'Qin Shi Huang', 'Tchang Kaï-chek', 'Mao Zedong'], a: 0, e: 'Sun Yat-sen, premier président.' },
      { q: 'Le calendrier grégorien est :', o: ['un calendrier solaire de 1582', 'un calendrier lunaire chinois', 'le calendrier de la Rome antique', 'un calendrier musulman'], a: 0, e: 'Instauré en 1582, toujours utilisé en Occident.' },
      { q: 'Pourquoi la périodisation « ne va pas de soi » ?', o: ['C\'est une construction des historiens, variable selon les pays', 'Les dates sont inconnues', 'Elle est fixée par la loi', 'Elle est la même partout'], a: 0, e: 'Elle varie selon les civilisations et les choix des historiens.' },
    ],
  },
  {
    id: 'hg-athenes', short: 'Athènes', icon: 'Α', color: '#2D98DA',
    title: 'Histoire : l\'empreinte athénienne (démocratie et impérialisme)',
    html: `
<p><b>Problématique</b> : pourquoi la démocratie athénienne et l'Empire romain sont-ils encore des modèles aujourd'hui ?</p>
${B('def', '<b>Cité</b> : une ville et son territoire, avec une autorité politique. <b>Démocratie</b> : <i>dêmos</i> (peuple) + <i>kratos</i> (pouvoir).')}
<h3>1. La naissance de la démocratie</h3>
<ul><li>Vers 700 av. J.-C. : Athènes est une <b>oligarchie</b> (pouvoir d'une minorité d'aristocrates).</li>
<li><b>508-507 av. J.-C.</b> : réformes de <b>Clisthène</b> → <b>isonomie</b> (égalité des citoyens devant la loi), création de la <b>Boulè</b>.</li></ul>
<table class="tbl"><tr><th>Institution</th><th>Rôle</th></tr>
<tr><td><b>Ecclésia</b></td><td>assemblée des citoyens : vote les lois, la guerre, le budget, l'ostracisme</td></tr>
<tr><td><b>Boulè</b></td><td>conseil de <b>500</b> citoyens tirés au sort : prépare les lois</td></tr>
<tr><td><b>Magistrats</b></td><td>exécutent : <b>stratèges</b> (élus, armée), archontes</td></tr>
<tr><td><b>Héliée</b></td><td>tribunal populaire (justice)</td></tr></table>
${B('warn', 'Seuls les <b>citoyens</b> votent : hommes, libres, nés de parents athéniens, majeurs. Femmes, esclaves et métèques (étrangers) sont exclus.')}
<h3>2. Face aux Perses, Athènes devient puissante</h3>
<ul><li><b>490</b> : victoire de <b>Marathon</b> ; <b>480</b> : victoire navale de <b>Salamine</b>.</li>
<li><b>478</b> : <b>ligue de Délos</b>, alliance militaire de cités contre les Perses ; les alliés versent un tribut (<b>phoros</b>) → Athènes domine : c'est l'<b>impérialisme</b>.</li></ul>
<h3>3. Le Ve siècle : Périclès</h3>
<p><b>Périclès</b>, élu <b>stratège 15 fois</b> de suite à partir de 461. Il crée le <b>misthos</b> (indemnité pour siéger) afin que les pauvres participent. Il utilise le <b>trésor de la ligue</b> (transféré de Délos à Athènes en 454) pour construire le <b>Parthénon</b> sur l'Acropole : action ambiguë, contestée par les alliés (source : Plutarque, <i>Vie de Périclès</i>).</p>
<h3>4. Les faiblesses</h3>
<ul><li><b>431-404</b> : guerre du <b>Péloponnèse</b> contre <b>Sparte</b> ; Athènes vaincue en 404 → oligarchie des Trente, démocratie rétablie en 403.</li>
<li><b>Philippe II de Macédoine</b> bat les Grecs à <b>Chéronée (338)</b>. En <b>322</b>, la démocratie athénienne est abolie.</li>
<li><b>146 av. J.-C.</b> : la Grèce devient une province romaine.</li></ul>`,
    cards: [
      ['Clisthène (508-507 av. J.-C.)', 'Réformes fondatrices de la démocratie : isonomie, Boulè'],
      ['Isonomie', 'Égalité des citoyens devant la loi'],
      ['Ecclésia', 'Assemblée des citoyens qui vote les lois'],
      ['Boulè', 'Conseil de 500 citoyens tirés au sort qui prépare les lois'],
      ['Héliée', 'Tribunal populaire'],
      ['Misthos', 'Indemnité versée aux citoyens pour participer à la vie politique'],
      ['Ligue de Délos (478)', 'Alliance contre les Perses dominée par Athènes ; tribut = phoros'],
      ['Marathon / Salamine', '490 / 480 av. J.-C. : victoires contre les Perses'],
      ['Guerre du Péloponnèse', '431-404 av. J.-C., Athènes contre Sparte'],
      ['Qui est exclu de la citoyenneté ?', 'Femmes, esclaves, métèques (étrangers)'],
    ],
    qcm: [
      { q: 'Les réformes de Clisthène datent de :', o: ['508-507 av. J.-C.', '27 av. J.-C.', '212 apr. J.-C.', '1095'], a: 0, e: 'Naissance de la démocratie athénienne.' },
      { q: 'La Boulè est composée de :', o: ['500 citoyens tirés au sort', 'tous les citoyens', '10 stratèges élus', 'juges professionnels'], a: 0, e: 'Elle prépare les lois votées par l\'Ecclésia.' },
      { q: 'Quelle institution vote les lois ?', o: ['L\'Ecclésia', 'L\'Héliée', 'La Boulè', 'Le Sénat'], a: 0, e: 'L\'assemblée des citoyens.' },
      { q: 'Qui pouvait voter à Athènes ?', o: ['Les hommes libres nés de parents athéniens', 'Tous les habitants', 'Les femmes et les hommes', 'Les métèques'], a: 0, e: 'Femmes, esclaves et métèques sont exclus.' },
      { q: 'La ligue de Délos est fondée en :', o: ['478 av. J.-C.', '490 av. J.-C.', '338 av. J.-C.', '146 av. J.-C.'], a: 0, e: 'Alliance contre les Perses, dominée par Athènes.' },
      { q: 'Le misthos sert à :', o: ['permettre aux citoyens pauvres de participer', 'payer les esclaves', 'financer la guerre contre Sparte', 'élire les stratèges'], a: 0, e: 'Indemnité créée sous Périclès.' },
      { q: 'Périclès finance le Parthénon avec :', o: ['le trésor de la ligue de Délos', 'des impôts sur les esclaves', 'l\'or perse', 'les dons de Sparte'], a: 0, e: 'Un usage contesté par les alliés : c\'est l\'impérialisme athénien.' },
      { q: 'La guerre du Péloponnèse oppose Athènes à :', o: ['Sparte', 'la Perse', 'Rome', 'la Macédoine'], a: 0, e: '431-404 av. J.-C. ; Athènes est vaincue.' },
      { q: 'La bataille de Chéronée (338) voit la victoire de :', o: ['Philippe II de Macédoine', 'Périclès', 'Clisthène', 'Auguste'], a: 0, e: 'Les cités grecques perdent leur indépendance ; démocratie abolie en 322.' },
      { q: 'La victoire navale de Salamine a lieu en :', o: ['480 av. J.-C.', '490 av. J.-C.', '404 av. J.-C.', '31 av. J.-C.'], a: 0, e: 'Marathon 490 (terre), Salamine 480 (mer).' },
    ],
  },
  {
    id: 'hg-rome', short: 'Rome', icon: 'R', color: '#C0392B',
    title: 'Histoire : l\'empreinte romaine (de la République à l\'Empire)',
    html: `
<h3>1. Auguste et le Principat</h3>
<ul><li><b>31 av. J.-C.</b> : Octave bat Marc-Antoine à <b>Actium</b>.</li>
<li><b>16 janvier 27 av. J.-C.</b> : le Sénat lui donne le titre d'<b>Auguste</b> → naissance de l'<b>Empire</b> (le <b>Principat</b>).</li>
<li>Il garde les institutions républicaines (Sénat, <b>SPQR</b> = <i>Senatus PopulusQue Romanus</i>) mais concentre les pouvoirs et prépare sa succession (Tibère).</li></ul>
${B('ex', '<b>Statue d\'Auguste de Prima Porta</b> : général victorieux (<i>imperator</i>), geste de l\'<b>adlocutio</b> (prise de parole), cuirasse rappelant la victoire sur les Parthes, Cupidon = descendance de Vénus via Jules César → propagande.')}
<h3>2. Un immense empire organisé</h3>
<ul><li>En Italie, tous les hommes libres sont citoyens romains. Le reste est divisé en <b>provinces</b> : <b>sénatoriales</b> (pacifiées, ex : Gaule narbonnaise) et <b>impériales</b> (avec armée, ex : Bretagne).</li>
<li>Le <b>limes</b> = frontière fortifiée (ex : <b>mur d'Hadrien</b>). Armée : légionnaires + auxiliaires.</li>
<li>3 sortes de cités : de <b>droit romain</b>, de <b>droit latin</b>, <b>pérégrines</b> (habitants sujets).</li>
<li><b>Édit de Caracalla (212)</b> : citoyenneté à <b>tous les hommes libres</b> de l'Empire.</li></ul>
<h3>3. La romanisation</h3>
<ul><li>Villes sur le modèle romain : plan en <b>damier</b>, forum, théâtre, amphithéâtre, aqueduc. Ex : <b>Nîmes</b> (colonie en 27 av. J.-C. : Maison carrée, arènes, pont du Gard).</li>
<li>« <b>Du pain et des jeux</b> » (<i>panem et circenses</i>) offerts par l'empereur.</li>
<li><b>Culte impérial</b> obligatoire ; les dieux locaux restent honorés (brassage religieux).</li></ul>
<h3>4. Un empire qui se christianise</h3>
<table class="tbl"><tr><th>Date</th><th>Événement</th></tr>
<tr><td>312</td><td>Constantin vainc au pont Milvius</td></tr>
<tr><td>313</td><td><b>Édit de Milan</b> : liberté de culte pour les chrétiens</td></tr>
<tr><td>325</td><td>Concile de <b>Nicée</b></td></tr>
<tr><td>330</td><td><b>Constantinople</b>, nouvelle capitale</td></tr>
<tr><td>392</td><td>Théodose : christianisme <b>religion officielle</b></td></tr>
<tr><td>395</td><td>Partage de l'Empire (Occident / Orient)</td></tr>
<tr><td>476</td><td>Fin de l'Empire romain d'Occident</td></tr></table>`,
    cards: [
      ['Actium (31 av. J.-C.)', 'Octave bat Marc-Antoine'],
      ['16 janvier 27 av. J.-C.', 'Octave reçoit le titre d\'Auguste : début de l\'Empire'],
      ['SPQR', 'Senatus PopulusQue Romanus : le Sénat et le peuple romain'],
      ['Limes', 'Frontière fortifiée de l\'Empire (ex : mur d\'Hadrien)'],
      ['Édit de Caracalla (212)', 'Citoyenneté romaine pour tous les hommes libres de l\'Empire'],
      ['Panem et circenses', 'Du pain et des jeux offerts au peuple'],
      ['Édit de Milan (313)', 'Constantin autorise le christianisme'],
      ['392', 'Théodose fait du christianisme la religion officielle'],
      ['Provinces sénatoriales / impériales', 'Pacifiées / avec armée, contrôlées par l\'empereur'],
    ],
    qcm: [
      { q: 'Octave devient Auguste en :', o: ['27 av. J.-C.', '31 av. J.-C.', '212', '476'], a: 0, e: 'Le 16 janvier 27 av. J.-C., titre accordé par le Sénat.' },
      { q: 'La bataille d\'Actium oppose Octave à :', o: ['Marc-Antoine', 'Jules César', 'Hannibal', 'Constantin'], a: 0, e: '31 av. J.-C.' },
      { q: 'L\'édit de Caracalla (212) :', o: ['donne la citoyenneté à tous les hommes libres', 'interdit le christianisme', 'crée le limes', 'partage l\'Empire'], a: 0, e: 'Il renforce la romanisation.' },
      { q: 'Le mur d\'Hadrien est un exemple de :', o: ['limes', 'forum', 'aqueduc', 'culte impérial'], a: 0, e: 'Frontière fortifiée en Bretagne.' },
      { q: 'Une province « impériale » est :', o: ['une province avec une armée, contrôlée par l\'empereur', 'une province pacifiée gérée par le Sénat', 'une cité grecque', 'l\'Italie'], a: 0, e: 'Les provinces pacifiées sont sénatoriales.' },
      { q: 'L\'édit de Milan date de :', o: ['313', '392', '325', '476'], a: 0, e: 'Constantin accorde la liberté de culte.' },
      { q: 'Le christianisme devient religion officielle en :', o: ['392 avec Théodose', '313 avec Constantin', '27 av. J.-C.', '476'], a: 0, e: 'Théodose, 392.' },
      { q: 'Dans la statue de Prima Porta, le geste du bras levé est :', o: ['l\'adlocutio (prise de parole)', 'un salut militaire moderne', 'un geste de prière', 'un signe de défaite'], a: 0, e: 'Auguste s\'adresse aux soldats ou au peuple.' },
      { q: 'Nîmes illustre :', o: ['la romanisation (Maison carrée, arènes)', 'la démocratie athénienne', 'la Reconquista', 'les croisades'], a: 0, e: 'Colonie romaine dès 27 av. J.-C.' },
      { q: 'Constantinople devient capitale en :', o: ['330', '1204', '1453', '476'], a: 0, e: 'Fondée par Constantin.' },
    ],
  },
  {
    id: 'hg-medit', short: 'Méditerranée médiévale', icon: 'Mé', color: '#8E44AD',
    title: 'Histoire : la Méditerranée médiévale, carrefour de trois civilisations',
    html: `
<p><b>Problématique</b> : pourquoi les 3 civilisations de la Méditerranée aux XIIe-XIIIe s. entretiennent-elles des relations aussi paradoxales ?</p>
<table class="tbl"><tr><th>Civilisation</th><th>Religion</th><th>Centre</th></tr>
<tr><td>Occident chrétien</td><td>catholique (pape)</td><td>Rome</td></tr>
<tr><td>Empire byzantin</td><td>chrétien orthodoxe</td><td>Constantinople</td></tr>
<tr><td>Monde musulman</td><td>islam</td><td>Bagdad, Le Caire, Cordoue…</td></tr></table>
<p>Elles <b>échangent</b> (commerce, savoirs) mais se <b>font la guerre</b> (motifs religieux et territoriaux).</p>
<h3>1. Les croisades</h3>
${B('def', '<b>Croisade</b> : expédition militaire et religieuse des chrétiens contre les ennemis de leur foi, pour libérer Jérusalem. Les croisés portent une croix ; ils reçoivent l\'<b>indulgence plénière</b> (pardon des péchés).')}
<table class="tbl"><tr><th>Date</th><th>Événement</th></tr>
<tr><td>27 nov. <b>1095</b></td><td>Appel de <b>Clermont</b> par le pape <b>Urbain II</b></td></tr>
<tr><td>15 juillet <b>1099</b></td><td>Prise de <b>Jérusalem</b> et massacre ; création des <b>États latins d'Orient</b></td></tr>
<tr><td>1144</td><td>Chute d'Édesse</td></tr>
<tr><td>1146</td><td><b>Bernard de Clairvaux</b> prêche la 2e croisade à <b>Vézelay</b></td></tr>
<tr><td><b>1187</b></td><td><b>Saladin</b> reprend Jérusalem (Hattin)</td></tr>
<tr><td><b>1204</b></td><td>4e croisade : <b>sac de Constantinople</b> par les croisés</td></tr>
<tr><td><b>1291</b></td><td>Chute d'Acre : fin des États latins</td></tr></table>
<p>Ordres religieux et militaires : <b>Templiers</b>, Hospitaliers.</p>
<h3>2. La Reconquista (péninsule Ibérique)</h3>
<p>Reconquête chrétienne soutenue par le pape : <b>1085</b> prise de Tolède, <b>1212</b> Las Navas de Tolosa, <b>1492</b> prise de <b>Grenade</b> (fin de la Reconquista).</p>
<h3>3. Des échanges</h3>
<ul><li>Savants musulmans : mathématiques, médecine, astronomie.</li>
<li>Centres de <b>traduction</b> (grec/arabe → latin) : <b>Tolède</b>, <b>Palerme</b>. Pierre le Vénérable fait traduire le Coran en latin.</li>
<li><b>Sicile normande</b> : chrétiens, musulmans et juifs cohabitent (mais quartiers séparés, mariages mixtes interdits). La <b>chapelle palatine</b> de Palerme mêle art latin, byzantin et musulman = <b>syncrétisme</b>.</li></ul>`,
    cards: [
      ['Appel de Clermont', '27 novembre 1095, pape Urbain II : lancement de la 1re croisade'],
      ['Prise de Jérusalem', '15 juillet 1099'],
      ['Saladin reprend Jérusalem', '1187'],
      ['1204', 'Sac de Constantinople par les croisés (4e croisade)'],
      ['1291', 'Fin des États latins d\'Orient (chute d\'Acre)'],
      ['Reconquista : 3 dates', '1085 Tolède, 1212 Las Navas de Tolosa, 1492 Grenade'],
      ['Indulgence plénière', 'Pardon de tous les péchés promis aux croisés'],
      ['Syncrétisme', 'Mélange d\'éléments de cultures différentes (chapelle palatine)'],
      ['Centres de traduction', 'Tolède et Palerme'],
    ],
    qcm: [
      { q: 'Qui lance la 1re croisade à Clermont en 1095 ?', o: ['Le pape Urbain II', 'Bernard de Clairvaux', 'Saladin', 'Constantin'], a: 0, e: '27 novembre 1095.' },
      { q: 'Jérusalem est prise par les croisés en :', o: ['1099', '1095', '1187', '1291'], a: 0, e: '15 juillet 1099.' },
      { q: 'En 1187, Jérusalem est reprise par :', o: ['Saladin', 'Urbain II', 'les Byzantins', 'les Normands'], a: 0, e: 'Après la bataille de Hattin.' },
      { q: 'En 1204, les croisés pillent :', o: ['Constantinople', 'Jérusalem', 'Grenade', 'Rome'], a: 0, e: 'La 4e croisade se retourne contre l\'Empire byzantin chrétien.' },
      { q: 'La Reconquista s\'achève en 1492 avec la prise de :', o: ['Grenade', 'Tolède', 'Cordoue', 'Acre'], a: 0, e: 'Dernier royaume musulman d\'Espagne.' },
      { q: 'Qui prêche la 2e croisade à Vézelay en 1146 ?', o: ['Bernard de Clairvaux', 'Urbain II', 'Pierre le Vénérable', 'Théodose'], a: 0, e: 'À la demande du pape Eugène III.' },
      { q: 'La chapelle palatine de Palerme est un exemple de :', o: ['syncrétisme', 'croisade', 'Reconquista', 'schisme'], a: 0, e: 'Elle mêle arts latin, byzantin et musulman.' },
      { q: 'L\'Empire byzantin est de religion :', o: ['chrétienne orthodoxe', 'catholique', 'musulmane', 'juive'], a: 0, e: 'Capitale : Constantinople.' },
      { q: 'Les États latins d\'Orient disparaissent en :', o: ['1291', '1099', '1453', '1204'], a: 0, e: 'Chute d\'Acre.' },
      { q: 'Tolède et Palerme sont célèbres pour :', o: ['leurs centres de traduction', 'leurs batailles navales', 'être des capitales byzantines', 'les Jeux olympiques'], a: 0, e: 'Textes grecs et arabes traduits en latin.' },
    ],
  },
  {
    id: 'hg-risques', short: 'Risques', icon: 'Ri', color: '#E67E22',
    title: 'Géographie : les sociétés face aux risques',
    html: `
<p><b>Problématique</b> : les sociétés peuvent-elles s'adapter à des risques toujours plus nombreux et violents ?</p>
<h3>1. Le vocabulaire</h3>
${B('def', '<b>Aléa</b> : phénomène dangereux qui peut se produire.<br><b>Enjeux</b> : vies et aménagements menacés.<br><b>Risque</b> = aléa × vulnérabilité (aléa + enjeux).<br><b>Catastrophe</b> : risque qui se réalise.<br><b>Vulnérabilité</b> : fragilité d\'une société face à un aléa.')}
<h3>2. De nombreux risques</h3>
<ul><li><b>Naturels</b> : séismes et volcans (plaques tectoniques, <b>ceinture de feu du Pacifique</b>, points chauds ; ex : séisme au Maroc 2023) ; <b>climatiques</b> : tempêtes, tornades (Grandes Plaines des États-Unis), <b>cyclones</b> (eaux &gt; 26 °C), inondations.</li>
<li><b>Sanitaires</b> : épidémies (localisées) et <b>pandémies</b> (mondiales : VIH, Covid-19), favorisées par la mondialisation.</li>
<li><b>Technologiques / industriels</b> : explosion du port de <b>Beyrouth (2020)</b>, marée noire de <b>Deepwater Horizon (2010)</b> dans le golfe du Mexique.</li></ul>
<h3>3. Une vulnérabilité inégale</h3>
<table class="tbl"><tr><th></th><th>Pays pauvres (IDH faible)</th><th>Pays riches (IDH élevé)</th></tr>
<tr><td>Bilan humain</td><td><b>élevé</b> (manque de prévention, de secours)</td><td>plus faible</td></tr>
<tr><td>Bilan matériel</td><td>plus faible</td><td><b>très coûteux</b></td></tr></table>
<p><b>IDH</b> = PIB/hab + espérance de vie + scolarisation. La <b>métropolisation</b> et la <b>littoralisation</b> augmentent les enjeux.</p>
<h3>4. Gérer les risques</h3>
<ul><li><b>Prévision</b> : détecter le risque (surveillance).</li>
<li><b>Prévention</b> : informer, limiter la construction en zone à risque, normes.</li>
<li><b>Gestion de crise</b> : coordonner les secours, limiter les dégâts.</li>
<li><b>Résilience</b> : capacité d'une société à se relever après une catastrophe.</li></ul>`,
    cards: [
      ['Aléa', 'Phénomène dangereux qui peut se produire'],
      ['Enjeux', 'Personnes et biens menacés'],
      ['Risque', 'Aléa × vulnérabilité (aléa + enjeux)'],
      ['Catastrophe', 'Risque qui se réalise'],
      ['Résilience', 'Capacité d\'une société à se relever après une catastrophe'],
      ['Prévision vs prévention', 'Prévision : détecter. Prévention : informer et réduire l\'exposition'],
      ['Ceinture de feu', 'Zone de volcans et séismes autour du Pacifique'],
      ['Température pour un cyclone', 'Eaux de plus de 26 °C'],
      ['IDH', 'Indice de développement humain : revenu, santé (espérance de vie), éducation'],
    ],
    qcm: [
      { q: 'Le risque, c\'est :', o: ['la rencontre d\'un aléa et d\'enjeux vulnérables', 'uniquement l\'aléa', 'une catastrophe passée', 'un phénomène sans danger'], a: 0, e: 'Risque = aléa × vulnérabilité.' },
      { q: 'Un aléa est :', o: ['un phénomène dangereux qui peut se produire', 'une personne menacée', 'une aide humanitaire', 'une loi'], a: 0, e: 'Ex : un séisme possible.' },
      { q: 'Les cyclones se forment au-dessus d\'eaux de plus de :', o: ['26 °C', '10 °C', '0 °C', '40 °C'], a: 0, e: 'Eaux tropicales chaudes.' },
      { q: 'L\'explosion du port de Beyrouth (2020) est un risque :', o: ['industriel / technologique', 'naturel', 'sanitaire', 'climatique'], a: 0, e: 'Lié à l\'activité humaine.' },
      { q: 'Dans un pays à IDH faible, une catastrophe provoque surtout :', o: ['un bilan humain élevé', 'un coût matériel énorme mais peu de victimes', 'aucun dégât', 'une hausse de l\'IDH'], a: 0, e: 'Faute de prévention et de secours.' },
      { q: 'La résilience est :', o: ['la capacité à se relever après une catastrophe', 'la prévision des séismes', 'un type de volcan', 'la mondialisation'], a: 0, e: 'Dernière étape de la gestion des risques.' },
      { q: 'Informer la population et interdire de construire en zone inondable relève de :', o: ['la prévention', 'la prévision', 'la gestion de crise', 'la résilience'], a: 0, e: 'Prévenir = réduire l\'exposition avant la catastrophe.' },
      { q: 'Une pandémie est :', o: ['une épidémie à l\'échelle mondiale', 'une épidémie très localisée', 'un risque industriel', 'un séisme'], a: 0, e: 'Ex : Covid-19, VIH.' },
      { q: 'La ceinture de feu se situe autour de :', o: ['l\'océan Pacifique', 'l\'océan Atlantique', 'la Méditerranée', 'l\'Antarctique'], a: 0, e: 'Nombreux volcans et séismes.' },
    ],
  },
  {
    id: 'hg-methodes', short: 'Méthodes HG', icon: 'Mt', color: '#27AE60',
    title: 'Méthodes : étude de document, croquis, question problématisée',
    html: `
<h3>1. L'étude critique de document(s)</h3>
<ul><li><b>Présenter</b> : nature, auteur, date, source, idée générale, contexte.</li>
<li><b>Introduction</b> : thème, contexte, présentation des documents, <b>problématique</b>, plan.</li>
<li><b>Développement</b> : une idée + une <b>citation</b> du document + tes <b>connaissances</b>.</li>
<li><b>Critique</b> : un document n'est jamais objectif (point de vue de l'auteur, propagande…).</li>
<li><b>Conclusion</b> : bilan, limites du document.</li></ul>
${B('warn', 'Erreurs à éviter : faire une dissertation sans le document, <b>paraphraser</b> (recopier en d\'autres mots), traiter les documents séparément.')}
<h3>2. Le croquis</h3>
${B('def', '<b>TOLE</b> : <b>T</b>itre, <b>O</b>rientation, <b>L</b>égende, <b>É</b>chelle.')}
<ul><li>Légende organisée en <b>parties</b> (comme un plan).</li>
<li>Figurés <b>de surface</b> (aplats de couleur), <b>ponctuels</b> (points), <b>linéaires</b> (flèches, traits).</li>
<li>Ordre : d'abord les surfaces (crayons de couleur), puis ponctuels et linéaires (feutre), puis la nomenclature et le titre.</li>
<li>Nomenclature : <b>ÉTATS</b> en majuscules noires, villes en minuscules noires, <b>OCÉANS</b> en majuscules bleues, mers en minuscules bleues.</li></ul>
<h3>3. La réponse à une question problématisée</h3>
<ul><li>Analyser le sujet : quoi ? quand ? qui ? où ?</li>
<li>Plan en 2-3 parties : <b>chronologique</b>, <b>thématique</b> ou chrono-thématique.</li>
<li>Intro : accroche, définition des termes, limites, problématique, annonce du plan.</li>
<li>Un <b>exemple précis</b> par argument ; conclusion = bilan qui répond à la problématique.</li></ul>`,
    cards: [
      ['TOLE', 'Titre, Orientation, Légende, Échelle'],
      ['3 types de figurés', 'De surface, ponctuels, linéaires'],
      ['Comment écrire un nom d\'État sur un croquis ?', 'En majuscules noires'],
      ['Comment écrire un nom d\'océan ?', 'En majuscules bleues'],
      ['Paraphrase', 'Erreur : répéter le document avec d\'autres mots sans l\'expliquer'],
      ['Présenter un document', 'Nature, auteur, date, source, contexte, idée générale'],
      ['Types de plans', 'Chronologique, thématique, chrono-thématique'],
    ],
    qcm: [
      { q: 'TOLE signifie :', o: ['Titre, Orientation, Légende, Échelle', 'Texte, Ordre, Lieu, Époque', 'Thème, Objet, Liste, Exemple', 'Titre, Origine, Lecture, Explication'], a: 0, e: 'Les 4 éléments obligatoires d\'une carte.' },
      { q: 'Sur un croquis, on commence par :', o: ['les figurés de surface', 'le titre', 'la nomenclature', 'les flèches'], a: 0, e: 'Surfaces au crayon de couleur d\'abord, puis ponctuels/linéaires, puis noms et titre.' },
      { q: 'Le nom d\'un océan s\'écrit :', o: ['en majuscules bleues', 'en minuscules noires', 'en majuscules noires', 'en rouge'], a: 0, e: 'Mers en minuscules bleues.' },
      { q: 'Paraphraser un document, c\'est :', o: ['le répéter sans l\'expliquer', 'le critiquer', 'le présenter', 'le comparer'], a: 0, e: 'Il faut expliquer avec tes connaissances.' },
      { q: 'Pourquoi critiquer un document ?', o: ['Parce qu\'il n\'est jamais totalement objectif', 'Parce qu\'il est toujours faux', 'Pour le recopier', 'Ce n\'est pas demandé'], a: 0, e: 'L\'auteur a un point de vue, un but.' },
      { q: 'Une flèche sur un croquis est un figuré :', o: ['linéaire', 'de surface', 'ponctuel', 'textuel'], a: 0, e: 'Flux, frontières, axes…' },
    ],
  },
];

// ================= PHYSIQUE-CHIMIE =================
const PC_CH = [
  {
    id: 'pc-mesure', short: 'Mesure & incertitude', icon: '±', color: '#0097E6',
    title: 'Chapitre 0 : chiffres significatifs et incertitudes',
    html: `
<h3>1. Les chiffres significatifs</h3>
${B('def', 'Les <b>chiffres significatifs</b> (c.s.) sont tous les chiffres d\'un nombre <b>sauf les zéros à gauche</b>.<br>0,0250 → 3 c.s. (2, 5, 0) ; 7,7 × 10³ → 2 c.s. ; 1500 → 4 c.s.')}
<p>Un résultat de calcul a <b>autant de c.s. que la donnée qui en a le moins</b>. Utiliser l'écriture scientifique a × 10<sup>n</sup> (1 ≤ a &lt; 10).</p>
<h3>2. Incertitude</h3>
<ul><li>Une mesure n'est jamais exacte : on écrit <b>X = (x ± u(X)) unité</b>.</li>
<li>u(X) s'écrit avec <b>2 chiffres significatifs au plus</b> (souvent 1) et x a le même nombre de décimales.</li>
<li>Pour N mesures : valeur = moyenne, et u = σ / √N (σ = écart-type).</li></ul>
${B('ex', 'ρ = (7,7 ± 0,3) × 10³ kg/m³. Fer : 7,87 × 10³ → compatible (écart 0,17 ≤ 0,3). Zinc : 7,14 × 10³ → écart 0,56 &gt; 0,3, non compatible. Le métal est du <b>fer</b>.')}
${B('prop', 'Une mesure est <b>compatible</b> avec une valeur de référence si |x − x<sub>réf</sub>| ≤ u(X).')}`,
    cards: [
      ['Combien de c.s. dans 0,0250 ?', '3'],
      ['Combien de c.s. dans 3,0 × 10⁵ ?', '2'],
      ['Règle des c.s. pour un résultat', 'Autant de c.s. que la donnée qui en a le moins'],
      ['Écriture d\'une mesure', 'X = (x ± u(X)) unité'],
      ['Incertitude sur N mesures', 'u = σ / √N'],
      ['Mesure compatible', '|x − x réf| ≤ u(X)'],
    ],
    qcm: [
      { q: 'Combien de chiffres significatifs dans 0,0042 ?', o: ['2', '4', '5', '1'], a: 0, e: 'Les zéros à gauche ne comptent pas : 4 et 2.' },
      { q: 'Combien de chiffres significatifs dans 12,00 ?', o: ['4', '2', '3', '1'], a: 0, e: 'Les zéros à droite comptent.' },
      { q: 'On mesure ρ = (7,7 ± 0,3) × 10³ kg/m³. Quel métal est compatible ?', o: ['Fer (7,87 × 10³)', 'Zinc (7,14 × 10³)', 'Aucun', 'Les deux'], a: 0, e: '|7,87 − 7,7| = 0,17 ≤ 0,3 ; |7,14 − 7,7| = 0,56 > 0,3.' },
      { q: 'L\'incertitude-type pour N mesures vaut :', o: ['σ / √N', 'σ × N', 'σ / N²', '√σ'], a: 0, e: 'Plus on fait de mesures, plus l\'incertitude baisse.' },
      { q: '3,0 × 2,456 donne, avec le bon nombre de c.s. :', o: ['7,4', '7,368', '7', '7,37'], a: 0, e: '3,0 a 2 c.s. → résultat avec 2 c.s. : 7,4.' },
    ],
  },
  {
    id: 'pc-especes', short: 'Espèces chimiques', icon: 'Es', color: '#44BD32',
    title: 'Chapitre 1 : identification des espèces chimiques',
    html: `
<h3>1. Corps purs et mélanges</h3>
<ul><li><b>Entité chimique</b> : atome, molécule ou ion. <b>Espèce chimique</b> : ensemble d'entités identiques.</li>
<li><b>Corps pur</b> : une seule espèce. <b>Mélange</b> : plusieurs espèces, <b>homogène</b> (on ne distingue qu'une phase) ou <b>hétérogène</b>. Deux liquides <b>miscibles</b> forment un mélange homogène.</li>
<li>Pourcentage massique : p = m<sub>espèce</sub> / m<sub>totale</sub> × 100 (ex : laiton 65,0 % de cuivre).</li>
<li><b>Air</b> : 78 % de diazote N₂, 21 % de dioxygène O₂, 1 % d'autres gaz ; ρ<sub>air</sub> ≈ 1,2 g/L.</li></ul>
<h3>2. Caractéristiques physiques</h3>
<ul><li>Un corps pur change d'état à <b>température constante</b> (palier) : eau, fusion 0 °C, ébullition 100 °C.</li>
<li><b>Masse volumique</b> ρ = m / V. Eau : 1,00 g/mL = 1000 kg/m³ ; éthanol : 0,79 g/mL (ébullition 78 °C).</li>
<li><b>Densité</b> d = ρ / ρ<sub>eau</sub> (<b>sans unité</b>) ; si d &lt; 1 le liquide flotte sur l'eau.</li>
<li>Conversions : 1 m³ = 1000 L ; 1 L = 1000 mL ; 1 cm³ = 1 mL.</li></ul>
<h3>3. Tests chimiques</h3>
<table class="tbl"><tr><th>Espèce</th><th>Test</th><th>Résultat</th></tr>
<tr><td>Eau</td><td>sulfate de cuivre anhydre</td><td>blanc → <b>bleu</b></td></tr>
<tr><td>CO₂</td><td>eau de chaux</td><td><b>se trouble</b></td></tr>
<tr><td>O₂</td><td>bûchette incandescente</td><td><b>se rallume</b></td></tr>
<tr><td>H₂</td><td>flamme</td><td>petite <b>détonation</b> (« aboiement »)</td></tr></table>
<h3>4. La chromatographie sur couche mince (CCM)</h3>
<ul><li>Phase fixe (plaque de silice), <b>éluant</b> = phase mobile qui monte par <b>capillarité</b>.</li>
<li>Ligne de dépôt au <b>crayon</b>, à 1 cm du bas, au-dessus de l'éluant.</li>
<li>Rapport frontal : <b>R<sub>f</sub> = d<sub>espèce</sub> / d<sub>éluant</sub></b> (entre 0 et 1). Même hauteur = même espèce.</li></ul>`,
    cards: [
      ['Test de l\'eau', 'Sulfate de cuivre anhydre : blanc → bleu'],
      ['Test du CO₂', 'L\'eau de chaux se trouble'],
      ['Test du dioxygène', 'Une bûchette incandescente se rallume'],
      ['Test du dihydrogène', 'Petite détonation à la flamme'],
      ['Masse volumique', 'ρ = m / V'],
      ['Densité', 'd = ρ / ρ eau, sans unité'],
      ['Composition de l\'air', '78 % N₂, 21 % O₂, 1 % autres'],
      ['Rapport frontal', 'Rf = distance espèce / distance éluant'],
      ['Corps pur et changement d\'état', 'Température constante (palier)'],
    ],
    qcm: [
      { q: 'Pour mettre en évidence le CO₂, on utilise :', o: ['l\'eau de chaux', 'le sulfate de cuivre anhydre', 'une bûchette incandescente', 'une flamme'], a: 0, e: 'L\'eau de chaux se trouble.' },
      { q: 'Le sulfate de cuivre anhydre devient bleu en présence :', o: ['d\'eau', 'de dioxygène', 'de CO₂', 'de dihydrogène'], a: 0, e: 'Test de l\'eau.' },
      { q: 'Une bûchette incandescente se rallume : c\'est du :', o: ['dioxygène', 'dihydrogène', 'diazote', 'dioxyde de carbone'], a: 0, e: 'O₂ entretient la combustion.' },
      { q: 'Quelle est la proportion de diazote dans l\'air ?', o: ['78 %', '21 %', '1 %', '50 %'], a: 0, e: '78 % N₂, 21 % O₂.' },
      { q: '50 mL d\'éthanol pèsent 39,5 g. Sa masse volumique est :', o: ['0,79 g/mL', '1,27 g/mL', '0,079 g/mL', '89,5 g/mL'], a: 0, e: 'ρ = m/V = 39,5/50 = 0,79 g/mL.' },
      { q: 'La densité de l\'éthanol (ρ = 0,79 g/mL) vaut :', o: ['0,79', '0,79 g/mL', '790 kg/m³', '1,27'], a: 0, e: 'd = ρ/ρeau = 0,79/1,00 = 0,79, sans unité.' },
      { q: 'En CCM, une tache monte à 3,0 cm et l\'éluant à 6,0 cm. Rf =', o: ['0,50', '2,0', '3,0', '9,0'], a: 0, e: 'Rf = 3,0/6,0 = 0,50.' },
      { q: 'La ligne de dépôt d\'une CCM se trace :', o: ['au crayon, au-dessus du niveau de l\'éluant', 'au stylo, sous l\'éluant', 'au feutre, en haut', 'on n\'en trace pas'], a: 0, e: 'L\'encre migrerait ; et les dépôts ne doivent pas tremper dans l\'éluant.' },
      { q: 'Un corps pur se reconnaît car pendant un changement d\'état :', o: ['sa température reste constante', 'sa température augmente toujours', 'sa masse change', 'il change de couleur'], a: 0, e: 'C\'est le palier de température.' },
      { q: '1 cm³ =', o: ['1 mL', '1 L', '1 dm³', '10 mL'], a: 0, e: '1 dm³ = 1 L et 1 cm³ = 1 mL.' },
    ],
  },
  {
    id: 'pc-son', short: 'Le son', icon: 'Son', color: '#9C88FF',
    title: 'Chapitre 2 : émission et perception d\'un son',
    html: `
<h3>1. Émission et propagation</h3>
<ul><li>Un son est produit par la <b>vibration</b> d'un objet (une <b>caisse de résonance</b> l'amplifie).</li>
<li>Chaîne : <b>émetteur → milieu de propagation → récepteur</b>. Le son a besoin d'un <b>milieu matériel</b> : il ne se propage <b>pas dans le vide</b> (expérience de la cloche à vide).</li>
<li>Vitesse : air ≈ <b>340 m/s</b>, eau ≈ 1500 m/s, acier ≈ 5000 m/s (lumière : 3 × 10⁸ m/s).</li></ul>
${B('prop', '<b>v = d / Δt</b>. <b>Écho</b> : le son fait l\'aller-retour, donc D = v × Δt / 2 (ex : Δt = 1,2 s → D = 340 × 1,2 / 2 = 204 m).<br>Orage : 3 s entre l\'éclair et le tonnerre ≈ 1 km.')}
<h3>2. Signal périodique</h3>
<ul><li><b>Période T</b> (s) : durée d'un motif. Mesurer plusieurs motifs : T = Δt / N.</li>
<li><b>Fréquence f = 1 / T</b> (Hz). Ex : T = 2,0 ms → f = 1 / 0,0020 = 500 Hz.</li>
<li><b>Hauteur</b> = fréquence : son <b>aigu</b> = f grande, son <b>grave</b> = f petite. La₃ = 440 Hz.</li>
<li>Infrasons &lt; 20 Hz (éléphants) ; <b>audibles 20 Hz – 20 kHz</b> ; ultrasons &gt; 20 kHz (chauves-souris).</li>
<li><b>Timbre</b> = forme du signal. Son <b>pur</b> = sinusoïdal (diapason) ; son <b>composé</b> = instrument.</li></ul>
<h3>3. Intensité et niveau sonore</h3>
<ul><li>L'<b>amplitude</b> est liée à l'<b>intensité</b> I (W/m²). Le <b>niveau d'intensité sonore</b> L s'exprime en <b>décibels (dB)</b>.</li>
<li>0 dB : seuil d'audibilité ; 60 dB : conversation ; 85 dB : dangereux au-delà de 8 h ; 100 dB : 15 min ; <b>120 dB : seuil de douleur</b>.</li>
<li><b>+10 dB = intensité × 10</b> ; +3 dB divise par 2 la durée d'exposition acceptable ; bouchons ≈ −20 dB.</li></ul>`,
    cards: [
      ['Vitesse du son dans l\'air', '≈ 340 m/s'],
      ['Le son dans le vide ?', 'Il ne se propage pas'],
      ['Relation fréquence/période', 'f = 1 / T'],
      ['Domaine audible', '20 Hz à 20 000 Hz'],
      ['Hauteur d\'un son', 'Liée à la fréquence (aigu = f élevée)'],
      ['Timbre', 'Forme du signal : distingue deux instruments'],
      ['Seuil de douleur', '120 dB'],
      ['+10 dB', 'Intensité sonore multipliée par 10'],
      ['Distance d\'un obstacle par écho', 'D = v × Δt / 2'],
    ],
    qcm: [
      { q: 'Le son ne se propage pas :', o: ['dans le vide', 'dans l\'eau', 'dans l\'acier', 'dans l\'air'], a: 0, e: 'Il lui faut un milieu matériel.' },
      { q: 'Un signal de période T = 2,0 ms a une fréquence de :', o: ['500 Hz', '2 Hz', '0,5 Hz', '2000 Hz'], a: 0, e: 'f = 1/T = 1/0,0020 = 500 Hz.' },
      { q: 'Un son de 30 kHz est :', o: ['un ultrason', 'un infrason', 'audible', 'un son grave'], a: 0, e: 'Au-delà de 20 kHz.' },
      { q: 'L\'écho revient après 1,2 s (v = 340 m/s). La falaise est à :', o: ['204 m', '408 m', '283 m', '170 m'], a: 0, e: 'Aller-retour : D = 340 × 1,2 / 2 = 204 m.' },
      { q: 'Plus un son est aigu :', o: ['plus sa fréquence est grande', 'plus sa période est grande', 'plus il est fort', 'plus il est lent'], a: 0, e: 'Hauteur = fréquence.' },
      { q: 'Ce qui distingue un piano d\'une guitare jouant la même note :', o: ['le timbre', 'la fréquence', 'la vitesse du son', 'la période'], a: 0, e: 'Même hauteur, formes de signal différentes.' },
      { q: 'Si le niveau sonore passe de 60 à 70 dB, l\'intensité :', o: ['est multipliée par 10', 'augmente de 10 %', 'double', 'ne change pas'], a: 0, e: '+10 dB = intensité × 10.' },
      { q: 'Le seuil de douleur est d\'environ :', o: ['120 dB', '60 dB', '0 dB', '85 dB'], a: 0, e: '0 dB = seuil d\'audibilité, 120 dB = douleur.' },
      { q: 'Sur un oscillogramme, 4 motifs durent 8,0 ms. T =', o: ['2,0 ms', '32 ms', '4,0 ms', '0,5 ms'], a: 0, e: 'T = Δt / N = 8,0 / 4 = 2,0 ms.' },
      { q: 'Un son pur a un signal :', o: ['sinusoïdal', 'carré', 'quelconque', 'nul'], a: 0, e: 'Ex : le diapason.' },
    ],
  },
  {
    id: 'pc-noyau', short: 'Noyau de l\'atome', icon: 'At', color: '#E1B12C',
    title: 'Chapitre 3 : le noyau de l\'atome',
    html: `
<h3>1. Histoire</h3>
<p>Thomson découvre l'<b>électron</b> (1897) ; <b>Rutherford</b> découvre le <b>noyau</b> (1911, feuille d'or) puis le proton (1919) ; Chadwick le <b>neutron</b> (1932).</p>
<h3>2. Composition</h3>
<table class="tbl"><tr><th>Particule</th><th>Charge</th><th>Masse</th></tr>
<tr><td>Proton</td><td>+e</td><td>1,673 × 10⁻²⁷ kg</td></tr>
<tr><td>Neutron</td><td>0</td><td>1,675 × 10⁻²⁷ kg</td></tr>
<tr><td>Électron</td><td>−e</td><td>9,109 × 10⁻³¹ kg</td></tr></table>
<p>Charge élémentaire : <b>e = 1,602 × 10⁻¹⁹ C</b>. Un nucléon est environ <b>2000 fois</b> (1836) plus lourd qu'un électron.</p>
${B('def', 'Notation <b><sup>A</sup><sub>Z</sub>X</b> : <b>Z</b> = numéro atomique = nombre de <b>protons</b> ; <b>A</b> = nombre de masse = nombre de <b>nucléons</b> ; <b>N = A − Z</b> neutrons. Un atome est <b>neutre</b> : autant d\'électrons que de protons.')}
<ul><li>Charge du noyau : Q = Z × e.</li>
<li>Masse de l'atome ≈ masse du noyau ≈ <b>A × 1,67 × 10⁻²⁷ kg</b> (ex : or, A = 197 → 3,29 × 10⁻²⁵ kg).</li>
<li><b>Isotopes</b> : même Z, A différent (ex : carbone 12 et 14).</li>
<li>Taille : atome ≈ 10⁻¹⁰ m, noyau ≈ 10⁻¹⁵ m → rapport 10⁵ : l'atome est essentiellement <b>vide</b> (structure <b>lacunaire</b>).</li>
<li><b>Ion</b> monoatomique : atome qui a gagné ou perdu des électrons. Ca²⁺ : 20 protons, 18 électrons.</li></ul>
<p>Z à connaître : H 1, He 2, C 6, N 7, O 8, Na 11, Mg 12, Al 13, Cl 17, Ca 20, Fe 26, Cu 29, Au 79.</p>`,
    cards: [
      ['Z', 'Numéro atomique = nombre de protons'],
      ['A', 'Nombre de masse = nombre de nucléons'],
      ['Nombre de neutrons', 'N = A − Z'],
      ['Charge élémentaire e', '1,602 × 10⁻¹⁹ C'],
      ['Isotopes', 'Même Z, A différent'],
      ['Taille atome / noyau', '10⁻¹⁰ m / 10⁻¹⁵ m (rapport 100 000)'],
      ['Masse d\'un nucléon', '≈ 1,67 × 10⁻²⁷ kg'],
      ['Ion Ca²⁺', '20 protons, 18 électrons'],
      ['Qui a découvert le noyau ?', 'Rutherford (1911)'],
    ],
    qcm: [
      { q: 'Pour ²³₁₁Na, le nombre de neutrons est :', o: ['12', '11', '23', '34'], a: 0, e: 'N = A − Z = 23 − 11 = 12.' },
      { q: 'Z représente le nombre de :', o: ['protons', 'neutrons', 'nucléons', 'molécules'], a: 0, e: 'Numéro atomique.' },
      { q: 'Deux isotopes ont :', o: ['le même Z mais un A différent', 'le même A mais un Z différent', 'des électrons différents uniquement', 'la même masse'], a: 0, e: 'Ex : ¹²C et ¹⁴C.' },
      { q: 'L\'ion Ca²⁺ (Z = 20) possède :', o: ['18 électrons', '20 électrons', '22 électrons', '2 électrons'], a: 0, e: 'Il a perdu 2 électrons.' },
      { q: 'L\'atome a une structure lacunaire car :', o: ['le noyau est 100 000 fois plus petit que l\'atome', 'il n\'a pas de noyau', 'les électrons sont dans le noyau', 'il est très lourd'], a: 0, e: '10⁻¹⁰ m / 10⁻¹⁵ m = 10⁵.' },
      { q: 'La charge du noyau de carbone (Z = 6) vaut :', o: ['6 × 1,602 × 10⁻¹⁹ C', '0 C', '−6e', '12e'], a: 0, e: 'Q = Z × e ≈ 9,6 × 10⁻¹⁹ C.' },
      { q: 'La masse d\'un atome est concentrée :', o: ['dans le noyau', 'dans les électrons', 'dans le vide', 'de façon égale partout'], a: 0, e: 'Un nucléon pèse ~2000 fois plus qu\'un électron.' },
      { q: 'Qui a découvert le noyau atomique ?', o: ['Rutherford', 'Thomson', 'Chadwick', 'Newton'], a: 0, e: 'Expérience de la feuille d\'or, 1911.' },
      { q: 'Un atome est électriquement neutre car il a :', o: ['autant d\'électrons que de protons', 'autant de neutrons que de protons', 'aucun électron', 'autant de nucléons que d\'électrons'], a: 0, e: 'Les charges +e et −e se compensent.' },
    ],
  },
  {
    id: 'pc-solutions', short: 'Solutions aqueuses', icon: 'Sol', color: '#00A8FF',
    title: 'Chapitre 4 : les solutions aqueuses',
    html: `
<h3>1. Vocabulaire</h3>
${B('def', '<b>Solution</b> = <b>soluté</b> (espèce dissoute) + <b>solvant</b> (qui dissout). Si le solvant est l\'eau : solution <b>aqueuse</b> (notée aq). Solution ionique (conduit le courant) ou moléculaire (ne conduit pas).')}
<h3>2. Concentration en masse</h3>
${B('prop', '<b>C<sub>m</sub> = m / V</b> en g/L (m en g, V en L).')}
<ul><li>Sérum physiologique : 9,0 g/L (4,5 g de sel dans 500 mL).</li>
<li>Ex : 100 mL à 1,0 g/L contient m = C<sub>m</sub> × V = 1,0 × 0,100 = 0,10 g.</li>
<li><b>Solubilité</b> : masse maximale qu'on peut dissoudre par litre ; au-delà la solution est <b>saturée</b>.</li>
<li><b>Échelle de teinte</b> : on compare la couleur pour estimer une concentration.</li></ul>
<h3>3. La dilution</h3>
${B('prop', 'Lors d\'une dilution, la <b>masse de soluté se conserve</b> :<br><b>C<sub>mère</sub> × V<sub>mère</sub> = C<sub>fille</sub> × V<sub>fille</sub></b><br>Facteur de dilution : <b>F = C<sub>mère</sub> / C<sub>fille</sub> = V<sub>fille</sub> / V<sub>mère</sub></b> (F &gt; 1).')}
${B('ex', 'Diluer 10 fois pour obtenir 100,0 mL : prélever V<sub>mère</sub> = 100,0 / 10 = 10,0 mL avec une <b>pipette jaugée</b>, verser dans une <b>fiole jaugée</b> de 100,0 mL, compléter avec de l\'eau jusqu\'au trait de jauge, boucher et agiter.')}`,
    cards: [
      ['Soluté / solvant', 'Soluté : espèce dissoute. Solvant : liquide qui dissout'],
      ['Concentration en masse', 'Cm = m / V (g/L)'],
      ['Conservation lors d\'une dilution', 'Cmère × Vmère = Cfille × Vfille'],
      ['Facteur de dilution', 'F = Cmère / Cfille = Vfille / Vmère'],
      ['Solution saturée', 'On ne peut plus dissoudre de soluté'],
      ['Sérum physiologique', '9,0 g/L de chlorure de sodium'],
      ['Matériel de dilution', 'Pipette jaugée + fiole jaugée'],
    ],
    qcm: [
      { q: 'On dissout 4,5 g de sel dans 500 mL. Cm =', o: ['9,0 g/L', '2,25 g/L', '0,009 g/L', '4,5 g/L'], a: 0, e: 'Cm = 4,5 / 0,500 = 9,0 g/L.' },
      { q: 'Quelle masse de soluté dans 100 mL d\'une solution à 1,0 g/L ?', o: ['0,10 g', '100 g', '1,0 g', '10 g'], a: 0, e: 'm = Cm × V = 1,0 × 0,100 = 0,10 g.' },
      { q: 'Une solution de 2,0 g/L est diluée 4 fois. Sa concentration devient :', o: ['0,50 g/L', '8,0 g/L', '2,0 g/L', '6,0 g/L'], a: 0, e: 'Cfille = Cmère / F = 2,0 / 4.' },
      { q: 'Pour diluer 10 fois et obtenir 50,0 mL, on prélève :', o: ['5,0 mL de solution mère', '500 mL', '10 mL', '50 mL'], a: 0, e: 'Vmère = Vfille / F = 50,0 / 10 = 5,0 mL.' },
      { q: 'Lors d\'une dilution, ce qui se conserve, c\'est :', o: ['la masse de soluté', 'la concentration', 'le volume', 'la couleur'], a: 0, e: 'On ajoute seulement du solvant.' },
      { q: 'Dans l\'eau sucrée, le soluté est :', o: ['le sucre', 'l\'eau', 'le verre', 'l\'air'], a: 0, e: 'L\'eau est le solvant.' },
      { q: 'Une solution dans laquelle on ne peut plus dissoudre de soluté est :', o: ['saturée', 'diluée', 'mère', 'ionique'], a: 0, e: 'On a atteint la solubilité.' },
      { q: 'Pour préparer précisément une solution fille, on utilise :', o: ['une fiole jaugée', 'un bécher', 'une éprouvette à pied', 'un verre'], a: 0, e: 'Avec une pipette jaugée pour le prélèvement.' },
    ],
  },
];

// ================= SNT (d'après le padlet de la prof) =================
const SNT_CH = [
  {
    id: 'snt-perso', short: 'Données personnelles', icon: 'RGPD', color: '#5B6EE1',
    title: 'Thème 1 · Activité 1 : les données personnelles, le RGPD et les métadonnées',
    videos: [{ id: 'aHxv_2BMJfw', t: 'Vidéo de l\'activité 1', d: 'padlet SNT', by: 'Padlet de la classe' }, { id: 'iMD3pWAFXEY', t: 'Vidéo de l\'activité 1', d: 'padlet SNT', by: 'Padlet de la classe' }],
    html: `
<h3>1. Données personnelles et open data</h3>
${B('def', '<b>Donnée personnelle</b> : toute information qui permet d\'identifier une personne, directement (nom, photo) ou indirectement (adresse IP, numéro de téléphone, date de naissance + ville…).<br><b>Open data</b> (données ouvertes) : données publiques mises à disposition de tous, librement réutilisables (ex : <i>data.gouv.fr</i>). Elles ne doivent pas permettre d\'identifier des personnes.')}
<h3>2. Le RGPD</h3>
<p>Le <b>Règlement général sur la protection des données</b> s'applique dans l'Union européenne depuis <b>2018</b>. En France, c'est la <b>CNIL</b> qui le fait respecter.</p>
<ul><li><b>Consentement</b> : on doit pouvoir accepter ou refuser la collecte de ses données (case non pré-cochée, refus aussi simple que l'acceptation).</li>
<li><b>Droit d'accès</b> : savoir quelles données un organisme possède sur nous et en obtenir une copie.</li>
<li><b>Droit de rectification</b> et <b>droit d'opposition</b> : contrôler ce qui est fait des données.</li>
<li><b>Droit à l'effacement</b> (« droit à l'oubli ») : se faire « oublier ».</li>
<li><b>Portabilité</b> : récupérer ses données pour les emporter ailleurs.</li></ul>
<h3>3. TP : exercer son droit d'accès</h3>
${B('ex', '<b>Le droit d\'accès permet de</b> : savoir si l\'organisme traite nos données ; en obtenir une <b>copie</b> ; connaître les <b>finalités</b> (pourquoi elles sont utilisées), les <b>destinataires</b>, la <b>durée de conservation</b>. Il ne permet pas d\'obtenir les données des autres utilisateurs.')}
<ul><li>Où trouver à qui écrire : rubriques « Politique de confidentialité », « Vie privée », « Données personnelles », « Mentions légales » (formulaire, e-mail ou courrier).</li>
<li>Demander les données <b>en langage clair</b>, pour pouvoir les comprendre (pas de codes techniques).</li>
<li>Délai de réponse normal : <b>1 mois</b>.</li>
<li>L'organisme ne peut <b>pas</b> exiger automatiquement une pièce d'identité : seulement s'il a un <b>doute raisonnable</b> sur l'identité.</li>
<li>Garder une <b>copie</b> de la demande (preuve de la date). Sans réponse : relancer, puis <b>réclamation auprès de la CNIL</b>.</li></ul>
<h3>4. Les métadonnées</h3>
${B('def', '<b>Métadonnées</b> : « données sur les données » d\'un fichier : auteur, date de création et de modification, taille, logiciel utilisé, pour une photo l\'appareil et parfois la <b>position GPS</b>…<br>On les voit avec un clic droit sur le fichier → <b>Propriétés</b>.')}
<p>Elles servent à classer et retrouver les fichiers. On peut les <b>modifier ou supprimer</b> (« Supprimer les propriétés et les informations personnelles ») pour protéger sa vie privée avant de partager un fichier.</p>`,
    cards: [
      ['Donnée personnelle', 'Information qui permet d\'identifier une personne, directement ou indirectement'],
      ['RGPD', 'Règlement général sur la protection des données (UE, 2018)'],
      ['Qui fait respecter le RGPD en France ?', 'La CNIL'],
      ['Droit à l\'oubli', 'Droit à l\'effacement de ses données'],
      ['Ce que donne le droit d\'accès', 'Savoir si nos données sont traitées, en avoir une copie, connaître finalités, destinataires et durée de conservation'],
      ['Délai de réponse à une demande d\'accès', '1 mois'],
      ['Pas de réponse après relance ?', 'Réclamation auprès de la CNIL, en gardant les preuves'],
      ['Métadonnées', 'Données qui décrivent un fichier (auteur, dates, taille, GPS…)'],
      ['Open data', 'Données publiques librement réutilisables'],
    ],
    qcm: [
      { q: 'Laquelle est une donnée personnelle ?', o: ['Une adresse e-mail', 'La température moyenne à Paris', 'Le prix d\'un ticket de métro', 'Le nombre d\'habitants d\'une ville'], a: 0, e: 'Elle permet d\'identifier une personne.' },
      { q: 'En France, l\'autorité qui fait respecter le RGPD est :', o: ['la CNIL', 'l\'Arcep', 'l\'ADEME', 'le CERN'], a: 0, e: 'Commission nationale de l\'informatique et des libertés.' },
      { q: 'Le RGPD s\'applique depuis :', o: ['2018', '1969', '1993', '2030'], a: 0, e: 'Dans toute l\'Union européenne.' },
      { q: 'Le droit d\'accès NE permet PAS :', o: ['d\'obtenir les données des autres utilisateurs', 'd\'obtenir une copie de ses données', 'de connaître les destinataires', 'de connaître la durée de conservation'], a: 0, e: 'On n\'accède qu\'à ses propres données.' },
      { q: 'Pour une demande simple, l\'organisme doit répondre en :', o: ['1 mois', '24 heures', '7 jours', '1 an'], a: 0, e: 'Délai normal du RGPD.' },
      { q: 'Un organisme peut-il exiger automatiquement une copie de la carte d\'identité ?', o: ['Non, seulement en cas de doute raisonnable sur l\'identité', 'Oui, toujours', 'Oui, avec la photo', 'Seulement pour les mineurs'], a: 0, e: 'Il ne doit demander que ce qui est nécessaire.' },
      { q: 'Noa n\'a pas de réponse après un mois et une relance. Il doit :', o: ['faire une réclamation auprès de la CNIL avec ses preuves', 'publier les données de l\'entreprise', 'abandonner', 'demander les mots de passe des autres'], a: 0, e: 'Démarche citoyenne et responsable.' },
      { q: 'Les métadonnées d\'une photo peuvent révéler :', o: ['le lieu de la prise de vue (GPS)', 'les pensées du photographe', 'le mot de passe du téléphone', 'rien du tout'], a: 0, e: 'D\'où l\'intérêt de les supprimer avant de partager.' },
      { q: 'Où voit-on les métadonnées d\'un fichier ?', o: ['Clic droit → Propriétés', 'Dans la corbeille', 'Dans le nom du fichier uniquement', 'On ne peut pas les voir'], a: 0, e: 'Onglet Détails des propriétés.' },
      { q: 'Le « droit à l\'oubli » correspond au droit :', o: ['à l\'effacement', 'd\'accès', 'de portabilité', 'de vote'], a: 0, e: 'Faire supprimer ses données.' },
    ],
  },
  {
    id: 'snt-traitement', short: 'Traitement des données', icon: 'CSV', color: '#2E9E8F',
    title: 'Thème 1 · Activité 2 : le traitement des données',
    videos: [{ id: 'IJJgcZ2DEs0', t: 'MOOC SNT : Données, comment les manipuler', d: 'padlet SNT', by: 'Padlet de la classe' }],
    html: `
<h3>1. Les formats de données</h3>
<p>Les données sont codées en <b>bits</b> (0 ou 1). Elles sont structurées et stockées dans un fichier dont l'<b>extension</b> indique le <b>format</b>, c'est-à-dire la façon dont les données sont codées (et donc quel logiciel peut l'ouvrir).</p>
<table class="tbl"><tr><th>Catégorie</th><th>Formats</th></tr>
<tr><td>Image</td><td>PNG, JPEG, GIF, BMP</td></tr>
<tr><td>Son</td><td>MP3, WAV, WMA</td></tr>
<tr><td>Vidéo</td><td>MPEG, WEBM, AVI, MP4</td></tr>
<tr><td>Page</td><td>PDF, HTML, PHP</td></tr>
<tr><td>Texte</td><td>TXT, ODT, DOC</td></tr>
<tr><td>Exécutable</td><td>EXE, BAT, BIN</td></tr>
<tr><td>Archive</td><td>ZIP, RAR</td></tr></table>
${B('def', '<b>Interopérabilité</b> : capacité d\'un système à fonctionner avec d\'autres systèmes, sans restriction d\'accès. Des formats standards permettent d\'échanger des données entre programmes.')}
<h3>2. Représenter les données</h3>
<p>Les données sont rangées dans des <b>tables</b> (tableaux) ou des listes. Un <b>tableur</b> (Excel, LibreOffice Calc) permet de les structurer, les traiter et les représenter : courbes, histogrammes (barres), diagrammes circulaires, nuages de points…</p>
<h3>3. Manipuler une table : l'exemple de data.gouv.fr</h3>
<ul><li>Fichier « temps de parole des hommes et des femmes à la télévision et à la radio » au format <b>CSV</b> (valeurs séparées par un <b>séparateur</b>, ici la virgule).</li>
<li>Ouvert directement, tout est dans une seule colonne : il faut l'<b>importer</b> (Données → À partir du texte) en précisant le séparateur.</li></ul>
${B('def', '<b>Descripteur</b> : mot ou groupe de mots qui caractérise une information de la table (c\'est l\'en-tête d\'une colonne : chaîne, année, heure, taux d\'expression des femmes…). Chaque ligne est un <b>objet</b> (un enregistrement), chaque colonne un descripteur, chaque case une <b>valeur</b>.')}
<p>L'outil <b>Filtrer</b> (et <b>Trier</b>) permet de ne garder que certaines lignes ou de classer les valeurs, par exemple pour trouver les 3 meilleurs et les 3 plus mauvais scores.</p>`,
    cards: [
      ['Extension d\'un fichier', 'Indique son format, donc la façon dont les données sont codées'],
      ['Interopérabilité', 'Capacité de systèmes différents à fonctionner ensemble et à échanger des données'],
      ['Descripteur', 'En-tête de colonne qui caractérise une information de la table'],
      ['CSV', 'Format texte de table : valeurs séparées par un séparateur (virgule, point-virgule)'],
      ['Tableur', 'Logiciel pour structurer, traiter et représenter des données (Excel, Calc)'],
      ['Filtrer', 'Ne garder que les lignes qui respectent une condition'],
      ['Formats d\'image', 'PNG, JPEG, GIF, BMP'],
      ['Formats d\'archive', 'ZIP, RAR'],
    ],
    qcm: [
      { q: 'MP3 est un format de :', o: ['son', 'image', 'vidéo', 'archive'], a: 0, e: 'Comme WAV et WMA.' },
      { q: 'ZIP est un format :', o: ['d\'archive', 'd\'image', 'exécutable', 'de son'], a: 0, e: 'Comme RAR : il regroupe et compresse des fichiers.' },
      { q: 'L\'extension d\'un fichier indique :', o: ['son format', 'son auteur', 'sa date de création', 'son mot de passe'], a: 0, e: 'Elle dit comment les données sont codées.' },
      { q: 'L\'interopérabilité, c\'est :', o: ['la capacité de systèmes différents à fonctionner ensemble', 'la vitesse d\'Internet', 'le chiffrement des données', 'la suppression des métadonnées'], a: 0, e: 'Grâce à des formats standards.' },
      { q: 'Dans une table de données, un descripteur est :', o: ['l\'en-tête d\'une colonne', 'une ligne', 'une case vide', 'le nom du fichier'], a: 0, e: 'Ex : « chaîne », « année », « heure ».' },
      { q: 'Dans un fichier CSV, les valeurs sont :', o: ['séparées par un séparateur (virgule…)', 'dessinées', 'compressées en ZIP', 'chiffrées'], a: 0, e: 'CSV = Comma-Separated Values.' },
      { q: 'Pour ne garder que les lignes d\'une chaîne de télé, on utilise :', o: ['un filtre', 'une archive', 'les métadonnées', 'une extension'], a: 0, e: 'Outil Filtrer du tableur.' },
      { q: 'Les données informatiques sont codées en :', o: ['bits (0 ou 1)', 'lettres', 'couleurs', 'décimales'], a: 0, e: 'Le bit est un chiffre binaire.' },
    ],
  },
  {
    id: 'snt-cloud', short: 'Le cloud', icon: 'NET', color: '#3D8BD9',
    title: 'Thème 1 · Activité 3 : le cloud (avec la correction)',
    videos: [{ id: '5YawCCUxa_E', t: 'Qu\'est-ce que le cloud ?', d: 'padlet SNT', by: 'Padlet de la classe' }, { id: 'iiHxCX76bYU', t: 'L\'impact des clouds sur l\'environnement (RTS)', d: 'padlet SNT', by: 'Padlet de la classe' }],
    html: `
<h3>1. Qu'est-ce que le cloud ?</h3>
${B('def', '<b>Cloud</b> = « nuage » en anglais : des ressources informatiques accessibles <b>par un réseau</b> (stockage, logiciels, puissance de calcul). Les données ne sont pas dans un nuage immatériel : elles sont sur des <b>supports physiques</b> (disques, SSD), dans des <b>serveurs</b> regroupés dans des <b>centres de données</b> (data centers).')}
<ul><li><b>Avantages</b> : accéder à ses fichiers depuis plusieurs appareils, les partager en choisissant les droits (lecture ou modification).</li>
<li><b>Limites</b> : l'accès dépend du réseau et du service ; pannes, erreurs ou suppressions restent possibles → garder une <b>sauvegarde indépendante</b>.</li></ul>
<h3>2. Comparer les offres gratuites (nov. 2026)</h3>
<table class="tbl"><tr><th></th><th>Google Drive</th><th>OneDrive</th><th>Proton Drive</th></tr>
<tr><td>Gratuit</td><td>15 Go (partagés avec Gmail/Photos)</td><td>5 Go</td><td>5 Go</td></tr>
<tr><td>Édition en ligne</td><td>Docs, Sheets, Slides</td><td>Word, Excel, PowerPoint web</td><td>Proton Docs et Sheets</td></tr>
<tr><td>Confidentialité</td><td>chiffrement</td><td>chiffrement</td><td>chiffrement <b>de bout en bout</b></td></tr></table>
<p>Tous permettent le partage par lien et l'accès web, ordinateur et mobile. Les quotas peuvent changer.</p>
<h3>3. Synchronisation, partage, sauvegarde</h3>
<ul><li><b>Synchronisation</b> : répercute les modifications entre appareils (documents, photos, vidéos, notes, contacts, agendas, courriels…). Hors connexion, les changements partent après reconnexion ; si deux copies sont modifiées, il peut y avoir des <b>conflits</b>.</li>
<li><b>Partage</b> : fixe qui peut <b>lire</b> ou <b>modifier</b>. <b>Coédition</b> : modifier un document à plusieurs en même temps.</li></ul>
${B('warn', 'La synchronisation <b>ne remplace pas une sauvegarde</b> : une erreur ou une suppression se propage sur tous les appareils. Une sauvegarde garde une <b>copie indépendante</b>, récupérable après un incident.')}
<h3>4. Consommation des centres de données</h3>
<table class="tbl"><tr><th>Année</th><th>Électricité</th><th>Part mondiale</th></tr>
<tr><td>2024</td><td>≈ 415 TWh</td><td>≈ 1,5 %</td></tr>
<tr><td>2025</td><td>≈ 485 TWh</td><td>—</td></tr>
<tr><td>2030 (projection)</td><td>≈ 950 TWh</td><td>≈ 3 %</td></tr></table>
${B('ex', 'De 2025 à 2030 : hausse de 950 − 485 = <b>465 TWh</b> ; facteur 950 / 485 ≈ <b>1,96</b> ; hausse ≈ <b>96 %</b>. On ne peut pas prolonger cette évolution mécaniquement (jusqu\'en 2049 par exemple) : une projection repose sur des hypothèses. 1 TWh = 1 milliard de kWh. Ces chiffres ne concernent que les data centers, pas tout le numérique (appareils, réseaux).')}
<p>Les deux grands postes de consommation : les <b>équipements informatiques</b> (serveurs, stockage, réseau) et le <b>refroidissement</b>.</p>
<h3>5. Réduire son impact</h3>
<ul><li>Faire durer ses appareils (réparer, acheter reconditionné) : la fabrication pèse lourd.</li>
<li>Baisser la qualité vidéo, désactiver la lecture automatique, préférer l'audio.</li>
<li>Préférer Ethernet ou Wi-Fi, limiter les transferts et synchronisations inutiles.</li>
<li>Éviter les doublons inutiles, éteindre les équipements.</li></ul>
<p>Outil : <a href="https://impactco2.fr/outils/usagenumerique" target="_blank" rel="noopener">simulateur Impact CO2</a>.</p>`,
    cards: [
      ['Où sont réellement les données du cloud ?', 'Sur des disques dans des serveurs, regroupés dans des centres de données'],
      ['Avantages du cloud', 'Accès depuis plusieurs appareils, partage avec des droits choisis'],
      ['Synchronisation vs sauvegarde', 'La synchro répercute aussi les erreurs ; la sauvegarde garde une copie indépendante'],
      ['Chiffrement de bout en bout', 'Seuls l\'expéditeur et le destinataire peuvent lire les données (Proton Drive)'],
      ['Conso des data centers en 2024', '≈ 415 TWh, environ 1,5 % de l\'électricité mondiale'],
      ['Projection 2030', '≈ 950 TWh, environ 3 %'],
      ['2 grands postes de consommation d\'un data center', 'Les équipements informatiques et le refroidissement'],
      ['1 TWh', '1 milliard de kWh'],
    ],
    qcm: [
      { q: 'Les données stockées « dans le cloud » se trouvent :', o: ['sur des disques dans des centres de données', 'dans les nuages du ciel', 'uniquement sur ton téléphone', 'nulle part'], a: 0, e: 'Le nuage est une image : ce sont des serveurs physiques.' },
      { q: 'Pourquoi la synchronisation ne remplace-t-elle pas une sauvegarde ?', o: ['Une suppression se propage sur tous les appareils', 'Elle est trop lente', 'Elle est payante', 'Elle ne marche que sur ordinateur'], a: 0, e: 'Seule une copie indépendante permet de récupérer après un incident.' },
      { q: 'Quel service propose le chiffrement de bout en bout ?', o: ['Proton Drive', 'Google Drive', 'OneDrive', 'aucun'], a: 0, e: 'D\'après le tableau de l\'activité.' },
      { q: 'Espace gratuit de Google Drive :', o: ['15 Go partagés avec Gmail et Photos', '5 Go', '1 To', 'illimité'], a: 0, e: 'OneDrive et Proton Drive : 5 Go.' },
      { q: 'Consommation des data centers en 2030 (projection) :', o: ['≈ 950 TWh', '≈ 415 TWh', '≈ 485 TWh', '≈ 50 TWh'], a: 0, e: 'Environ 3 % de l\'électricité mondiale.' },
      { q: 'De 485 à 950 TWh, le facteur multiplicatif est environ :', o: ['1,96', '0,51', '465', '96'], a: 0, e: '950 / 485 ≈ 1,96 (soit +96 %).' },
      { q: 'Les deux grands postes de consommation d\'un data center :', o: ['équipements informatiques et refroidissement', 'éclairage et chauffage', 'ascenseurs et parkings', 'imprimantes et écrans'], a: 0, e: 'Il faut évacuer la chaleur des serveurs.' },
      { q: 'Quel geste réduit l\'impact du numérique ?', o: ['Garder son téléphone plus longtemps', 'Regarder les vidéos en 4K partout', 'Activer la lecture automatique', 'Multiplier les copies inutiles'], a: 0, e: 'La fabrication des appareils pèse beaucoup.' },
      { q: 'Peut-on prolonger la hausse 2025-2030 jusqu\'en 2049 ?', o: ['Non, une projection repose sur des hypothèses qui changent', 'Oui, c\'est certain', 'Oui, il suffit de multiplier par 2', 'Non, car les data centers fermeront'], a: 0, e: 'Une projection n\'est pas une certitude.' },
    ],
  },
  {
    id: 'snt-internet', short: 'Internet : histoire', icon: 'WWW', color: '#C2410C',
    title: 'Thème 2 · Activité 1 : Internet, les repères historiques',
    html: `
<p><b>Problématique</b> : comment est-on passé de quelques ordinateurs reliés à un réseau mondial utilisé par des milliards de personnes ?</p>
<h3>1. Les origines</h3>
<ul><li>Fin des années 1960 : des chercheurs américains veulent faire communiquer des ordinateurs éloignés. Projet <b>ARPANET</b>, financé par une agence du ministère de la Défense des <b>États-Unis</b>.</li>
<li><b>1969</b> : première communication sur ARPANET, entre <b>universités et centres de recherche</b> (UCLA et Stanford).</li>
<li><b>1971</b> : en France, le projet <b>Cyclades</b> (Louis Pouzin) contribue aux recherches sur les réseaux.</li>
<li><b>1983</b> : ARPANET adopte les protocoles <b>TCP/IP</b>.</li></ul>
${B('def', '<b>Protocole</b> : ensemble de règles de communication communes. Grâce à TCP/IP, des réseaux <b>différents</b> peuvent s\'interconnecter : c\'est le « réseau des réseaux », <b>Internet</b>.')}
<h3>2. Internet n'est pas le Web</h3>
<ul><li><b>Internet</b> : le réseau qui relie les machines (câbles, routeurs, protocole IP).</li>
<li><b>Le Web</b> (World Wide Web) : un <b>service</b> d'Internet, des pages reliées par des <b>liens hypertextes</b> (le courrier électronique est un autre service).</li>
<li>Le Web est inventé par <b>Tim Berners-Lee</b> en <b>1989</b> au <b>CERN</b> (Genève). En <b>1993</b>, le CERN met le Web dans le <b>domaine public</b> (libre et gratuit), ce qui facilite sa diffusion.</li></ul>
<h3>3. Frise</h3>
<table class="tbl"><tr><th>Date</th><th>Événement</th></tr>
<tr><td>1969</td><td>1re communication sur ARPANET</td></tr>
<tr><td>1971</td><td>Projet Cyclades (France)</td></tr>
<tr><td>1983</td><td>ARPANET passe à TCP/IP</td></tr>
<tr><td>1989</td><td>Invention du Web (Tim Berners-Lee, CERN)</td></tr>
<tr><td>1993</td><td>Le Web passe dans le domaine public</td></tr></table>
<p>Ressources du padlet : <a href="https://www.radiofrance.fr/franceculture/arpanet-l-ancetre-d-internet-a-50-ans-1234941" target="_blank" rel="noopener">Arpanet a 50 ans (France Culture)</a> · <a href="https://home.cern/fr/science/computing/birth-web/" target="_blank" rel="noopener">La naissance du Web (CERN)</a> · <a href="https://ressources.numeres.net/id-57" target="_blank" rel="noopener">vidéo d'introduction</a> · <a href="https://numeres.net/9782206103389/res/9782206103389-ht5-snt-03/index.html" target="_blank" rel="noopener">Je teste mes connaissances</a>.</p>`,
    cards: [
      ['ARPANET', 'Ancêtre d\'Internet, projet américain financé par la Défense (1969)'],
      ['Cyclades', 'Projet français de réseau lancé en 1971'],
      ['TCP/IP', 'Protocoles adoptés par ARPANET en 1983 : règles communes pour relier des réseaux différents'],
      ['Protocole', 'Ensemble de règles de communication communes'],
      ['Internet vs Web', 'Internet = le réseau ; le Web = un service d\'Internet (pages et liens)'],
      ['Inventeur du Web', 'Tim Berners-Lee, 1989, au CERN'],
      ['1993', 'Le CERN met le Web dans le domaine public'],
    ],
    qcm: [
      { q: 'La première communication sur ARPANET a lieu en :', o: ['1969', '1983', '1989', '1993'], a: 0, e: 'Entre universités américaines (UCLA, Stanford).' },
      { q: 'ARPANET a été développé :', o: ['aux États-Unis', 'en France', 'en Suisse', 'au Japon'], a: 0, e: 'Financé par le ministère de la Défense américain.' },
      { q: 'ARPANET adopte TCP/IP en :', o: ['1983', '1969', '1971', '2001'], a: 0, e: 'Le 1er janvier 1983.' },
      { q: 'Qui a inventé le Web ?', o: ['Tim Berners-Lee', 'Bill Gates', 'Louis Pouzin', 'Steve Jobs'], a: 0, e: 'En 1989, au CERN.' },
      { q: 'Le Web a été inventé :', o: ['au CERN', 'à la NASA', 'chez Google', 'à l\'ARPA'], a: 0, e: 'Le CERN, à Genève.' },
      { q: 'Quelle décision de 1993 a facilité la diffusion du Web ?', o: ['Le CERN l\'a mis dans le domaine public', 'Il est devenu payant', 'Il a été interdit en Europe', 'Il a fusionné avec ARPANET'], a: 0, e: 'Libre et gratuit pour tous.' },
      { q: 'Le Web est :', o: ['un service qui utilise Internet', 'un autre nom d\'Internet', 'un câble sous-marin', 'un protocole de 1969'], a: 0, e: 'Internet est le réseau ; le Web, les e-mails… sont des services.' },
      { q: 'Pourquoi des règles communes (protocoles) sont-elles indispensables ?', o: ['Pour que des réseaux différents puissent communiquer', 'Pour rendre Internet payant', 'Pour accélérer les ordinateurs', 'Pour supprimer les virus'], a: 0, e: 'TCP/IP permet l\'interconnexion des réseaux.' },
      { q: 'Le projet français Cyclades date de :', o: ['1971', '1989', '1999', '1959'], a: 0, e: 'Il a contribué aux recherches sur les réseaux.' },
    ],
  },
  {
    id: 'snt-python', short: 'Python', icon: 'PY', color: '#3776AB',
    title: 'Parcours d\'apprentissage Python',
    html: `
<p>Un <b>algorithme</b> est une suite d'instructions précises pour réaliser une tâche. Un <b>programme</b> est sa traduction dans un langage que l'ordinateur exécute, ici <b>Python 3</b>. Pour t'entraîner sans rien installer : <a href="https://basthon.fr/" target="_blank" rel="noopener">Basthon</a> (bac à sable du padlet).</p>
<h3>1. Afficher et stocker</h3>
<pre class="code">print("Bonjour")          # affiche un message
nb_photos = 12            # affectation : nom = valeur
nb_photos = nb_photos + 3 # mise à jour : 15</pre>
<p>Choisir des noms clairs (sans espace ni accent, ne commençant pas par un chiffre).</p>
<h3>2. Calculer et demander</h3>
<table class="tbl"><tr><th>Opération</th><th>Python</th><th>Exemple</th></tr>
<tr><td>+ − ×</td><td><code>+ - *</code></td><td><code>3 * 4</code> → 12</td></tr>
<tr><td>Division</td><td><code>/</code></td><td><code>7 / 2</code> → 3.5</td></tr>
<tr><td>Quotient entier</td><td><code>//</code></td><td><code>125 // 60</code> → 2</td></tr>
<tr><td>Reste</td><td><code>%</code></td><td><code>125 % 60</code> → 5</td></tr>
<tr><td>Puissance</td><td><code>**</code></td><td><code>2 ** 3</code> → 8</td></tr></table>
<pre class="code">age = int(input("Ton âge ? "))  # input() renvoie du TEXTE, int() le change en nombre</pre>
<h3>3. Conditions</h3>
<pre class="code">if lum &lt; 100:
    print("sombre")
elif lum &lt; 500:
    print("normal")
else:
    print("lumineux")</pre>
<p>Une comparaison (<code>&lt; &gt; &lt;= &gt;= == !=</code>) donne un <b>booléen</b> : <code>True</code> ou <code>False</code>. On combine avec <code>and</code>, <code>or</code>, <code>not</code>. Attention : <code>=</code> affecte, <code>==</code> compare. Le bloc est défini par l'<b>indentation</b> (4 espaces) après les <b>:</b>.</p>
<h3>4. Boucles</h3>
<pre class="code">total = 0                 # initialiser avant la boucle
for numero in range(3):   # numero vaut 0, 1, 2
    total = total + 5
print(total)              # 15

compteur = 3
while compteur &gt; 0:       # condition testée avant chaque tour
    compteur = compteur - 1</pre>
${B('warn', '<b>Pièges</b> : oublier les <b>:</b>, mauvaise indentation, oublier <code>int()</code> autour d\'<code>input()</code>, <code>range(3)</code> s\'arrête à <b>2</b>, une boucle <code>while</code> dont la condition reste vraie ne s\'arrête jamais.')}`,
    cards: [
      ['Algorithme', 'Suite d\'instructions précises pour réaliser une tâche'],
      ['print()', 'Affiche un message ou une valeur'],
      ['input()', 'Demande une saisie ; renvoie toujours du texte'],
      ['int()', 'Transforme un texte en nombre entier'],
      ['= et ==', '= affecte une valeur ; == compare deux valeurs'],
      ['range(3)', 'Donne 0, 1, 2'],
      ['17 // 5 et 17 % 5', '3 (quotient) et 2 (reste)'],
      ['Booléen', 'Valeur True ou False (résultat d\'une comparaison)'],
      ['Bloc en Python', 'Défini par l\'indentation après les deux-points'],
    ],
    qcm: [
      { q: 'Que vaut <code>17 // 5</code> ?', o: ['3', '2', '3.4', '85'], a: 0, e: '// donne le quotient entier.' },
      { q: 'Que vaut <code>17 % 5</code> ?', o: ['2', '3', '3.4', '0'], a: 0, e: '% donne le reste : 17 = 5 × 3 + 2.' },
      { q: '<code>range(4)</code> fournit :', o: ['0, 1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3, 4', '4'], a: 0, e: 'On commence à 0 et on s\'arrête avant 4.' },
      { q: 'Pourquoi écrire <code>int(input(...))</code> ?', o: ['input() renvoie du texte, int() le convertit en nombre', 'Pour afficher plus vite', 'Pour arrondir', 'Ce n\'est jamais utile'], a: 0, e: 'Sinon "3" + "4" donnerait "34".' },
      { q: 'Après <code>x = 5</code> puis <code>x = x + 2</code>, x vaut :', o: ['7', '5', '2', '52'], a: 0, e: 'On remplace x par 5 + 2.' },
      { q: 'Quel symbole compare deux valeurs ?', o: ['==', '=', ':', '//'], a: 0, e: '= sert à affecter.' },
      { q: '<code>3 &gt; 5</code> vaut :', o: ['False', 'True', '-2', 'une erreur'], a: 0, e: 'Une comparaison donne un booléen.' },
      { q: 'Avec <code>total = 0</code> puis <code>for i in range(3): total = total + 4</code>, total vaut :', o: ['12', '4', '0', '16'], a: 0, e: '3 tours de +4.' },
      { q: 'En Python, un bloc (if, for, while) est délimité par :', o: ['l\'indentation après les deux-points', 'des accolades', 'des parenthèses', 'le mot end'], a: 0, e: '4 espaces par niveau.' },
      { q: 'Que fait <code>elif</code> ?', o: ['Teste une autre condition si la précédente est fausse', 'Termine le programme', 'Répète une instruction', 'Affiche un texte'], a: 0, e: 'Contraction de « else if ».' },
    ],
  },
];

// ================= SVT (d'après svtformysteries.wordpress.com, articles 2C 2026-2027) =================
const SVT_CH = [
  {
    id: 'svt-microbiote', short: 'Microbiotes & santé', icon: 'Mi', color: '',
    title: 'Chapitre 1 : microbiotes et santé',
    html: `
<h3>1. Définitions</h3>
${B('def', '<b>Microbiote</b> : ensemble des micro-organismes (bactéries, archées, champignons/levures, protozoaires) et des virus qui vivent <b>sur et dans</b> le corps humain. On en connaît 7 en 2026 : intestinal (le plus important), buccal, cutané (peau), pulmonaire, génital (vaginal, utérin), mammaire, cérébral.<br><b>Dysbiose</b> : composition déséquilibrée, altérée du microbiote. Elle est <b>corrélée</b> à des maladies (diabète de type 2, obésité, maladies cardiovasculaires, neurodégénératives, dépression, certains cancers…).')}
<h3>2. Un microbiote qui varie</h3>
<ul><li><b>Selon l'endroit du corps</b> : chaque zone a ses espèces (<i>E. coli</i> dans l'intestin, <i>Staphylococcus</i> sur la peau). Sur la peau, les replis humides (aisselle) et les zones sèches (front) n'ont pas les mêmes bactéries : chaque espèce a sa <b>niche écologique</b> (humidité, température, pH…).</li>
<li><b>Selon l'individu</b> : il est <b>unique</b>, comme une empreinte digitale. Sur environ 400 espèces par personne, seul ⅓ est commun d'une personne à l'autre ; il existe un socle de 15 à 20 espèces présentes chez tous.</li>
<li><b>En nombre</b> : 420 g de bactéries dans le côlon × 9,2 × 10¹⁰ bactéries/g ≈ <b>38 × 10¹² bactéries</b>, du même ordre que nos 30 × 10¹² cellules humaines.</li>
<li><b>Selon l'âge</b> : il se met en place à la <b>naissance</b>. Voie basse → bactéries vaginales de la mère (<i>Lactobacillus</i>) ; césarienne → bactéries de la peau (staphylocoques). Nourrisson : beaucoup de <i>Bifidobacterium</i> (lait) ; vers 3 ans, avec la diversification alimentaire, il ressemble à celui de l'adulte.</li>
<li><b>Selon l'alimentation</b> : changer de régime (carné ↔ végétarien) modifie la diversité en <b>quelques jours</b>, de façon <b>réversible</b>. Les <b>antibiotiques</b> réduisent la diversité et peuvent provoquer une dysbiose.</li></ul>
<h3>3. Les rôles du microbiote intestinal</h3>
${B('ex', '<b>Nutrition (souris axéniques = sans microbes)</b> : une souris qui reçoit le microbiote d\'une personne obèse stocke plus de graisse (+10 %) que celle qui reçoit le microbiote d\'une personne mince, avec le <b>même régime</b>. Après coélevage, le microbiote « mince » remplace en partie l\'autre et la souris perd de la graisse. → Le microbiote <b>cause</b> une différence de stockage des graisses.')}
${B('ex', '<b>Défense</b> : <i>Clostridium difficile</i> provoque des colites graves, souvent après un traitement antibiotique (4 % des gens en sont porteurs sains). Les antibiotiques détruisent le microbiote normal et laissent la place au pathogène ; une <b>transplantation fécale</b> d\'un microbiote sain le bloque durablement : <b>effet barrière</b> (compétition pour l\'espace et les ressources).<br><b>Inflammation</b> : la bactérie <i>Faecalibacterium prausnitzii</i>, absente chez les malades de Crohn, réduit l\'inflammation chez la souris : effet <b>anti-inflammatoire</b>, régulation du système immunitaire.')}
<p>Le microbiote participe aussi à la <b>digestion</b> (90 % de nos enzymes intestinales sont bactériennes) et dialogue avec le <b>système nerveux</b>. Ces expériences de <b>transfert</b> prouvent un lien de <b>cause à effet</b>, pas seulement une corrélation.</p>
<h3>4. Symbiose</h3>
${B('def', '<b>Symbiose</b> (grec <i>sun</i> = avec, <i>bios</i> = vie) : association étroite et durable entre 2 organismes.<br><b>Mutualisme</b> : bénéfices réciproques (« gagnant-gagnant »). <b>Commensalisme</b> : favorable à l\'un, neutre pour l\'autre. Un hôte peut héberger un partenaire mutualiste, commensal… ou un parasite.')}
<p>Les microbes du microbiote sont en <b>compétition</b> pour l'espace et la nourriture (dans l'intestin, milieu sans dioxygène où se font des fermentations). Certains microbes normalement bénins peuvent devenir pathogènes si le système immunitaire s'affaiblit.</p>
<h3>5. Les fibres végétales</h3>
<ul><li><b>Quoi ?</b> Des sucres complexes à longues chaînes (paroi des cellules végétales), que nos propres cellules intestinales ne savent <b>pas digérer</b>.</li>
<li><b>Où ?</b> Légumes, légumineuses (lentilles, pois, haricots), fruits, oléagineux (noix, amandes), céréales complètes. Les Français en mangent ≈ <b>17,5 g/jour</b> au lieu de <b>30 g</b> (ANSES).</li>
<li><b>Pourquoi ?</b> Nos bactéries les découpent en chaîne : plus on mange de fibres, plus le microbiote est <b>diversifié</b> (signe de bonne santé). Leur dégradation produit des <b>AGCC</b> (acides gras à chaîne courte : acétate, propionate, butyrate) qui nourrissent la paroi de l'intestin, limitent l'inflammation, donnent la satiété et protègent du cancer du côlon. Les fibres facilitent aussi le transit.</li></ul>
<h3>6. Fiabilité d'une source</h3>
<p>Une vidéo TikTok ou un témoignage n'ont pas la valeur d'une étude. La <b>pyramide de la preuve</b> classe les sources : opinions et témoignages en bas ; études de cas, puis études d'observation ; essais contrôlés randomisés ; au sommet, les <b>méta-analyses</b> (synthèse de nombreuses études). Une <b>corrélation</b> (deux choses qui varient ensemble) n'est pas une <b>causalité</b>.</p>
<p>Pour aller plus loin : la séquençage haut débit de l'ADN a permis d'identifier plus de 4000 espèces dans l'intestin, alors que la plupart ne se cultivent pas en laboratoire.</p>`,
    cards: [
      ['Microbiote', 'Ensemble des micro-organismes et virus qui vivent sur et dans le corps'],
      ['Dysbiose', 'Déséquilibre de la composition du microbiote, corrélé à des maladies'],
      ['Niche écologique', 'Conditions (humidité, pH, température…) dont une espèce a besoin pour se développer'],
      ['Nombre de bactéries intestinales', '≈ 38 × 10¹² : même ordre que nos cellules (≈ 30 × 10¹²)'],
      ['Naissance par voie basse / césarienne', 'Bactéries vaginales de la mère (Lactobacillus) / bactéries de la peau'],
      ['Effet de l\'alimentation sur le microbiote', 'Rapide (quelques jours) et réversible'],
      ['Souris axénique', 'Souris élevée sans aucun micro-organisme'],
      ['Transplantation fécale', 'Transfert d\'un microbiote sain pour corriger une dysbiose (ex : C. difficile)'],
      ['Mutualisme / commensalisme', 'Bénéfice pour les deux / bénéfice pour l\'un, neutre pour l\'autre'],
      ['AGCC', 'Acides gras à chaîne courte produits par les bactéries à partir des fibres : protègent l\'intestin'],
      ['Apport en fibres', '≈ 17,5 g/jour en France, 30 g recommandés'],
    ],
    qcm: [
      { q: 'Le microbiote humain est composé :', o: ['de micro-organismes et de virus vivant sur et dans le corps', 'uniquement de bactéries pathogènes', 'de nos propres cellules intestinales', 'uniquement de virus'], a: 0, e: 'Bactéries, archées, champignons, protozoaires et virus.' },
      { q: 'Une dysbiose est :', o: ['un déséquilibre du microbiote', 'une bactérie bénéfique', 'un antibiotique', 'une fibre végétale'], a: 0, e: 'Elle est corrélée à de nombreuses maladies.' },
      { q: 'Un bébé né par césarienne reçoit surtout des bactéries :', o: ['de la peau de la mère', 'vaginales de la mère', 'du lait en poudre', 'aucune'], a: 0, e: 'Par voie basse : bactéries vaginales (Lactobacillus).' },
      { q: 'Changer de régime alimentaire pendant 4 jours :', o: ['modifie vite le microbiote, de façon réversible', 'ne change rien', 'change le microbiote pour toujours', 'détruit tout le microbiote'], a: 0, e: 'La diversité revient à sa valeur de départ après le retour au régime habituel.' },
      { q: 'Pourquoi utiliser des souris axéniques ?', o: ['Elles n\'ont aucun microbe : on peut tester l\'effet d\'un microbiote transféré', 'Elles sont plus grosses', 'Elles digèrent mieux les fibres', 'Elles résistent aux antibiotiques'], a: 0, e: 'Seul le microbiote transféré change entre les lots.' },
      { q: 'La souris qui reçoit le microbiote d\'une personne obèse :', o: ['stocke plus de graisse, avec le même régime', 'maigrit', 'ne change pas', 'meurt'], a: 0, e: 'Le microbiote cause une différence de stockage des graisses.' },
      { q: 'Contre Clostridium difficile, la transplantation fécale :', o: ['restaure un microbiote qui bloque durablement la bactérie', 'tue toutes les bactéries', 'remplace les antibiotiques par des vaccins', 'n\'a aucun effet'], a: 0, e: 'Effet barrière par compétition pour l\'espace et les ressources.' },
      { q: 'Une association étroite où les deux partenaires sont gagnants est :', o: ['un mutualisme', 'un commensalisme', 'un parasitisme', 'une dysbiose'], a: 0, e: 'Le mutualisme est une forme de symbiose.' },
      { q: 'Les fibres végétales :', o: ['ne sont pas digérées par nos cellules, mais par nos bactéries', 'sont digérées par nos enzymes humaines', 'sont des protéines', 'nuisent au microbiote'], a: 0, e: 'Les bactéries les découpent et produisent des AGCC protecteurs.' },
      { q: 'Combien de fibres faudrait-il manger par jour ?', o: ['30 g', '17,5 g', '3 g', '300 g'], a: 0, e: 'Les Français n\'en mangent que 17,5 g environ.' },
      { q: 'En haut de la pyramide de la preuve, on trouve :', o: ['les méta-analyses', 'les témoignages', 'les vidéos TikTok', 'les opinions d\'experts'], a: 0, e: 'Elles font la synthèse de nombreuses études.' },
      { q: 'Le nombre de bactéries intestinales est :', o: ['du même ordre que le nombre de nos cellules', '1000 fois plus petit', '1 million de fois plus grand', 'nul'], a: 0, e: '≈ 38 × 10¹² bactéries pour ≈ 30 × 10¹² cellules.' },
    ],
  },
  {
    id: 'svt-pathogenes', short: 'Agents pathogènes', icon: 'Pa', color: '',
    title: 'Chapitre 2 : agents pathogènes et maladies vectorielles',
    html: `
<h3>1. Agents pathogènes et transmission</h3>
${B('def', '<b>Agent pathogène</b> : virus, certaines bactéries ou certains eucaryotes (ex : protozoaires) qui vivent aux dépens d\'un <b>hôte</b> en lui causant des symptômes (ils le rendent malade).<br><b>Vecteur</b> : être vivant (souvent un insecte) qui transmet le pathogène d\'un hôte à un autre ; il est indispensable au pathogène (maturation, multiplication).<br><b>Réservoir</b> : population (humaine ou animale, malade ou non) qui héberge le pathogène.')}
<ul><li><b>Transmission directe</b> : contact entre personnes ou par le milieu (air, eau).</li>
<li><b>Transmission vectorielle</b> : par un vecteur biologique, comme un moustique.</li></ul>
<table class="tbl"><tr><th>Maladie</th><th>Pathogène</th><th>Vecteur</th></tr>
<tr><td>Paludisme</td><td><i>Plasmodium</i> (eucaryote)</td><td>moustique <b>anophèle femelle</b></td></tr>
<tr><td>Dengue</td><td>virus</td><td>moustique <b>Aedes</b> (tigre)</td></tr></table>
<h3>2. Vocabulaire des épidémies</h3>
<ul><li><b>Épidémie</b> : propagation rapide d'une maladie contagieuse au même moment, au même endroit (épizootie chez les animaux).</li>
<li><b>Pandémie</b> : épidémie à l'échelle mondiale (grippe, Covid-19, variole).</li>
<li><b>Endémie</b> : présence habituelle d'une maladie dans une région.</li>
<li><b>Porteur sain</b> : porte le pathogène sans symptômes mais peut contaminer.</li>
<li><b>Cycle évolutif</b> : succession des étapes de la vie d'un organisme (naissance, croissance, reproduction, mort) ; pour un pathogène, il passe souvent par plusieurs hôtes.</li>
<li><b>Zoonose</b> : maladie qui passe de l'animal à l'humain (ex : Covid-19), favorisée par l'élevage et la déforestation.</li></ul>
<h3>3. Lutter contre les maladies</h3>
${B('prop', 'Connaître le mode de transmission (et le vecteur) permet de choisir les moyens de <b>prophylaxie</b> (prévention).<br><b>Mesures individuelles</b> : hygiène, gestes barrières, moustiquaires, répulsifs, vaccination.<br><b>Mesures collectives</b> : campagnes de vaccination, lutte contre les vecteurs (supprimer les eaux stagnantes), surveillance.')}
<ul><li><b>Vaccin</b> : stimule le système immunitaire adaptatif et sa <b>mémoire</b> pour réagir vite lors d'un second contact.</li>
<li><b>Traitements</b> : médicaments (antibiotiques contre les bactéries, antiviraux, antiparasitaires).</li></ul>
${B('warn', 'Le <b>changement climatique</b> étend l\'aire de répartition de certains vecteurs (le moustique tigre en France) et donc des maladies hors de leurs zones historiques.')}`,
    cards: [
      ['Agent pathogène', 'Virus, bactérie ou eucaryote qui vit aux dépens d\'un hôte et le rend malade'],
      ['Vecteur', 'Être vivant (souvent un insecte) qui transmet le pathogène d\'un hôte à l\'autre'],
      ['Réservoir', 'Population humaine ou animale qui héberge le pathogène'],
      ['Paludisme', 'Plasmodium, transmis par l\'anophèle femelle'],
      ['Dengue', 'Virus transmis par le moustique Aedes'],
      ['Épidémie / pandémie / endémie', 'Propagation locale rapide / mondiale / présence habituelle dans une région'],
      ['Porteur sain', 'Porte le pathogène sans symptômes, peut contaminer'],
      ['Prophylaxie', 'Ensemble des mesures de prévention'],
      ['Zoonose', 'Maladie transmise de l\'animal à l\'humain'],
      ['Vaccin', 'Stimule la mémoire immunitaire pour réagir vite au 2e contact'],
    ],
    qcm: [
      { q: 'Le paludisme est transmis par :', o: ['l\'anophèle femelle', 'le moustique Aedes', 'l\'eau du robinet', 'la toux'], a: 0, e: 'Le pathogène est Plasmodium, un eucaryote.' },
      { q: 'La dengue est causée par :', o: ['un virus transmis par Aedes', 'une bactérie de l\'eau', 'Plasmodium', 'un champignon'], a: 0, e: 'Le moustique tigre en fait partie.' },
      { q: 'Un vecteur est :', o: ['un être vivant qui transmet le pathogène', 'un médicament', 'un symptôme', 'un vaccin'], a: 0, e: 'Souvent un insecte, indispensable au cycle du pathogène.' },
      { q: 'Une pandémie est :', o: ['une épidémie mondiale', 'une maladie habituelle dans une région', 'une maladie des plantes', 'un porteur sain'], a: 0, e: 'Ex : Covid-19.' },
      { q: 'L\'endémie désigne :', o: ['la présence habituelle d\'une maladie dans une région', 'une épidémie mondiale', 'un vaccin', 'une épidémie animale'], a: 0, e: 'Ex : le paludisme dans certaines zones tropicales.' },
      { q: 'Un porteur sain :', o: ['n\'a pas de symptômes mais peut contaminer', 'est immunisé et ne transmet rien', 'est forcément malade', 'est un moustique'], a: 0, e: 'D\'où la difficulté à contrôler certaines épidémies.' },
      { q: 'Supprimer les eaux stagnantes est une mesure :', o: ['collective de lutte contre les vecteurs', 'de traitement', 'de vaccination', 'inutile'], a: 0, e: 'Les larves de moustiques s\'y développent.' },
      { q: 'Un vaccin agit en :', o: ['stimulant la mémoire du système immunitaire', 'tuant directement les moustiques', 'détruisant le microbiote', 'remplaçant les antibiotiques'], a: 0, e: 'La réponse est plus rapide au second contact.' },
      { q: 'Une zoonose est :', o: ['une maladie passée de l\'animal à l\'humain', 'une maladie des plantes', 'un traitement', 'un vecteur'], a: 0, e: 'Favorisée par l\'élevage et la déforestation.' },
      { q: 'Pourquoi des maladies tropicales arrivent-elles en France ?', o: ['Le changement climatique étend l\'aire des vecteurs', 'Les vaccins ne marchent plus', 'Les moustiques sont plus gros', 'Les pathogènes deviennent des plantes'], a: 0, e: 'Ex : le moustique tigre.' },
    ],
  },
  {
    id: 'svt-procreation', short: 'Procréation & sexualité', icon: 'Pr', color: '',
    title: 'Chapitre 3 : procréation, sexualité et identité sexuelle',
    html: `
<p><b>Problématique</b> : comment se met en place et fonctionne l'appareil reproducteur, et comment les connaissances scientifiques permettent-elles de maîtriser la procréation et de préserver la santé sexuelle ?</p>
${B('def', '<b>Hormone</b> : substance produite par des cellules endocrines, libérée dans le <b>sang</b>, qui agit sur des <b>cellules cibles</b> possédant des récepteurs spécifiques. (À ne pas confondre avec un neuromédiateur comme la dopamine, qui agit localement entre deux neurones.)<br><b>Hormones sexuelles</b> : produites par les gonades : <b>testostérone</b> (testicules), <b>œstrogènes</b> (œstradiol) et <b>progestérone</b> (ovaires).')}
<h3>1. La mise en place du sexe biologique (4 étapes)</h3>
<ol><li><b>Sexe génétique</b> (fécondation) : 46,XX ou 46,XY. Le chromosome Y porte le gène <b>SRY</b>.</li>
<li><b>Sexe gonadique</b> (6e-8e semaine) : la gonade d'abord indifférenciée devient un <b>testicule</b> si SRY s'exprime, sinon un <b>ovaire</b>.</li>
<li><b>Sexe phénotypique</b> (9e-18e semaine) : les testicules fœtaux sécrètent la <b>testostérone</b> (développe les canaux de Wolff en voies génitales masculines) et l'<b>AMH</b> (fait régresser les canaux de Müller). Sans ces hormones (XX), les canaux de Müller deviennent trompes, utérus et vagin.</li>
<li><b>Puberté</b> : forte hausse des hormones sexuelles → caractères sexuels secondaires, production de gamètes, cycles chez la femme.</li></ol>
<p><b>Variations du développement sexuel</b> (personnes intersexes) : chromosomiques (Klinefelter XXY, Turner X0), hormonales, ou insensibilité aux androgènes (XY mais tissus insensibles à la testostérone).</p>
<h3>2. La régulation hormonale</h3>
${B('prop', 'L\'<b>hypothalamus</b> libère la <b>GnRH</b> de façon pulsatile → l\'<b>hypophyse</b> sécrète <b>LH</b> et <b>FSH</b> → elles stimulent les <b>gonades</b> → les hormones sexuelles exercent un <b>rétrocontrôle</b> sur le complexe hypothalamo-hypophysaire.<br><b>Rétrocontrôle négatif</b> : une hausse de l\'hormone fait baisser la sécrétion du régulateur. <b>Positif</b> : une hausse la fait augmenter.')}
<ul><li><b>Chez l'homme (continu)</b> : la LH stimule les cellules de Leydig qui produisent la testostérone ; FSH + testostérone → production continue de spermatozoïdes. Rétrocontrôle <b>négatif permanent</b> → taux stable.</li>
<li><b>Chez la femme (cycle de 28 jours)</b> :
<ul><li><b>Phase folliculaire</b> (J1-J13) : la FSH fait grandir un follicule qui sécrète des œstrogènes ; rétrocontrôle négatif ; l'endomètre s'épaissit.</li>
<li><b>Ovulation</b> (J14) : beaucoup d'œstrogènes → le rétrocontrôle devient <b>positif</b> → <b>pic de LH</b> → ovulation. La glaire cervicale devient perméable.</li>
<li><b>Phase lutéale</b> (J15-J28) : le follicule devient le <b>corps jaune</b> (œstrogènes + <b>progestérone</b>). Sans fécondation il régresse, les hormones chutent → <b>règles</b>.</li></ul></li></ul>
<h3>3. Maîtriser la procréation</h3>
<ul><li><b>Contraceptifs barrières</b> : préservatifs masculin et féminin (<b>seuls à protéger aussi des IST</b>), diaphragme, DIU au cuivre.</li>
<li><b>Contraceptifs hormonaux</b> : pilules, implant, patch, anneau, DIU hormonal. Les hormones de synthèse exercent un <b>rétrocontrôle négatif</b> permanent → pas de pic de LH, <b>pas d'ovulation</b> ; elles épaississent aussi la glaire et limitent le développement de l'endomètre.</li>
<li><b>Contraception d'urgence</b> (jusqu'à 3 à 5 jours selon la molécule) : retarde l'ovulation. <b>IVG</b> médicamenteuse ou instrumentale.</li>
<li><b>AMP</b> (aide médicale à la procréation) en cas d'infertilité : insémination artificielle, <b>FIVETE</b> (fécondation in vitro puis transfert d'embryon), <b>ICSI</b> (un spermatozoïde injecté dans l'ovocyte).</li></ul>
<h3>4. Les IST</h3>
<p>Le vagin a un microbiote protecteur (bactéries lactiques, pH acide). Les IST (bactéries, virus, parasites) se transmettent lors des rapports sexuels, parfois par le sang ou de la mère à l'enfant. Certaines se soignent (chlamydiose, gonorrhée, syphilis), d'autres non (VIH, herpès) ; des vaccins existent (hépatite B, papillomavirus HPV). <b>Préservatif</b> et <b>dépistage</b> (gratuit sans ordonnance pour plusieurs IST avant 26 ans) sont indispensables.</p>
<h3>5. Cerveau, plaisir et identité</h3>
<ul><li>Le plaisir active le <b>circuit de la récompense</b> : des neurones de l'<b>aire tegmentale ventrale</b> libèrent de la <b>dopamine</b> dans le noyau accumbens et le cortex préfrontal. Chez l'humain, les facteurs affectifs, cognitifs (consentement) et culturels comptent beaucoup.</li>
<li><b>Sexe biologique</b> : chromosomes, gonades, hormones, anatomie. <b>Identité de genre</b> : sentiment intime d'être un homme, une femme ou ni l'un ni l'autre (cisgenre si elle correspond au sexe assigné, transgenre sinon). <b>Expression de genre</b> : manière de l'exprimer. <b>Orientation sexuelle</b> : attirance envers autrui.</li></ul>`,
    cards: [
      ['Hormone', 'Substance libérée dans le sang qui agit sur des cellules cibles à récepteurs'],
      ['Gène SRY', 'Sur le chromosome Y : oriente la gonade vers un testicule'],
      ['Rôle de l\'AMH', 'Fait régresser les canaux de Müller chez le fœtus XY'],
      ['Les 4 étapes du sexe biologique', 'Génétique, gonadique, phénotypique, puberté'],
      ['Axe de régulation', 'Hypothalamus (GnRH) → hypophyse (LH, FSH) → gonades → rétrocontrôle'],
      ['Rétrocontrôle négatif', 'Une hausse de l\'hormone fait baisser la sécrétion du régulateur'],
      ['Déclenchement de l\'ovulation', 'Beaucoup d\'œstrogènes → rétrocontrôle positif → pic de LH'],
      ['Corps jaune', 'Follicule après l\'ovulation : sécrète œstrogènes et progestérone'],
      ['Action de la pilule', 'Rétrocontrôle négatif permanent : pas de pic de LH, pas d\'ovulation'],
      ['Seul contraceptif qui protège des IST', 'Le préservatif'],
      ['Circuit de la récompense', 'Neurones de l\'aire tegmentale ventrale qui libèrent de la dopamine'],
      ['Identité de genre', 'Sentiment intime d\'être un homme, une femme, ou en dehors de cette binarité'],
    ],
    qcm: [
      { q: 'Le gène SRY se trouve sur :', o: ['le chromosome Y', 'le chromosome X', 'tous les chromosomes', 'l\'ADN des mitochondries'], a: 0, e: 'Il oriente la gonade vers un testicule.' },
      { q: 'Sans gène SRY fonctionnel, la gonade devient :', o: ['un ovaire', 'un testicule', 'un utérus', 'rien'], a: 0, e: 'C\'est le sexe gonadique (6e-8e semaine).' },
      { q: 'L\'AMH sécrétée par le testicule fœtal :', o: ['fait régresser les canaux de Müller', 'développe l\'utérus', 'déclenche l\'ovulation', 'produit des ovocytes'], a: 0, e: 'La testostérone, elle, développe les canaux de Wolff.' },
      { q: 'Quelle glande sécrète la LH et la FSH ?', o: ['L\'hypophyse', 'L\'hypothalamus', 'L\'ovaire', 'Le testicule'], a: 0, e: 'Sous l\'action de la GnRH de l\'hypothalamus.' },
      { q: 'L\'ovulation est déclenchée par :', o: ['un pic de LH', 'une chute de FSH', 'la progestérone seule', 'les règles'], a: 0, e: 'Dû au rétrocontrôle positif des œstrogènes à forte dose.' },
      { q: 'Un rétrocontrôle négatif signifie :', o: ['une hausse de l\'hormone fait baisser la sécrétion du régulateur', 'une hausse entraîne une hausse', 'l\'hormone n\'a aucun effet', 'le cycle s\'arrête'], a: 0, e: 'Il maintient un taux stable (ex : testostérone).' },
      { q: 'Après l\'ovulation, le follicule devient :', o: ['le corps jaune', 'l\'endomètre', 'un ovocyte', 'le placenta'], a: 0, e: 'Il sécrète œstrogènes et progestérone.' },
      { q: 'La pilule combinée empêche la grossesse surtout en :', o: ['bloquant l\'ovulation par rétrocontrôle négatif', 'tuant les spermatozoïdes', 'protégeant des IST', 'provoquant les règles'], a: 0, e: 'Plus de pic de LH, glaire épaissie, endomètre peu développé.' },
      { q: 'Le seul moyen de contraception qui protège aussi des IST :', o: ['le préservatif', 'la pilule', 'l\'implant', 'le DIU hormonal'], a: 0, e: 'Masculin ou féminin.' },
      { q: 'La FIVETE consiste à :', o: ['féconder in vitro puis transférer l\'embryon dans l\'utérus', 'bloquer l\'ovulation', 'vacciner contre le HPV', 'retirer le corps jaune'], a: 0, e: 'L\'ICSI injecte en plus un spermatozoïde dans l\'ovocyte.' },
      { q: 'Le neuromédiateur clé du circuit de la récompense est :', o: ['la dopamine', 'la testostérone', 'la FSH', 'l\'AMH'], a: 0, e: 'Libéré par les neurones de l\'aire tegmentale ventrale.' },
      { q: 'L\'identité de genre est :', o: ['le sentiment intime d\'être un homme, une femme ou autre', 'le caryotype', 'l\'attirance envers autrui', 'la façon de s\'habiller'], a: 0, e: 'L\'attirance = orientation sexuelle ; l\'apparence = expression de genre.' },
    ],
  },
  {
    id: 'svt-methode', short: 'Méthode SVT', icon: 'Mt', color: '',
    title: 'Méthode : analyser des documents pour résoudre une problématique',
    html: `
<h3>1. Poser la question</h3>
<ul><li>En haut de la copie : la <b>problématique</b> (ou « Montrons que… ») avec une ou plusieurs <b>hypothèses</b> (H1, H2) à valider ou invalider.</li>
<li>Pas de « le doc. 1 nous indique… » : on écrit le <b>statut</b> du document, à quoi il sert (« Doc. 2 : teste H1 »).</li></ul>
<h3>2. Définitions</h3>
<table class="tbl"><tr><th>Mot</th><th>Sens</th></tr>
<tr><td>Fait</td><td>observation ou mesure vérifiable et reproductible</td></tr>
<tr><td>Hypothèse</td><td>explication proposée, testable</td></tr>
<tr><td>Argument</td><td>fait + « donc » + conclusion partielle</td></tr>
<tr><td>Preuve</td><td>faits convergents qui rendent une hypothèse solide (toujours provisoire)</td></tr></table>
<h3>3. Exploiter un indice, en une phrase</h3>
${B('prop', '<b>Statut → Constat chiffré → Interprétation → Lien avec un autre document.</b><br>Ex : « Le doc. 2 teste H1 : le lot éclairé mesure 12 cm contre 4 cm à l\'obscurité (× 3), donc la lumière accélère la croissance, ce que confirme le doc. 3 à l\'échelle cellulaire. »')}
${B('warn', '<b>Erreurs classiques</b> : décrire sans chiffrer, paraphraser, interpréter sans constat, conclure avec un seul document, confondre <b>corrélation</b> et <b>cause</b>, ignorer un document qui contredit l\'hypothèse.')}
<p><b>Règle des deux expériences</b> : elles ne sont comparables que si <b>un seul facteur change</b> (le lot témoin sert de référence).</p>
<h3>4. Chiffrer un écart</h3>
<table class="tbl"><tr><th>Je veux dire</th><th>Calcul</th><th>Ex : 4 → 12</th></tr>
<tr><td>une différence</td><td>V<sub>f</sub> − V<sub>i</sub></td><td>+8</td></tr>
<tr><td>une comparaison</td><td>V₂ ÷ V₁</td><td>× 3</td></tr>
<tr><td>une variation relative</td><td>(V<sub>f</sub> − V<sub>i</sub>) ÷ V<sub>i</sub> × 100</td><td>+200 %</td></tr>
<tr><td>une part du total</td><td>partie ÷ total × 100</td><td>3 sur 12 = 25 %</td></tr></table>
<p>Un écart n'est <b>significatif</b> que s'il dépasse nettement l'incertitude de mesure (repère : ≥ 2 × l'incertitude). Sinon : « on ne peut pas conclure ».</p>
<h3>5. Le compte rendu</h3>
<ul><li><b>Introduction</b> : accroche, mots-clés définis, <b>problématique soulignée</b>, annonce du plan.</li>
<li><b>Développement</b> : plan apparent, un paragraphe = une idée = un argument + un exemple tiré des documents (numéros visibles).</li>
<li><b>Conclusion</b> : réponse à la problématique, idéalement avec un <b>schéma-bilan</b>.</li>
<li>Critères : pertinence, cohérence, concision, clarté, complétude, rigueur.</li></ul>`,
    cards: [
      ['Fait', 'Observation ou mesure vérifiable et reproductible'],
      ['Hypothèse', 'Explication proposée et testable'],
      ['Argument', 'Fait + « donc » + conclusion partielle'],
      ['Les 4 temps d\'un indice', 'Statut → constat chiffré → interprétation → lien avec un autre doc'],
      ['Règle des deux expériences', 'Comparables seulement si un seul facteur change'],
      ['Variation relative', '(Vf − Vi) ÷ Vi × 100'],
      ['Écart significatif', 'Nettement plus grand que l\'incertitude (≥ 2 ×)'],
    ],
    qcm: [
      { q: 'Une valeur passe de 4 à 12. La variation relative est :', o: ['+200 %', '+8 %', '× 3 %', '+300 %'], a: 0, e: '(12 − 4) ÷ 4 × 100 = 200 %.' },
      { q: 'Deux expériences sont comparables si :', o: ['un seul facteur change', 'tous les facteurs changent', 'elles ont le même résultat', 'elles sont faites le même jour'], a: 0, e: 'Sinon on ne sait pas quel facteur a causé la différence.' },
      { q: 'Un argument, c\'est :', o: ['un fait + « donc » + une conclusion partielle', 'une opinion', 'une hypothèse', 'une citation du cours'], a: 0, e: 'On fait parler les indices.' },
      { q: '12,0 g et 12,1 g mesurés avec une balance à ± 0,1 g :', o: ['écart non significatif', 'écart très significatif', 'la balance est cassée', 'on doit conclure à un effet'], a: 0, e: 'L\'écart est égal à l\'incertitude.' },
      { q: 'Quelle est une erreur classique ?', o: ['Confondre corrélation et cause', 'Chiffrer ses constats', 'Relier deux documents', 'Écrire la problématique'], a: 0, e: 'Deux choses qui varient ensemble ne sont pas forcément liées par une cause.' },
      { q: 'Dans le compte rendu, la problématique se place :', o: ['dans l\'introduction, soulignée', 'à la fin', 'nulle part', 'dans chaque paragraphe'], a: 0, e: 'Avec l\'accroche, les mots-clés et l\'annonce du plan.' },
    ],
  },
];

const SUBJECTS = [
  { id: 'maths', name: 'Maths', icon: 'sigma', color: '#4F46E5', special: true },
  { id: 'fr', name: 'Français', icon: 'book', color: '#B4533A', chapters: FR_CH },
  { id: 'hg', name: 'Histoire-Géo', icon: 'globe', color: '#8A6A1C', chapters: HG_CH },
  { id: 'pc', name: 'Physique-Chimie', icon: 'flask', color: '#1F7A8C', chapters: PC_CH },
  { id: 'ses', name: 'SES', icon: 'chart', color: '#2F7D4F', chapters: SES_CH },
  { id: 'snt', name: 'SNT', icon: 'monitor', color: '#3B5BA9', chapters: SNT_CH },
  { id: 'svt', name: 'SVT', icon: 'leaf', color: '#4D7C2A', chapters: SVT_CH },
  { id: 'emc', name: 'EMC', icon: 'scale', color: '#5F6B7A', chapters: [] },
  { id: 'en', name: 'Anglais', icon: 'lang', color: '#2F5D9E', chapters: [] },
  { id: 'es', name: 'Espagnol', icon: 'lang', color: '#B23A48', chapters: [] },
];
const SUBJ_CHAPTERS = SUBJECTS.flatMap(s => (s.chapters || []).map(c => Object.assign(c, { subj: s.id, color: s.color })));
CHAPTERS.forEach(c => { c.color = SUBJECTS[0].color; });
