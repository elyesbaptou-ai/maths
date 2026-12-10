// Exercices de pratique (hors QCM) par chapitre.
// q : consigne ; r : corrigé ; k (facultatif) : réponses courtes acceptées, corrigées automatiquement.
// Sans k, l'élève rédige puis compare au corrigé et s'auto-évalue.
const EXOS = {
  // ---------- Français ----------
  'fr-belami': [
    { q: "Rédige un paragraphe argumenté (idée, exemple, bilan) : en quoi Georges Duroy est-il un arriviste ?", r: "Idée : Duroy est prêt à tout pour réussir socialement.<br>Exemple : il ne sait pas écrire mais devient journaliste grâce à Madeleine Forestier, puis se sert des femmes (Mme de Marelle, Madeleine, Mme Walter, Suzanne) comme d’échelons pour monter.<br>Bilan : Maupassant fait de lui le symbole d’une société où l’on réussit par la séduction et le manque de scrupules, non par le mérite." },
    { q: "Quel est le mouvement littéraire de Maupassant ?", k: ["réalisme", "le réalisme", "naturalisme", "réalisme naturalisme"], r: "Le <b>réalisme</b> (proche du naturalisme) : peindre la société telle qu’elle est." },
    { q: "Explique le titre « Bel-Ami » en deux ou trois phrases.", r: "C’est le surnom donné à Duroy par la petite Laurine de Marelle, puis repris par les femmes qu’il séduit. Il résume son arme principale : sa beauté et son charme. Le titre est ironique : Duroy n’est l’ami de personne, il utilise tout le monde." },
  ],
  'fr-grumberg': [
    { q: "Pourquoi Grumberg choisit-il la forme du conte pour parler de la Shoah ? Rédige 4 à 5 lignes.", r: "Le conte (« Il était une fois… », personnages sans nom : la pauvre bûcheronne, le pauvre bûcheron) met à distance une violence presque indicible et la rend lisible pour tous. Il rend l’histoire universelle. Le narrateur intervient pourtant pour rappeler que tout cela a vraiment eu lieu : le conte ne sert pas à embellir mais à transmettre la mémoire." },
    { q: "Qu’est-ce que « la plus précieuse des marchandises » ?", k: ["le bebe", "la petite fille", "l enfant", "le bébé", "un bébé"], r: "Le <b>bébé</b> (la petite fille) jeté du train par son père et recueilli par la bûcheronne." },
    { q: "Rédige un paragraphe : quel personnage change le plus au cours du récit ? Justifie.", r: "Le pauvre bûcheron : d’abord hostile aux « sans-cœur » et à l’enfant, il finit par l’aimer et se sacrifier pour la protéger. Ce retournement montre que l’humanité peut l’emporter sur les préjugés, ce qui fait réfléchir le lecteur." },
  ],
  'fr-khadra': [
    { q: "Présente le roman en 3 lignes : auteur, lieu, personnage principal, thème.", r: "<i>Dieu n’habite pas La Havane</i> (2016) de Yasmina Khadra se passe à Cuba, à la fin de l’ère Castro. Dom Fuego, chanteur de rumba vieillissant, perd son travail quand le cabaret est privatisé. Le roman parle de musique, de vieillesse, d’amour et de liberté." },
    { q: "En dissertation, Dom Fuego peut illustrer quel type de héros ?", r: "Un héros en crise qui fait réfléchir sur l’homme, et un héros qui <b>réussit</b> : il finit par faire le deuil de sa vie passée et de sa dernière histoire d’amour." },
  ],
  'fr-alamo': [
    { q: "Qui est le narrateur de Fort Alamo et quelle est sa situation ?", r: "Cyril, professeur d’histoire, déprimé, qui vient de perdre sa mère et doit vider la maison de son enfance avec son frère Laurent, à l’approche de Noël." },
    { q: "Rédige un paragraphe : comment Fabcaro fait-il rire avec un sujet grave ?", r: "Idée : le roman mêle comique de l’absurde et mélancolie.<br>Exemple : Cyril croit avoir le « pouvoir » de faire mourir les gens qui l’agacent, depuis la mort d’un homme qui lui avait grillé la priorité au supermarché ; cette idée absurde est racontée avec sérieux et autodérision.<br>Bilan : le rire permet d’aborder le deuil et la culpabilité sans pathos." },
  ],
  'fr-nommur': [
    { q: "Qui est André Chaix et pourquoi Hervé Le Tellier enquête-t-il sur lui ?", r: "Un jeune résistant tué en 1944, dont le nom est gravé sur un mur près de la maison de Le Tellier dans la Drôme. L’auteur veut savoir qui était ce garçon et reconstituer son histoire pour lui rendre une existence." },
    { q: "Rédige un paragraphe : en quoi ce livre est-il un récit de mémoire ?", r: "Idée : Le Tellier lutte contre l’oubli.<br>Exemple : il part d’un simple nom sur un mur, interroge des archives et des témoins, et assume les zones d’ombre.<br>Bilan : le livre montre que la mémoire est un travail, et fait réfléchir sur l’engagement et l’obéissance (il évoque l’expérience de Milgram)." },
  ],
  'fr-manche': [
    { q: "Présente le narrateur de La Manche et sa situation.", r: "Un jeune homme sans domicile qui fait la manche dans le 5e arrondissement de Paris. Il raconte sa vie dans la rue et ses rencontres (Philippe, Moussa, Tamás, Élise)." },
    { q: "En dissertation, pourquoi ce narrateur est-il un exemple de héros qui échoue ? Rédige 3 lignes.", r: "Il ne parvient pas à sortir de la rue et commet l’irréparable à la fin du récit. Son échec reste pourtant intéressant : il fait réfléchir le lecteur sur la société, l’indifférence et l’exclusion." },
  ],
  'fr-roman': [
    { q: "Définis « incipit » et « in medias res ».", r: "Incipit : le début d’un roman. In medias res : le récit commence au milieu de l’action, sans présentation." },
    { q: "Quel genre est Candide de Voltaire ?", k: ["conte philosophique", "un conte philosophique"], r: "Un <b>conte philosophique</b> (siècle des Lumières)." },
    { q: "En 3 lignes : comment le roman peut-il dénoncer l’histoire ? Donne un exemple.", r: "Le roman met des personnages face aux événements pour en montrer la violence. Ex. : dans <i>Candide</i>, l’épisode du « nègre de Surinam » dénonce l’esclavage en montrant la souffrance d’un esclave mutilé." },
  ],
  'fr-langue': [
    { q: "Décompose « incontestablement » : préfixe, radical, suffixe(s).", r: "in- (préfixe) / contest (radical) / -able-ment (suffixes)." },
    { q: "« Il pleuvait, nous sommes rentrés. » Comment sont reliées les propositions ?", k: ["juxtaposition", "juxtaposees", "par juxtaposition"], r: "Par <b>juxtaposition</b> (une virgule, pas de mot de liaison)." },
    { q: "Transforme au discours indirect : Il dit : « Je partirai demain. »", r: "Il dit qu’il partirait le lendemain. (Changement de personne, de temps et d’indicateur de temps.)" },
  ],
  'fr-figures': [
    { q: "Identifie la figure : « Cette obscure clarté qui tombe des étoiles ».", k: ["oxymore", "un oxymore"], r: "<b>Oxymore</b> : deux mots de sens contraire collés." },
    { q: "Identifie la figure : « Va, je ne te hais point ».", k: ["litote", "une litote"], r: "<b>Litote</b> : dire moins pour suggérer plus (je t’aime)." },
    { q: "Identifie la figure et son effet : « Je me meurs, je suis mort, je suis enterré ».", r: "<b>Gradation</b> : termes d’intensité croissante qui exagèrent le désespoir, effet comique (Molière, <i>L’Avare</i>)." },
    { q: "Invente une métaphore et une comparaison sur la mer.", r: "Exemples : métaphore « La mer est un miroir d’argent » ; comparaison « La mer brillait comme un miroir ». La comparaison a un outil (comme), pas la métaphore." },
  ],
  'fr-methode': [
    { q: "Écris un trio d’analyse sur : « Il marchait, superbe, dans la rue, comme s’il eût été le maître du monde » (Bel-Ami).", r: "Citation : « comme s’il eût été le maître du monde ». Procédé : comparaison hyperbolique. Interprétation : elle souligne l’orgueil et l’ambition démesurée de Duroy, qui se rêve déjà puissant." },
    { q: "Donne les 4 étapes de l’introduction d’un commentaire.", r: "Accroche, présentation du texte, problématique, annonce du plan." },
  ],
  'fr-dissert': [
    { q: "Sujet : « Un roman doit-il nous montrer des personnages exemplaires ? » Quel plan choisis-tu et pourquoi ? Propose les trois parties.", r: "Plan <b>dialectique</b> (on peut répondre oui ou non).<br>I. Oui, des personnages exemplaires servent de modèle (le bûcheron qui protège l’enfant dans Grumberg).<br>II. Non, les personnages ambigus ou négatifs intéressent aussi (Duroy, arriviste qui réussit).<br>III. Exemplaire ou non, le personnage vaut par ce qu’il nous fait comprendre de l’homme et de la société (le jeune SDF de La Manche)." },
    { q: "Rédige une introduction complète pour : « Attendez-vous des héros de roman qu’ils réussissent ? »", r: "Amorce : on associe souvent le héros à la victoire. Reprise du sujet : on peut alors se demander si nous attendons des héros de roman qu’ils réussissent, c’est-à-dire qu’ils obtiennent ce qu’ils cherchent. Problématique : un personnage doit-il réussir pour nous intéresser ? Annonce : nous verrons d’abord les héros qui réussissent, puis ceux qui échouent, enfin pourquoi, réussite ou échec, ils restent intéressants." },
    { q: "Rédige un paragraphe (idée, exemple, bilan) pour la partie « Les héros qui échouent ».", r: "Idée : certains héros échouent mais nous touchent d’autant plus.<br>Exemple : André Chaix, dans <i>Le Nom sur le mur</i>, meurt en 1944 à vingt ans ; Hervé Le Tellier reconstitue sa vie et montre un jeune homme engagé que l’histoire a brisé.<br>Bilan : l’échec du personnage fait réfléchir sur le prix de l’engagement, ce qui prouve qu’un héros n’a pas besoin de réussir pour retenir notre intérêt." },
  ],
  'fr-oral': [
    { q: "Écris trois accroches différentes pour un oral sur un livre du prix LDM (une question, un chiffre, une anecdote).", r: "Question : « Que feriez-vous si vous pensiez pouvoir faire mourir quelqu’un rien qu’en le détestant ? » (Fort Alamo)<br>Chiffre / fait : « Chaque hiver, des milliers de personnes dorment dans la rue en France. » (La Manche)<br>Anecdote : « Sur un mur de la Drôme, un nom gravé a suffi à lancer une enquête de plusieurs années. » (Le Nom sur le mur)" },
    { q: "Réécris cette phrase d’oral pour la rendre éloquente : « Le livre il est bien parce que y a des trucs tristes et des trucs drôles. »", r: "Exemple : « Ce roman m’a marqué parce qu’il nous fait passer, en une seule page, du rire aux larmes. » (Registre soutenu, antithèse rire / larmes.)" },
    { q: "Écris une phrase avec une concession puis une réfutation sur : « Les réseaux sociaux sont dangereux ».", r: "« Certes, les réseaux sociaux exposent au harcèlement et à la désinformation, mais ils permettent aussi de s’informer, de créer des liens et de défendre des causes. »" },
    { q: "Utilise une anaphore et un rythme ternaire dans une phrase de conclusion d’oral.", r: "« Lire, c’est voyager ; lire, c’est comprendre ; lire, c’est devenir libre. »" },
  ],
  // ---------- Histoire-Géo ----------
  'hg-period': [
    { q: "Pourquoi dit-on que les noms des périodes sont des constructions des historiens ? Donne l’exemple de la Belle Époque.", r: "Les noms des périodes sont donnés après coup par les historiens. Ex : la « Belle Époque » (1900-1914) est une expression née après la Première Guerre mondiale : les Français ont compris a posteriori qu’ils avaient vécu une période favorable." },
    { q: "Cite les 4 grandes périodes de l’histoire avec leur date de début.", r: "Antiquité (invention de l’écriture, vers 3500 av. J.-C.), Moyen Âge (476), époque moderne (1492), époque contemporaine (1789)." },
    { q: "En quel siècle est l’année 1789 ?", k: ["xviiie", "18e", "xviii", "18eme", "xviiie siecle", "18e siecle"], r: "Le <b>XVIIIe siècle</b> (1701-1800)." },
    { q: "Pourquoi les historiens découpent-ils le temps en périodes ? Pourquoi ce découpage n’est-il pas universel ?", r: "Pour se repérer et donner du sens aux évolutions. Mais il est construit à partir de l’histoire européenne : la Chine, par exemple, se découpe en dynasties (221 av. J.-C. premier empereur, 1911 République)." },
  ],
  'hg-athenes': [
    { q: "Qu’est-ce que l’ostracisme ?", k: ["bannir", "bannissement"], r: "Un vote de l’Ecclésia qui permet de <b>bannir</b> un citoyen jugé dangereux pour la démocratie." },
    { q: "Définis isonomie, Ecclésia, Boulè, Héliée.", r: "Isonomie : égalité des citoyens devant la loi. Ecclésia : assemblée des citoyens qui vote les lois. Boulè : conseil de 500 citoyens tirés au sort qui prépare les lois. Héliée : tribunal populaire." },
    { q: "Question problématisée (5-6 lignes) : la démocratie athénienne est-elle vraiment démocratique ?", r: "Oui pour les citoyens : isonomie, vote à l’Ecclésia, tirage au sort, misthos qui permet aux pauvres de participer. Mais c’est une démocratie limitée : femmes, esclaves et métèques sont exclus, soit une minorité de la population. Elle est aussi impérialiste : Athènes domine la ligue de Délos et prélève un tribut (phoros) sur ses alliés." },
  ],
  'hg-rome': [
    { q: "Explique en 4 lignes pourquoi la République romaine disparaît au Ier siècle av. J.-C.", r: "Les conquêtes rendent l’immense territoire difficile à gouverner pour un régime fait pour une cité. Elles enrichissent des généraux qui se disputent le pouvoir, comme Marc Antoine et Octave. En 31 av. J.-C., Octave gagne à Actium et devient seul maître de Rome ; en 27 av. J.-C., il fonde le Principat." },
    { q: "Comment Auguste laisse-t-il croire que la République n’a pas disparu ?", r: "Il garde le Sénat et la formule SPQR, se fait appeler Princeps (premier des citoyens) et se présente comme le restaurateur de la paix et de la République, tout en concentrant tous les pouvoirs et en prenant le titre divin d’Augustus." },
    { q: "Que se passe-t-il le 16 janvier 27 av. J.-C. ?", r: "Octave reçoit le titre d’Auguste : c’est le début de l’Empire." },
    { q: "Explique en 3 lignes comment Rome intègre les peuples conquis.", r: "Par la romanisation (villes, routes, langue latine, culte impérial) et par l’extension de la citoyenneté, jusqu’à l’édit de Caracalla (212) qui l’accorde à tous les hommes libres de l’Empire." },
    { q: "En quelle année Théodose fait-il du christianisme la religion officielle ?", k: ["392"], r: "<b>392</b>." },
  ],
  'hg-medit': [
    { q: "Montre en un paragraphe que la Méditerranée est un carrefour commercial aux XIIe-XIIIe siècles.", r: "À partir du XIe siècle, Venise, Gênes et Pise dominent le commerce : elles signent des accords avec les Byzantins et les musulmans et créent des comptoirs (Constantinople, Alexandrie, Tunis, Acre, Antioche). Elles importent épices, soie et pierres précieuses, transportées en convois, puis revendues aux foires de Champagne et dans les villes du Rhin. La Méditerranée relie ainsi l’Europe, l’Asie et l’Afrique." },
    { q: "Décris la chapelle palatine de Palerme et explique pourquoi c’est un exemple de syncrétisme.", r: "Elle mêle un plan en croix (chrétien latin), des mosaïques dorées (byzantines) et des décors géométriques en marbre (musulmans) : trois cultures fusionnent dans un même monument, c’est le syncrétisme de la Sicile normande." },
    { q: "Place dans l’ordre : prise de Jérusalem, appel de Clermont, sac de Constantinople, Saladin reprend Jérusalem. Donne les dates.", r: "Appel de Clermont (1095), prise de Jérusalem (1099), Saladin reprend Jérusalem (1187), sac de Constantinople (1204)." },
    { q: "Montre en 4 lignes que la Méditerranée médiévale est aussi un lieu d’échanges.", r: "Malgré les conflits (croisades, Reconquista), les civilisations échangent : commerce (Venise, Gênes), traductions de textes grecs et arabes à Tolède et Palerme, syncrétisme artistique comme la chapelle palatine de Palerme." },
  ],
  'hg-risques': [
    { q: "Distingue volcan explosif et volcan effusif avec un exemple pour chacun.", r: "Explosif : explosions violentes, le plus dangereux (mont Saint Helens, États-Unis). Effusif : coulées de lave, généralement moins dangereux (Piton de la Fournaise, La Réunion)." },
    { q: "Montre que la gestion du risque sur le long terme est difficile (changement climatique).", r: "Le changement climatique multiplie canicules, incendies et montée des eaux. Les COP fixent des objectifs et la transition environnementale cherche à réduire les gaz à effet de serre, mais les intérêts divergent : en 2017, Donald Trump annonce le retrait des États-Unis de l’accord de Paris." },
    { q: "Définis aléa, enjeux, vulnérabilité et risque.", r: "Aléa : phénomène dangereux possible. Enjeux : personnes et biens menacés. Vulnérabilité : fragilité face à l’aléa. Risque = aléa × vulnérabilité." },
    { q: "Pourquoi un même séisme fait-il plus de victimes dans un pays pauvre ? Rédige 4 lignes.", r: "Les pays pauvres (IDH faible) sont plus vulnérables : constructions non parasismiques, moins de prévision et de prévention, secours moins efficaces, faible résilience. Les pays riches ont des normes, de l’information et des moyens pour se relever." },
    { q: "Différence entre prévision et prévention ?", r: "Prévision : détecter et annoncer l’aléa. Prévention : informer la population et réduire l’exposition." },
  ],
  'hg-energie': [
    { q: "Rédige un paragraphe : la transition énergétique est-elle réussie ?", r: "Elle est engagée mais incomplète. La part du pétrole baisse (41 % en 1965, 31 % en 2016) et les renouvelables progressent fortement (production ×100 entre 2000 et 2018), grâce aux aides publiques. Mais les volumes de fossiles consommés augmentent encore, le gaz de schiste se développe, les renouvelables ne couvrent que 15 % des besoins en 2020 et les engagements de la COP26 sont insuffisants pour limiter le réchauffement à +1,5 °C." },
    { q: "Quelle part des besoins énergétiques mondiaux les renouvelables couvrent-elles en 2020 ?", k: ["15", "15 %", "15%"], r: "Environ <b>15 %</b>." },
    { q: "Donne la problématique du chapitre sur les ressources énergétiques.", r: "Comment répondre aux besoins énergétiques croissants des sociétés humaines sans pour autant nuire à l’environnement ?" },
    { q: "Que signifie OPEP ?", k: ["organisation des pays exportateurs de petrole", "organisation des pays exportateurs de pétrole"], r: "Organisation des pays exportateurs de pétrole." },
    { q: "Par combien la demande énergétique a-t-elle été multipliée entre 1970 et 2017 ?", k: ["3", "x3", "×3", "trois", "par 3"], r: "Par 3 environ (de 5 à 13 milliards de tonnes équivalent pétrole)." },
    { q: "Rédige un paragraphe : montre que l’accès à l’énergie est un reflet du développement.", r: "L’accès à l’énergie dépend du niveau de développement. Dans les pays du Nord (Amérique, Europe, Russie, Océanie), à IDH élevé, plus de 80 % de la population a accès à l’électricité. À l’inverse, en Afrique subsaharienne et en Asie du Sud, où l’IDH est moyen ou faible, une grande partie de la population n’y a pas accès. Plus un pays est développé, plus il a les moyens financiers et les infrastructures pour fournir de l’énergie à sa population." },
    { q: "Présente les trois types de tensions liées à l’énergie, avec un exemple pour chacune.", r: "Économiques : prix instables (pétrole ×5 depuis 1971), rôle de l’OPEP, inflation (carburants à plus de 2 €/L en France en 2022).<br>Géopolitiques : rivalités dans l’Arctique, au Moyen-Orient, en mer de Chine ; concurrence pour les licences d’exploitation.<br>Environnementales : émissions de CO₂ et réchauffement ; désaccords entre États sur l’objectif de +1,5 °C (COP26, Glasgow 2021)." },
  ],
  'hg-methodes': [
    { q: "Que signifie TOLE pour un croquis ?", r: "Titre, Orientation, Légende, Échelle." },
    { q: "Présente ce document en une phrase : un extrait de discours de Périclès rapporté par Thucydide, Ve siècle av. J.-C.", r: "Ce document est un extrait de discours de Périclès, stratège athénien, rapporté par l’historien Thucydide au Ve siècle av. J.-C. ; il fait l’éloge de la démocratie athénienne." },
  ],
  // ---------- Physique-Chimie ----------
  'pc-dst': [
    { q: "On dissout 12,5 g de sucre pour obtenir 250 mL de solution. Calcule Cm en g/L.", k: ["50", "50 g/l", "50g/l", "50 g.l-1"], r: "Cm = m / V = 12,5 / 0,250 = <b>50 g/L</b> (V converti en L)." },
    { q: "À partir d’une solution mère à 50 g/L, on veut 100 mL de solution fille à 5 g/L. Quel volume V0 de solution mère faut-il prélever (en mL) ?", k: ["10", "10 ml", "10ml"], r: "V0 = C1 × V1 / C0 = 5 × 100 / 50 = <b>10 mL</b>." },
    { q: "Quel est le facteur de dilution pour passer de 50 g/L à 5 g/L ?", k: ["10"], r: "F = C0 / C1 = 50 / 5 = <b>10</b>." },
    { q: "Convertis 0,79 g/mL en kg/m³.", k: ["790", "790 kg/m3", "790 kg/m³", "790 kg.m-3"], r: "1 g/mL = 1 000 kg/m³, donc 0,79 g/mL = <b>790 kg/m³</b>." },
    { q: "20,0 mL d’un liquide ont une masse de 18,4 g. Calcule sa masse volumique en g/mL.", k: ["0,92", "0.92", "0,92 g/ml", "0.92 g/ml"], r: "ρ = m / V = 18,4 / 20,0 = <b>0,92 g/mL</b>." },
    { q: "Sur un oscillogramme, 5 périodes durent 10 ms. Calcule la fréquence en Hz.", k: ["500", "500 hz", "500hz"], r: "T = 10 / 5 = 2 ms = 0,002 s ; f = 1 / T = <b>500 Hz</b>." },
    { q: "Un son a une fréquence de 25 kHz. Est-il audible par l’homme ?", k: ["non", "ultrason", "ultrasons", "non, ultrason", "non c'est un ultrason"], r: "Non : 25 kHz &gt; 20 kHz, c’est un <b>ultrason</b>." },
    { q: "Un randonneur entend l’écho de son cri 0,50 s après l’avoir poussé (v = 340 m/s). À quelle distance (en m) est la falaise ?", k: ["85", "85 m", "85m"], r: "Le son fait l’aller-retour : 2d = v × Δt = 340 × 0,50 = 170 m, donc d = <b>85 m</b>." },
    { q: "Quel test permet d’identifier le dioxyde de carbone ?", k: ["eau de chaux"], r: "L’<b>eau de chaux</b> se trouble." },
    { q: "Rédige le protocole pour préparer 100,0 mL d’une solution fille 10 fois moins concentrée que la solution mère, en nommant la verrerie.", r: "V0 = V1 / F = 100,0 / 10 = 10,0 mL. Prélever 10,0 mL de solution mère avec une <b>pipette jaugée</b> de 10,0 mL et une propipette ; les verser dans une <b>fiole jaugée</b> de 100,0 mL ; compléter avec de l’eau distillée jusqu’au <b>trait de jauge</b> ; boucher et retourner pour homogénéiser." },
    { q: "Rédige le protocole pour préparer 250,0 mL d’une solution de sulfate de cuivre à 8,0 g/L par dissolution.", r: "m = Cm × V = 8,0 × 0,2500 = 2,0 g. Peser 2,0 g de soluté sur une <b>balance</b> (coupelle, spatule) ; les introduire dans une <b>fiole jaugée</b> de 250,0 mL avec un entonnoir, rincer ; remplir aux 3/4 d’eau distillée et agiter jusqu’à dissolution ; compléter jusqu’au <b>trait de jauge</b> ; boucher et homogénéiser." },
    { q: "Explique la différence entre la masse volumique d’une solution et sa concentration massique.", r: "La masse volumique ρ = m(solution) / V(solution) concerne toute la solution ; la concentration massique Cm = m(soluté) / V(solution) ne concerne que le soluté dissous. Ex : de l’eau sucrée peut avoir ρ ≈ 1 040 g/L mais Cm = 100 g/L." },
  ],
  'pc-mesure': [
    { q: "Combien de chiffres significatifs dans 0,0250 ?", k: ["3", "trois"], r: "<b>3</b> (les zéros de gauche ne comptent pas, le zéro final compte)." },
    { q: "On mesure x = 9,78 m/s² avec u(x) = 0,05 m/s². La valeur de référence est 9,81 m/s². La mesure est-elle compatible ?", r: "|9,78 − 9,81| = 0,03 ≤ 0,05 : <b>oui, compatible</b>." },
    { q: "Calcule 3,2 × 1,456 et donne le résultat avec le bon nombre de chiffres significatifs.", k: ["4,7", "4.7"], r: "3,2 × 1,456 = 4,6592 → <b>4,7</b> (2 c.s. comme 3,2)." },
  ],
  'pc-especes': [
    { q: "Comment met-on en évidence le dioxyde de carbone ?", r: "L’eau de chaux se trouble." },
    { q: "Un liquide a une masse de 39,5 g pour 50,0 mL. Calcule sa masse volumique en g/mL.", k: ["0,79", "0.79", "0,790", "0.790"], r: "ρ = m / V = 39,5 / 50,0 = <b>0,790 g/mL</b>." },
    { q: "Sur une chromatographie, l’espèce monte de 3,0 cm et l’éluant de 6,0 cm. Calcule Rf.", k: ["0,5", "0.5", "0,50", "0.50"], r: "Rf = 3,0 / 6,0 = <b>0,50</b>." },
  ],
  'pc-son': [
    { q: "Un son a une période T = 2,0 ms. Calcule sa fréquence en Hz.", k: ["500", "500 hz"], r: "f = 1 / T = 1 / 0,0020 = <b>500 Hz</b>." },
    { q: "Un écho revient 0,50 s après le cri. Quelle est la distance de l’obstacle ? (v = 340 m/s)", k: ["85", "85 m"], r: "D = v × Δt / 2 = 340 × 0,50 / 2 = <b>85 m</b>." },
    { q: "Explique pourquoi le son ne se propage pas dans le vide.", r: "Le son est une onde mécanique : il a besoin d’un milieu matériel (air, eau, solide) dont il fait vibrer les particules. Dans le vide, il n’y a pas de particules." },
  ],
  'pc-noyau': [
    { q: "Un noyau a Z = 26 et A = 56. Combien de neutrons ?", k: ["30"], r: "N = A − Z = 56 − 26 = <b>30</b>." },
    { q: "Combien d’électrons possède l’ion Ca²⁺ (Z = 20) ?", k: ["18"], r: "20 − 2 = <b>18</b> électrons." },
    { q: "Calcule la masse approximative d’un noyau de carbone 12 (m nucléon = 1,67 × 10⁻²⁷ kg).", r: "m = 12 × 1,67 × 10⁻²⁷ ≈ <b>2,00 × 10⁻²⁶ kg</b>." },
  ],
  'pc-solutions': [
    { q: "On dissout 5,0 g de sucre dans 250 mL d’eau. Calcule Cm en g/L.", k: ["20", "20 g/l", "20,0"], r: "Cm = m / V = 5,0 / 0,250 = <b>20 g/L</b>." },
    { q: "On veut 100 mL d’une solution fille à 2,0 g/L à partir d’une mère à 10 g/L. Quel volume de mère prélever ?", k: ["20", "20 ml", "20,0"], r: "Vmère = Cfille × Vfille / Cmère = 2,0 × 100 / 10 = <b>20 mL</b> (facteur de dilution 5)." },
    { q: "Décris le protocole d’une dilution (matériel et étapes).", r: "Prélever le volume de solution mère à la pipette jaugée, le verser dans une fiole jaugée, compléter avec de l’eau distillée jusqu’au trait de jauge, boucher et homogénéiser." },
  ],
  'pc-methode': [
    { q: "Convertis 250 mL en L.", k: ["0,25", "0.25", "0,250", "0.250"], r: "250 mL = <b>0,250 L</b>." },
    { q: "Rédige la résolution complète : quelle masse de sel faut-il pour 500 mL de sérum physiologique à 9,0 g/L ?", r: "Données : Cm = 9,0 g/L ; V = 500 mL = 0,500 L. Relation : Cm = m / V donc m = Cm × V. Calcul : m = 9,0 × 0,500 = <b>4,5 g</b>." },
  ],
  // ---------- SES ----------
  'ses-socia': [
    { q: "Définis la socialisation et distingue socialisation primaire et secondaire.", r: "La socialisation est le processus par lequel on apprend et intériorise les normes et les valeurs de la société. Primaire : pendant l’enfance (famille, école, pairs). Secondaire : à l’âge adulte (travail, couple, associations)." },
    { q: "Rédige un paragraphe AEI : la famille socialise-t-elle différemment les filles et les garçons ?", r: "A : oui, la socialisation familiale est souvent différenciée selon le sexe.<br>E : jouets, couleurs, activités et attentes des parents diffèrent ; les enfants intériorisent des rôles « masculins » ou « féminins ».<br>I : Margaret Mead a montré que ces traits sont culturels : chez les Chambuli, les rôles sont inversés par rapport à nos sociétés." },
    { q: "Donne un exemple de norme et un exemple de valeur.", r: "Valeur : la politesse (idéal). Norme qui en découle : dire bonjour (règle de conduite)." },
  ],
  'ses-marche': [
    { q: "Explique ce qui se passe si la demande est supérieure à l’offre.", r: "Il y a pénurie : les acheteurs acceptent de payer plus, le prix augmente, la demande baisse et l’offre augmente jusqu’au prix d’équilibre." },
    { q: "Rédige un paragraphe AEI : quel est l’effet d’une taxe sur les producteurs ?", r: "A : une taxe fait monter le prix et baisser la quantité échangée.<br>E : elle augmente les coûts de production, donc l’offre diminue (la courbe se déplace vers la gauche) ; le nouvel équilibre a un prix plus haut et une quantité plus faible.<br>I : par exemple la taxe sur les boissons sucrées rend ces produits plus chers et réduit leur consommation." },
    { q: "Différence entre monopole et duopole, avec un exemple.", r: "Monopole : un seul vendeur (SNCF historiquement). Duopole : deux vendeurs (Airbus et Boeing)." },
  ],
  'ses-sciences': [
    { q: "Compare l’homo œconomicus et l’homo sociologicus.", r: "L’homo œconomicus (sciences économiques) est un individu rationnel, calculateur et intéressé qui compare coûts et avantages. L’homo sociologicus (sociologie) est un individu soumis à des contraintes sociales : ses comportements s’expliquent par son contexte social." },
    { q: "Quel type de raisonnement utilise la sociologie ?", k: ["inductif", "induction", "raisonnement inductif"], r: "Le raisonnement <b>inductif</b> : partir de faits observés pour en tirer des généralités." },
    { q: "Explique en 4 lignes la différence de méthode entre l’économie et la sociologie.", r: "L’économie construit des modèles, représentations simplifiées de la réalité fondées sur des hypothèses (rareté, rationalité), et raisonne de façon hypothético-déductive. La sociologie part du terrain : observation, enquêtes qualitatives (entretiens) et quantitatives (questionnaires), et raisonne de façon inductive." },
  ],
  'ses-eval': [
    { q: "Prix (€) : 1, 2, 3, 4, 5. Demande : 100, 80, 60, 40, 20. Offre : 20, 40, 60, 80, 100. Quel est le prix d’équilibre (en €) ?", k: ["3", "3 €", "3€", "3 euros"], r: "À <b>3 €</b>, l’offre et la demande valent toutes les deux 60 : c’est l’équilibre." },
    { q: "Prix (€) : 1, 2, 3, 4, 5. Demande : 100, 80, 60, 40, 20. Offre : 20, 40, 60, 80, 100. Quelle est la quantité d’équilibre ?", k: ["60"], r: "<b>60</b> unités échangées." },
    { q: "Prix (€) : 1, 2, 3, 4, 5. Demande : 100, 80, 60, 40, 20. Offre : 20, 40, 60, 80, 100. À un prix de 4 €, y a-t-il une pénurie ou un surplus ? De combien ?", k: ["surplus de 40", "surplus 40", "surplus"], r: "D = 40 et O = 80 : <b>surplus de 40</b> unités. Les vendeurs vont baisser leurs prix jusqu’à 3 €." },
    { q: "Prix (€) : 1, 2, 3, 4, 5. Demande : 100, 80, 60, 40, 20. Offre : 20, 40, 60, 80, 100. Décris comment tu construis le graphique offre / demande à partir de ce tableau.", r: "Titre ; prix en ordonnée (€), quantité en abscisse ; échelle régulière (ex : 1 carreau = 10 unités, 1 carreau = 1 €). Je place les points (100 ; 1), (80 ; 2)… pour la demande, (20 ; 1), (40 ; 2)… pour l’offre, je les relie à la règle et je nomme les courbes. Équilibre au croisement : pointillés vers les axes, P* = 3 €, Q* = 60." },
    { q: "Prix (€) : 1, 2, 3, 4, 5. Demande : 100, 80, 60, 40, 20. Offre : 20, 40, 60, 80, 100. L’équilibre est à 3 € et 60 unités. L’État met une taxe de 1 € par unité sur les producteurs. Trace (en pensée) la nouvelle courbe et explique l’effet sur l’équilibre.", r: "Produire coûte plus cher, donc à chaque prix les producteurs offrent moins : la courbe d’offre se déplace vers la <b>gauche</b> (vers le haut d’1 €). Le nouvel équilibre E’ a un <b>prix plus élevé</b> (3,50 € dans l’exemple) et une <b>quantité plus faible</b> (50)." },
    { q: "Explique en une chaîne de raisonnement ce qui se passe quand le prix est inférieur au prix d’équilibre.", r: "La demande est supérieure à l’offre : il y a <b>pénurie</b>. Les acheteurs sont prêts à payer plus, donc le <b>prix monte</b>. La hausse du prix fait baisser la demande et augmenter l’offre, jusqu’à ce qu’elles soient égales : le marché revient à l’<b>équilibre</b> (autorégulation)." },
    { q: "Le nombre d’abonnés passe de 1 200 à 1 500. Calcule le taux de variation (en %).", k: ["25", "25 %", "25%", "+25", "+25 %"], r: "(1 500 − 1 200) / 1 200 × 100 = <b>+25 %</b>." },
    { q: "Le nombre d’abonnés passe de 1 200 à 1 500. Calcule le coefficient multiplicateur.", k: ["1,25", "1.25"], r: "CM = 1 500 / 1 200 = <b>1,25</b>." },
    { q: "Le nombre d’abonnés passe de 1 200 à 1 500. Calcule l’indice base 100 (base 100 au départ).", k: ["125"], r: "1 500 / 1 200 × 100 = <b>125</b> : s’il y avait eu 100 abonnés au départ, il y en aurait 125." },
    { q: "La part des cadres passe de 18 % à 22 %. De combien a-t-elle augmenté ?", k: ["4 points", "4 points de pourcentage", "+4 points", "4 point"], r: "22 − 18 = <b>4 points de pourcentage</b> (pas 4 %)." },
    { q: "Avec la méthode AEI, explique pourquoi l’État subventionne certaines productions et quel effet cela a sur le marché.", r: "A : l’État subventionne pour soutenir une activité. E : la subvention baisse le coût de production, donc les producteurs offrent plus à chaque prix : la courbe d’offre se déplace vers la droite, le prix d’équilibre baisse et la quantité échangée augmente. Cela favorise une activité (agriculture), la compétitivité face aux autres pays ou les produits non polluants. I : par exemple, une aide à l’achat de vélos électriques fait baisser leur prix et augmenter les ventes." },
  ],
  'ses-calculs': [
    { q: "Dans une classe de 180 élèves, 45 font du sport en club. Quel pourcentage cela représente-t-il ?", k: ["25", "25 %", "25%", "+25", "+25 %", "+25%"], r: "45 / 180 × 100 = <b>25 %</b>. Phrase : dans cette classe, 25 % des élèves font du sport en club." },
    { q: "Un nombre passe de 200 à 260. Calcule le taux de variation.", k: ["30", "30 %", "30%", "+30", "+30 %", "+30%"], r: "(260 − 200) / 200 × 100 = <b>+30 %</b>." },
    { q: "Un nombre passe de 200 à 260. Calcule le coefficient multiplicateur.", k: ["1,3", "1.3", "1,30", "x1,3", "×1,3"], r: "CM = 260 / 200 = <b>1,3</b>." },
    { q: "Un nombre passe de 200 à 260. Calcule l’indice base 100 de l’arrivée.", k: ["130"], r: "I = 260 / 200 × 100 = <b>130</b>." },
    { q: "Une part passe de 12 % à 18 %. De combien a-t-elle évolué ?", k: ["6 points", "+6 points", "6 points de pourcentage", "+6 points de pourcentage", "6 pts", "+6 pts"], r: "18 − 12 = <b>+6 points de pourcentage</b> (et non +6 %)." },
    { q: "Un coefficient multiplicateur vaut 0,75. Quel est le taux de variation ?", k: ["-25", "-25 %", "-25%"], r: "(0,75 − 1) × 100 = <b>−25 %</b> : une baisse de 25 %." },
    { q: "Rédige la phrase de signification : « 2,1 millions », source INSEE, 2022, France, nombre de chômeurs.", r: "Selon l’INSEE, en 2022, en France, on comptait 2,1 millions de chômeurs. (Source + date + lieu + qui/quoi + chiffre avec unité.)" },
  ],
  'ses-methode': [
    { q: "Un prix passe de 80 € à 100 €. Calcule le taux de variation.", k: ["25", "25 %", "+25", "+25 %", "25%"], r: "(100 − 80) / 80 × 100 = <b>+25 %</b>." },
    { q: "Une part passe de 20 % à 25 %. Exprime l’évolution correctement.", r: "Hausse de <b>5 points de pourcentage</b> (et non de 5 %)." },
    { q: "Écris une phrase qui donne le sens de cette donnée : « Obésité 2024 : cadres 41,2 %, ouvriers 53,5 % ».", r: "Selon les données de 2024, en France, 53,5 % des ouvriers sont en surpoids ou obèses contre 41,2 % des cadres : la catégorie sociale influence les pratiques alimentaires." },
  ],
  // ---------- SNT ----------
  'snt-perso': [
    { q: "Donne deux exemples de données personnelles directes et deux indirectes.", r: "Directes : nom, photo du visage. Indirectes : numéro de téléphone, adresse IP (ou plaque d’immatriculation, numéro de sécurité sociale)." },
    { q: "Une entreprise ne répond pas à ta demande d’accès après 1 mois et une relance. Que fais-tu ?", r: "Je dépose une réclamation auprès de la <b>CNIL</b>, en gardant les preuves de ma demande et de ma relance." },
    { q: "Que sont les métadonnées d’une photo ? Pourquoi peuvent-elles être dangereuses ?", r: "Des données qui décrivent le fichier : date, appareil, coordonnées GPS… Publiées, elles peuvent révéler où tu habites ou te trouves." },
  ],
  'snt-traitement': [
    { q: "Qu’est-ce qu’un fichier CSV ?", r: "Un fichier texte qui contient une table : une ligne par enregistrement, les valeurs séparées par une virgule ou un point-virgule, la première ligne contenant les descripteurs." },
    { q: "Écris les 3 premières lignes d’un CSV décrivant deux élèves (nom, âge, classe).", r: "nom;age;classe<br>Dupont;15;2C<br>Martin;16;2C" },
  ],
  'snt-cloud': [
    { q: "Explique la différence entre synchronisation et sauvegarde.", r: "La synchronisation répercute toutes les modifications, y compris les erreurs ou suppressions, sur tous les appareils. La sauvegarde garde une copie indépendante qui permet de revenir en arrière." },
    { q: "Rédige 4 lignes sur l’impact environnemental du cloud (avec des chiffres).", r: "Les centres de données ont consommé environ 415 TWh en 2024, soit 1,5 % de l’électricité mondiale, et pourraient atteindre 950 TWh en 2030 (3 %). L’électricité sert surtout aux équipements informatiques et au refroidissement. Limiter ses stockages inutiles réduit cet impact." },
  ],
  'snt-internet': [
    { q: "Différence entre Internet et le Web ?", r: "Internet est le réseau mondial de réseaux. Le Web est un service d’Internet : des pages reliées par des liens (inventé par Tim Berners-Lee en 1989 au CERN)." },
    { q: "Pourquoi l’adoption de TCP/IP en 1983 est-elle importante ?", r: "Ces protocoles sont des règles communes qui permettent de relier des réseaux différents entre eux : c’est la naissance d’Internet, le « réseau des réseaux »." },
  ],
  'snt-python': [
    { q: "Que vaut 17 // 5 ? et 17 % 5 ?", k: ["3 et 2", "3 2", "3;2", "3 ; 2", "3,2"], r: "17 // 5 = <b>3</b> (quotient) et 17 % 5 = <b>2</b> (reste)." },
    { q: "Écris un programme qui demande un âge et affiche « majeur » ou « mineur ».", r: "<code>age = int(input(\"Ton âge ? \"))<br>if age >= 18:<br>&nbsp;&nbsp;&nbsp;&nbsp;print(\"majeur\")<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;print(\"mineur\")</code>" },
    { q: "Qu’affiche : <code>for i in range(3): print(i * 2)</code> ?", k: ["0 2 4", "0,2,4", "0 ; 2 ; 4", "024"], r: "<b>0, 2, 4</b> (une valeur par ligne)." },
  ],
  'snt-methode': [
    { q: "Fais le tableau de suivi de : <code>x = 1<br>for i in range(3):<br>&nbsp;&nbsp;&nbsp;&nbsp;x = x * 2</code> Que vaut x à la fin ?", k: ["8"], r: "i = 0 → x = 2 ; i = 1 → x = 4 ; i = 2 → x = 8. Valeur finale : <b>8</b>." },
    { q: "Réponds avec avantage, limite, solution : faut-il stocker toutes ses photos dans le cloud ?", r: "Avantage : accessibles partout, protégées si le téléphone est perdu. Limite : données chez un tiers, consommation d’énergie, dépendance à un service. Solution : trier ses photos, garder aussi une sauvegarde locale, choisir un service chiffré." },
  ],
  // ---------- SVT ----------
  'svt-microbiote': [
    { q: "Définis microbiote et dysbiose.", r: "Microbiote : ensemble des micro-organismes et virus qui vivent sur et dans le corps. Dysbiose : déséquilibre de sa composition, corrélé à des maladies." },
    { q: "Une souris axénique qui reçoit le microbiote d’une souris obèse grossit plus que celle qui reçoit celui d’une souris mince. Que peux-tu conclure ?", r: "Le microbiote influence la prise de poids : c’est une relation de cause, car le seul facteur qui change entre les deux souris est le microbiote reçu." },
    { q: "Explique le rôle des fibres alimentaires pour le microbiote.", r: "Les bactéries intestinales transforment les fibres en acides gras à chaîne courte (AGCC) qui protègent l’intestin. Un faible apport en fibres (17,5 g/jour en France contre 30 g recommandés) peut favoriser une dysbiose." },
  ],
  'svt-pathogenes': [
    { q: "Définis agent pathogène, vecteur, réservoir.", r: "Agent pathogène : virus, bactérie ou eucaryote qui vit aux dépens d’un hôte et le rend malade. Vecteur : être vivant (souvent un insecte) qui le transmet. Réservoir : population qui l’héberge." },
    { q: "Propose trois mesures de prophylaxie contre le paludisme et explique-les.", r: "Moustiquaires imprégnées (empêcher les piqûres d’anophèle), suppression des eaux stagnantes (empêcher la reproduction du vecteur), traitements préventifs (tuer le Plasmodium)." },
  ],
  'svt-procreation': [
    { q: "Décris les étapes qui mènent au sexe biologique masculin.", r: "Génétique : XY. Gonadique : le gène SRY oriente la gonade en testicule. Phénotypique : la testostérone développe les organes masculins et l’AMH fait régresser les canaux de Müller. Puberté : maturation et caractères sexuels secondaires." },
    { q: "Explique comment la pilule empêche l’ovulation.", r: "Les hormones de synthèse exercent un rétrocontrôle négatif permanent sur l’hypothalamus et l’hypophyse : pas de pic de LH, donc pas d’ovulation." },
    { q: "Quel est le seul contraceptif qui protège des IST ?", k: ["preservatif", "le preservatif", "préservatif", "le préservatif"], r: "Le <b>préservatif</b>." },
  ],
  'svt-methode': [
    { q: "Rédige un argument (fait + donc + conclusion) : la glycémie à jeun passe de 0,9 g/L à 1,4 g/L chez un patient.", r: "Le document montre que la glycémie à jeun passe de 0,9 à 1,4 g/L, soit +56 %. Or la normale est d’environ 1 g/L. Donc la glycémie de ce patient est anormalement élevée." },
    { q: "Pourquoi deux expériences ne sont-elles comparables que si un seul facteur change ?", r: "Sinon on ne peut pas savoir lequel des facteurs est responsable de la différence observée." },
  ],
  // ---------- Anglais ----------
  'en-manchester': [
    { q: "Write 3-4 sentences: why was Manchester called the first industrial city?", r: "In the 19th century, Manchester became the centre of the cotton industry, with hundreds of mills and factories. Workers moved from the countryside to work there, so the population grew very fast. But living conditions were terrible: pollution, slums and child labour." },
    { q: "Traduis : « Manchester était autrefois une ville très polluée. »", r: "Manchester used to be a very polluted city." },
  ],
  'en-sorayah': [
    { q: "Traduis : « Elle est fière de son restaurant. »", k: ["she is proud of her restaurant", "she's proud of her restaurant"], r: "She is proud of her restaurant." },
    { q: "Traduis : « Son rêve s’était réalisé. »", k: ["her dream had come true", "his dream had come true"], r: "Her dream had come true." },
    { q: "Write 3 sentences about Sorayah’s success (use to be proud of, to persevere, dream).", r: "Sorayah persevered for years to open her own restaurant on the Curry Mile. She is proud of her family story. Her dream finally came true." },
  ],
  'en-usedto': [
    { q: "Complète : When I was a child, I ___ (play) football every day.", k: ["used to play", "played", "would play"], r: "I <b>used to play</b> (ou would play / played)." },
    { q: "Complète : I’m not ___ (get) up early.", k: ["used to getting", "used to getting up"], r: "I’m not <b>used to getting</b> up early (be used to + V-ing)." },
    { q: "Traduis : « J’habitais à Londres avant. »", k: ["i used to live in london"], r: "I used to live in London." },
  ],
  'en-modals': [
    { q: "Complète avec le modal qui convient (90 % sûr) : He ___ be at home, his car is here.", k: ["must"], r: "He <b>must</b> be at home." },
    { q: "Complète : When I arrived, the film ___ (already / start).", k: ["had already started"], r: "the film <b>had already started</b> (past perfect : antériorité)." },
    { q: "Traduis : « Ce n’est pas possible que ce soit Peter. »", k: ["that can't be peter", "it can't be peter", "that cannot be peter", "it cannot be peter"], r: "That can’t be Peter." },
  ],
  'en-methode': [
    { q: "Présente un document en anglais (2 phrases) : une photo de Manchester en 1900.", r: "This document is a black and white photograph of Manchester taken around 1900. It deals with the industrial city: in the foreground we can see workers, and in the background there are factories and chimneys." },
    { q: "Écris un paragraphe d’opinion de 4 phrases (In my opinion, However, Moreover, To conclude) : Is it good to live in a big city?", r: "In my opinion, living in a big city is a great opportunity. Moreover, there are many jobs, shops and cultural places. However, it can be noisy, expensive and polluted. To conclude, a big city is exciting, but not for everyone." },
  ],
  // ---------- Espagnol ----------
  'es-retrato': [
    { q: "Traduis : « Il ressemble à son père. »", k: ["se parece a su padre"], r: "Se parece a su padre." },
    { q: "Décris un portrait en 3 phrases en espagnol (en primer plano, lleva, parece).", r: "En primer plano, hay una mujer de perfil. Lleva un vestido rojo y flores en el pelo. Parece triste y pensativa." },
  ],
  'es-mayores': [
    { q: "Complète avec l’obligation impersonnelle : ___ cuidar a las personas mayores.", k: ["hay que"], r: "<b>Hay que</b> cuidar a las personas mayores." },
    { q: "Écris 3 phrases en espagnol sur les bienfaits de la convivencia entre générations.", r: "La convivencia permite compartir experiencias. Los mayores transmiten valores a los jóvenes. Además, es una manera de luchar contra la soledad." },
  ],
  'es-pasado': [
    { q: "Conjugue « hablar » à l’imparfait, 1re personne du pluriel.", k: ["hablabamos", "hablábamos"], r: "<b>hablábamos</b>" },
    { q: "Conjugue « comer » au passé simple (indefinido), 3e personne du singulier.", k: ["comio", "comió"], r: "<b>comió</b>" },
    { q: "Conjugue « vivir » au passé composé, 1re personne du singulier.", k: ["he vivido"], r: "<b>he vivido</b>" },
    { q: "Complète : Cuando ___ (ser, yo) niño, ___ (ir, yo) a la playa cada verano.", k: ["era iba", "era, iba", "era ; iba"], r: "Cuando <b>era</b> niño, <b>iba</b> a la playa cada verano (imparfait : habitude)." },
  ],
  'es-methode': [
    { q: "Présente un document en 2 phrases en espagnol.", r: "Es un cuadro / una foto de… El tema es… Lo esencial de mi documento es que…" },
    { q: "Traduis : « Cependant, je crois que c’est important. »", k: ["sin embargo, creo que es importante", "sin embargo creo que es importante"], r: "Sin embargo, creo que es importante." },
  ],
};
