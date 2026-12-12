// Site perso de Marlène Ménoire : textes en français et en anglais, liens vers les applis.

// Adresse du profil LinkedIn : tant qu'elle est vide, les liens LinkedIn restent masqués
const LINKEDIN_URL = 'https://www.linkedin.com/in/marlene-menoire/';
const COLLECTION_URL = 'https://marl75.github.io/mes-livres/';
// Adresse de chaque appli (data-app-id sur les liens ; Ma Collection par défaut)
const APP_URLS = { collection: COLLECTION_URL, routine: 'https://marl75.github.io/fitness-coach/', tripbook: 'https://marl75.github.io/trip-book/', events: 'https://marl75.github.io/tech-events-SG/' };
// Mesure d'audience GoatCounter (sans cookie) : https://marlenemenoire.goatcounter.com
// Pour ne pas compter ses propres visites : ouvrir le site avec #toggle-goatcounter à la fin de l'adresse
const GOATCOUNTER_CODE = 'marlenemenoire';

const TEXTS = {
  fr: {
    pageTitle: 'Marlène Ménoire · Product leader',
    kicker: 'Bonjour, je suis Marlène',
    title1: "L'IA peut presque tout construire",
    title2: 'Mon métier\u00a0: trouver ce dont les gens ont vraiment besoin',
    bio: "Product leader avec 8 ans d’expérience sur des produits data qui simplifient la gestion et l’aménagement des villes et des territoires. Aujourd'hui, je mets aussi en place des systèmes d'IA qui laissent aux équipes produit le temps des vraies décisions.",
    pathMore: 'Voir tout mon parcours',
    bio2: "Basée à Singapour, avec plaisir pour un café si vous êtes dans la région.",
    pathLabel: 'Mon parcours',
    stonalYears: '2023 – auj.',
    stonalRole: 'De PM à Chief Product Officer',
    stonal1: "de bâtiments gérés dans l'application",
    stonal2: 'utilisateurs actifs par mois, ×2 en un an',
    mau: '2\u00a0600+',
    mytraffic1: "Aider les enseignes à choisir où s'installer",
    mytraffic2: "du chiffre d'affaires",
    explainRole: 'Aménagement du territoire et modélisation des transports',
    explain1: 'et ses 200 km de métro',
    explain2: 'Prévisions nationales de trafic',
    filStart: ", diplôme d'ingénieure · 2015 – 2018",
    sideKicker: 'Sur mon temps libre',
    sideT1: "L'IA dans les mains,",
    sideT2: "de l'idée à l'appli",
    sideText: 'Des applis nées de mes propres besoins, conçues et codées seule avec Claude. Gratuites, à essayer sans rien installer.',
    sideCurious: "Curieuse, j'aime voir jusqu'où on peut aller avec l'IA, pour en mesurer le potentiel comme les limites et les risques.",
    linkedin: 'Me retrouver sur LinkedIn',
    linkedinContact: 'Me contacter sur LinkedIn',
    appsLabel: 'Mes applis',
    colSub: 'Découverte et notation de livres, films, séries et jeux',
    colDesc: "Garde au même endroit tous les livres, films, séries et jeux qu'on te conseille. Simple et agréable à utiliser au quotidien, avec en prime des recommandations de Claude choisies selon tes goûts.",
    signup: 'Créer un compte',
    login: 'Se connecter',
    tripsDesc: "Préparation et accès rapide aux informations de son voyage",
    eventsSub: "Suivi des événements tech à Singapour",
    eventsCardDesc: "IA, produit, startups, climat, carrière : les événements tech et networking de Singapour réunis dans un seul agenda. Filtre, enregistre ceux qui te plaisent et retrouve le prix et les dates limites. Un événement t’intéresse\u00a0? Un bouton t’amène directement sur sa page d’origine (Luma, Meetup, Eventbrite…) pour t’inscrire. Mis à jour chaque semaine, sans compte à créer.",
    openApp: "Ouvrir l’appli",
    evPageTitle: "Tech Events SG · Marlène Ménoire",
    evTagline: "Les événements tech de Singapour, enfin réunis dans un seul agenda. Aucun compte à créer.",
    evKicker1: "Pourquoi je l'ai créée",
    evStory1: "À Singapour, il y a des événements tech tous les jours. Mais ils sont éparpillés entre Meetup, Luma, Eventbrite et d'autres sites, et j'avais du mal à en avoir une vue d'ensemble. Alors je les ai réunis dans un seul agenda.",
    evKicker2: "Ce qu'elle change",
    evStory2: "Tout se voit au même endroit : ce qui se passe aujourd'hui, cette semaine et le mois prochain. Je repère ce qui m'intéresse, puis je m'inscris sur la page d'origine. L'appli ne remplace pas Meetup, Luma ou Eventbrite : elle aide à s'y retrouver.",
    evStep1t: "Vois ta semaine",
    evStep1d: "Les points de couleur montrent les jours où il se passe quelque chose, et de quel type d'événement il s'agit.",
    evStep2t: "Ouvre un événement",
    evStep2d: "Date, lieu, prix et inscription sont résumés. Un bouton mène à la page d'origine pour t'inscrire.",
    evStep3t: "Retrouve tes choix",
    evStep3d: "Les événements enregistrés sont rangés : ceux où tu vas, et ceux qui restent à décider.",
    ev1t: "Plusieurs sites, un agenda",
    ev1d: "Meetup, Luma, Eventbrite et des sites d'organisateurs, sans passer de l'un à l'autre.",
    ev2t: "Mis à jour chaque semaine",
    ev2d: "Chaque lundi, une recherche faite avec Claude ajoute les nouveaux événements et revérifie ceux qui arrivent.",
    ev3t: "Les types qui t'intéressent",
    ev3d: "IA, produit, startups, climat, mobilité, carrière, French Tech : affiche seulement ce qui te parle.",
    ev4t: "Gratuit ou payant",
    ev4d: "Le prix, les inscriptions closes et les dates limites sont signalés quand l'organisateur les indique.",
    ev5t: "Enregistre d'un geste",
    ev5d: "Un signet sur chaque événement, une note personnelle et l'ajout à ton agenda.",
    ev6t: "Sur place ou en ligne",
    ev6d: "Les événements en ligne sont signalés, avec les heures de Singapour.",
    ev7t: "Aucun compte à créer",
    ev7d: "Ouvre l'appli et utilise-la tout de suite. Tes choix restent sur ton appareil. L'appli s'installe sur ton téléphone, en français et en anglais.",
    evCtaText: "C'est gratuit et il n'y a pas de compte à créer.",
    evNote: "Captures de décembre 2026, avec un exemple de sélection.",
    tripName: "Carnet de voyage",
    tripPageTitle: "Carnet de voyage · Marlène Ménoire",
    tripCardDesc: "Vols, hôtels, trajets et lieux à voir : tout le voyage au même endroit, jour par jour et sur la carte, à préparer avec ceux qui partent avec toi.",
    tripTagline: "Tout le voyage au même endroit, à préparer et à suivre avec ceux qui partent avec toi.",
    tripKicker1: "À quoi elle sert",
    tripStory1: "Un voyage s'éparpille vite : les billets dans les e-mails, les hôtels dans un autre site, les bonnes adresses dans les messages. « Carnet de voyage » rassemble tout, du premier vol au dernier restaurant.",
    tripKicker2: "Pour voyager à plusieurs",
    tripStory2: "Un voyage se partage avec une simple adresse e-mail. Chacun voit le programme, ajoute ses idées et met en avant les lieux qui lui plaisent.",
    tripStep1t: "Retrouve tes voyages",
    tripStep1d: "Chaque voyage a sa photo, ses dates et le nombre de jours avant le départ.",
    tripStep2t: "Suis le séjour",
    tripStep2d: "Vols, hôtels, trajets et activités, rangés par ville et par jour, avec ce qui est réservé et ce qui reste à choisir.",
    tripStep3t: "Repère les lieux",
    tripStep3d: "Temples, plages, marchés : en photos, puis tous sur la carte.",
    t1t: "Tes réservations sous la main",
    t1d: "Horaires, adresses, sièges et références de réservation, sans fouiller dans tes e-mails.",
    t2t: "Compare les hôtels",
    t2d: "Note plusieurs hôtels pour une même nuit, compare les prix, puis choisis.",
    t3t: "Jour par jour",
    t3d: "Le programme de chaque jour, et des idées pour les moments libres.",
    t4t: "Tes lieux, en liste ou sur la carte",
    t4d: "Temples, plages, restaurants : classés par ville, avec photo et notes.",
    t5t: "Colle un lien Google Maps",
    t5d: "Le nom et l'emplacement du lieu sont lus dans le lien complet.",
    t6t: "À plusieurs",
    t6d: "Invite par e-mail les personnes qui partent avec toi : tout le monde voit et modifie le voyage.",
    t7t: "Partout, même hors ligne",
    t7d: "S'installe sur ton téléphone, garde le voyage sans connexion, en français et en anglais.",
    tripCtaText: "C'est gratuit. La démo s'ouvre sur un voyage d'exemple en Thaïlande : rien à créer.",
    tripNote: "Captures avec un voyage d'exemple. Photos, via Wikimedia Commons :",
    routineDesc: 'Définition de ses séances de sport et suivi de sa régularité',
    soon: 'Bientôt',
    aboutName: 'Mon parcours',
    foot: 'Applis web installables, en français et en anglais',
    privacy: "Mesure d'audience anonyme, sans cookie",
    toDark: 'Passer en mode sombre',
    toLight: 'Passer en mode clair',
    appName: 'Ma Collection',
    discoverApp: 'Découvrir l’appli →',
    colPageTitle: 'Ma Collection · Marlène Ménoire',
    back: '← Toutes mes applis',
    colTagline: "Les livres, films, séries et jeux qu'on te conseille, enfin rangés au même endroit",
    storyKicker1: "Pourquoi je l'ai créée",
    story1: "Dès qu'on me conseillait un livre ou un film, je le notais dans un bloc-notes. Mais la liste s'allongeait et il devenait difficile de s'y retrouver. J'ai donc eu l'idée de me créer une appli facile à utiliser, une appli que j'aurais vraiment envie d'ouvrir.",
    storyKicker2: 'Pourquoi je la partage',
    story2: "En en parlant à des amis, je me suis rendu compte que l'intérêt était partagé. J'ai commencé à la leur faire essayer, et aujourd'hui ils l'utilisent au quotidien. Alors j'ai eu envie de l'ouvrir à tout le monde.",
    motionLabel: "L'appli en mouvement",
    colStep1t: 'Ajoute un titre', colStep1d: "Tape quelques lettres ou scanne le livre, la fiche se remplit toute seule.",
    colStep2t: 'Note-le en un geste', colStep2d: 'Cinq étoiles pour retrouver tes coups de cœur, et le nom de qui te l\'a conseillé.',
    colStep3t: 'Laisse Claude te conseiller', colStep3d: 'Des suggestions choisies selon tes goûts, avec le pourquoi de chacune.',
    rouStep1t: 'Note tes séries', rouStep1d: 'Tout est repris de la dernière fois. Une coche par série, et la séance est enregistrée.',
    rouStep2t: 'Vois ta semaine', rouStep2d: 'Tes séances, tes minutes de cardio et les muscles travaillés, en un coup d\'œil.',
    rouStep3t: 'Suis ta progression', rouStep3d: 'Une courbe par exercice, et une suggestion de charge quand tu atteins ton objectif.',
    featuresTitle: "Ce qu'elle sait faire",
    f1t: "Qui te l'a conseillé", f1d: "Note le nom de la personne qui t'a recommandé un titre, pour ne plus jamais l'oublier.",
    f2t: "Quatre types au même endroit", f2d: "Livres, films, séries et jeux vidéo, rangés selon où tu en es.",
    f3t: "Des fiches qui se remplissent seules", f3d: "Tape un titre ou scanne un livre : la fiche se remplit toute seule.",
    f4t: "Des idées par Claude", f4d: "Des suggestions choisies selon tes goûts, avec le pourquoi de chacune.",
    f5t: "Où regarder", f5d: "Pour chaque film ou série, les plateformes où le regarder.",
    f6t: "Ton année en chiffres", f6d: "Ce que tu as lu, vu et joué dans l'année, et tes coups de cœur.",
    f7t: "À partager", f7d: "Un lien pour montrer tes envies ou tes coups de cœur à tes proches, sans compte.",
    f8t: 'Partout, même hors ligne', f8d: "S'installe sur ton téléphone, fonctionne sans connexion, en français et en anglais.",
    ctaTitle: "Envie d'essayer\u00a0?",
    ctaText: "C'est gratuit. Tu peux aussi faire un tour dans la démo, sans créer de compte.",
    demoShort: 'Voir la démo',
    routinePageTitle: "Routine · Marlène Ménoire",
    routineCardDesc: "Note tes séances en un geste : tout est repris de la dernière fois. Chaque semaine, vois les muscles travaillés, tes minutes de cardio et ta progression.",
    routineTagline: "Tes séances de sport notées en un geste, et la réponse à une question simple : est-ce que je tiens le rythme que je me suis fixé\u00a0?",
    routineKicker1: "Pourquoi je l'ai créée",
    routineStory1: "Je voulais une appli simple et efficace pour noter les exercices de mes séances de sport et suivre ma progression. Je ne trouvais pas mon bonheur dans les applis existantes, au point de résilier celle que je payais : j'ai décidé de construire la mienne. Je l'utilise aujourd'hui tous les jours, et comme elle a plu à mes amis, j'ai eu envie de la partager.",
    routineKicker2: "Comment elle a évolué",
    routineStory2: "Je l'ai fait tester autour de moi, et chaque retour a permis de faire évoluer l'application : une prise en main plus simple, des séries plus rapides à noter, un suivi plus clair.",
    routineCtaText: "C'est gratuit. La démo s'ouvre sur un compte d'exemple, avec douze semaines de séances : rien à créer.",
    r2t: "Tes séances types, toutes prêtes",
    r2d: "Enregistre une séance habituelle, par exemple « Haut du corps » : la fois suivante, tous ses exercices sont prêts, avec tes chiffres.",
    r3t: "Repars de la dernière fois",
    r3d: "Tes poids et répétitions de la séance précédente s'affichent : tu sais où tu en étais, et tu peux viser un peu plus. Valider une série ne prend qu'une seconde.",
    r4t: "Des exercices adaptés à tes objectifs",
    r4d: "Choisis les muscles que tu veux renforcer : l'appli te suggère les exercices adaptés.",
    r5t: "Ta semaine en un coup d'œil",
    r5d: "Vois tout de suite si tu as tenu ton objectif de séances de la semaine. De quoi te motiver à y retourner.",
    r6t: "Ta progression",
    r6d: "Une courbe par exercice, et un coup de pouce quand il est temps d'augmenter la charge.",
    r7t: "Des conseils pour bien faire l'exercice",
    r7d: "Pour chaque exercice, les bons gestes pour éviter de te blesser.",
    r8t: "Partout, même hors ligne",
    r8d: "S'installe sur ton téléphone, fonctionne sans connexion à la salle, en français et en anglais.",
    aboutPageTitle: 'Mon parcours · Marlène Ménoire',
    aboutTagline: "Ingénieure transport devenue product leader, avec huit ans passés à transformer des données sur la ville en produits qui aident à décider. L’IA fait désormais partie de ma boîte à outils, mais je pars toujours du besoin, jamais de la technologie.",
    seeApps: 'Voir mes applis',
    backHome: '← Accueil',
    xpLabel: 'Expériences',
    xpBuildings: 'Bâtiment', xpRetail: "Commerce et implantation", xpMobility: 'Mobilité',
    cpoWhen: 'depuis juin 2026', cpoNote: 'En mission pour Stonal, salariée de Freelance.com',
    hopWhen: 'juil. 2024 – fév. 2026', pmWhen: 'juil. 2023 – juil. 2024',
    stonalText: "Une plateforme de gestion des bâtiments, appuyée sur leurs données et utilisée surtout par des bailleurs sociaux pour suivre la performance énergétique et planifier les rénovations.",
    fig1: "gérés dans l’application", fig2: 'en 3 trimestres', fig3: 'utilisateurs actifs par mois, ×2 en un an', fig4: 'Management de', fig4b: 'personnes',
    mytrafficText: "Des données de fréquentation et de trafic pour aider les enseignes à choisir où s’installer.",
    fig5: "du chiffre d’affaires", fig6b: 'Mensuel → hebdo', fig6: "fréquence d’usage",
    explainJob: 'Consultante, modélisation des transports',
    explainText: "Un cabinet de conseil qui accompagne les acteurs publics sur les transports et l’aménagement du territoire.",
    aiWorkTitle: "L’IA, au travail",
    paperLink: "Lire l’article",
    guideLink: "Voir le guide utilisateur",
    teamFig: "Équipe de 6 (3 PM, 3 designers), dont 3 recrutements",
    stonalT6: "les décisions produit dans les données d’usage, avec Amplitude et Metabase.",
    stonalV6: "Ancré",
    stonalV7: "Réorganisé",
    stonalT7: "l’équipe en 7 squads, chacune avec un PM référent, en clarifiant qui fait quoi entre produit et tech, avec des rituels pour toute l’entreprise : démo chaque mardi, comité roadmap trimestriel.",
    impactTitle: "Ce que j’ai apporté",
    aiIntro: "Chez Stonal, j’ai fait de l’IA un outil de travail pour l’équipe produit et toute l’entreprise : un produit en production, des process repensés, des outils adoptés au quotidien.",
    stonalV1: "Pilote",
    stonalT1: "aujourd’hui la stratégie produit et les objectifs annuels avec le CEO et le board.",
    stonalV2: "Accompagné",
    stonalT2: "le passage à l’échelle de l’entreprise avec une plateforme en self-onboarding, qui rend autonomes les clients qui le souhaitent.",
    stonalV3: "Monté",
    stonalT3: "l’équipe produit, avec la mise en place d’une vision produit, d’une roadmap et de process de développement agiles.",
    stonalV4: "Rapproché",
    stonalT4: "le produit de ses utilisateurs, avec des échanges réguliers et de la co-conception. Le NPS est passé de −11 à +23 en trois trimestres.",
    mytrafficV1: "Porté",
    mytrafficT1: "le produit d’aide à l’implantation, qui représentait un tiers du chiffre d’affaires.",
    mytrafficV2: "Repensé",
    mytrafficT2: "l’expérience avec une approche jobs-to-be-done, à partir de ce que les clients cherchent vraiment à accomplir.",
    mytrafficV3: "Fait passer",
    mytrafficT3: "l’usage de mensuel à hebdomadaire.",
    explainV1: "Construit",
    explainT1: "le modèle de transport multimodal du Grand Paris Express, 200 km de nouveau métro autour de Paris.",
    explainV2: "Produit",
    explainT2: "des prévisions nationales de trafic routier.",
    explainV3: "Co-construit",
    explainT3: "la refonte de la desserte ferroviaire d’une région avec le client et les acteurs du territoire, au fil de plusieurs ateliers de travail.",
    aiw1t: "Une connaissance produit partagée",
    aiw1d: "J’ai créé 51 fiches produits générées à partir du code et écrites dans le vocabulaire des clients. Elles alimentent un guide utilisateur et des release notes mensuelles qui se mettent à jour seuls. 21 collègues les ont consultées via Claude en deux mois, surtout chefs de projet et CSM.",
    aiw2t: "Des process produit repensés autour de l’IA",
    aiw2d: "Des specs rédigées avec Claude et validées selon leur niveau de risque, un workflow agentique qui pré-analyse chaque demande produit, et les routines de roadmap confiées au bot de l’équipe. Les PM passent plus de temps sur les décisions qui comptent.",
    aiw3t: "L’IA adoptée par toutes les équipes",
    aiw3d: "Des premiers cas d’usage aux outils partagés : des canaux dédiés à Claude, le passage à Claude Code, et des outils communs pour les PM (9 personas métier, prise en main d’une fonctionnalité, analyse d’un retour client).",
    aiw0t: "Un produit d’IA en production",
    aiw0d: "J’ai conçu et lancé un produit qui lit les documents des clients, en extrait les données clés et les range au bon endroit. Chez un bailleur social, il a réduit une campagne de diagnostics amiante de 4 500 à 500 logements, soit près de 300 000 € économisés.",
    aiFig1: "4 workflows IA mis en place en 3 mois",
    aiFig2: "21 collègues sur les fiches produits en 2 mois",
    aiFig3: "près de 300 000 € économisés chez un client",
    ai3t: 'Et mes propres applis', ai3d: 'Ma Collection, « Carnet de voyage » et Routine, conçues et codées seule avec Claude, sur mon temps libre.',
    eduTitle: 'Formation et recherche',
    tagSchool: 'Formation', tagResearch: 'Recherche',
    schoolSub: "Diplôme d’ingénieure, Lyon · 2015 – 2018",
    schoolText: "Diplôme d’ingénieure en transport et mobilité (MEng, niveau master). C’est là que j’ai appris à modéliser comment les gens se déplacent.",
    prepTitle: "Classes préparatoires",
    prepSub: "MPSI / MP, Lycée Pothier, Orléans · 2012 – 2015",
    prepText: "Trois ans de maths et de physique intensives (niveau licence) pour préparer les concours des grandes écoles d’ingénieurs.",
    paperTitle: "Prédire la demande d’autopartage à Montréal",
    paperSub: 'Article scientifique, première autrice · Transportation Research Procedia, Elsevier, 2020',
    paperText: "Écrit lors d’un stage de recherche à Polytechnique Montréal, avec les données de Communauto. Au-delà du nombre de voitures, la marchabilité, la démographie et l’accès au bus comptent.",
    aboutCtaTitle: "Envie d’échanger ?",
    aboutCtaText: "Basée à Singapour, avec plaisir pour un café si vous êtes dans la région.",
    legalLink: "Mentions et confidentialité",
    mentionsPageTitle: "Mentions et confidentialité · Marlène Ménoire",
    legalTitle: "Mentions et confidentialité",
    legalIntro: "Qui édite ce site, qui l’héberge, et ce que deviennent tes données.",
    legalEditorT: "Éditrice",
    legalEditor: "Ce site est édité à titre personnel par Marlène Ménoire, qui réside à Singapour. Pour toute question, écris-moi sur LinkedIn.",
    legalHostT: "Hébergement",
    legalHost: "GitHub Pages, un service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.",
    legalStatsT: "Mesure d’audience",
    legalStats: "Le site compte ses visites avec GoatCounter, sans cookie ni identifiant personnel : seuls des chiffres globaux sont conservés (pages vues, pays, navigateur, site d’origine). Aucune de ces données ne permet de t’identifier.",
    legalAppsT: "Tes données dans les applis",
    legalApps: "Le site lui-même ne recueille aucune donnée personnelle. Si tu crées un compte dans une appli, ton e-mail et ce que tu y enregistres sont conservés chez Google Firebase, réservés à ton compte. Dans « Carnet de voyage », un voyage partagé est aussi visible et modifiable par les personnes invitées. Chaque appli détaille tout dans sa page de confidentialité :",
    legalAppCol: "Confidentialité de Ma Collection",
    legalAppRoutine: "Confidentialité de Routine",
    legalAppTrip: "Confidentialité de « Carnet de voyage »",
    legalRightsT: "Tes droits",
    legalRights: "Tu peux à tout moment demander l’accès à tes données, leur correction ou leur suppression, en m’écrivant sur LinkedIn.",
    legalOwnT: "Contenus",
    legalOwn: "Textes, images et applis : © 2026 Marlène Ménoire.",
    legalUpdated: "Dernière mise à jour : 3 décembre 2026.",
    nfPageTitle: "Page introuvable · Marlène Ménoire",
    nfTitle: "Cette page n’existe pas",
    nfText: "Le lien est peut-être ancien, ou il y a une faute de frappe dans l’adresse.",
    nfBack: "Revenir à l’accueil",
    langFrAria: "Version française",
    langEnAria: "English version",
  },
  en: {
    pageTitle: 'Marlène Ménoire · Product leader',
    kicker: "Hi, I'm Marlène",
    title1: 'AI can build almost anything',
    title2: 'My job: finding what people really need',
    bio: 'Product leader with 8 years of experience in data products that make cities and regions easier to manage and plan. Today I also set up AI systems that give product teams time for the decisions that matter.',
    pathMore: 'See my full path',
    bio2: "Based in Singapore, happy to grab a coffee if you're in the area.",
    pathLabel: 'My path',
    stonalYears: '2023 – now',
    stonalRole: 'From PM to Chief Product Officer',
    stonal1: 'of buildings managed in the app',
    stonal2: 'monthly active users, ×2 in a year',
    mau: '2,600+',
    mytraffic1: 'Helping retailers choose where to open',
    mytraffic2: 'of company revenue',
    explainRole: 'Urban planning and transport modelling',
    explain1: 'and its 200 km of metro',
    explain2: 'National traffic forecasts',
    filStart: ', engineering degree · 2015 – 2018',
    sideKicker: 'In my own time',
    sideT1: 'Hands-on with AI,',
    sideT2: 'from idea to live app',
    sideText: 'Apps born from my own needs, designed and coded on my own with Claude. Free, and nothing to install.',
    sideCurious: "I'm curious to see how far AI can go, to understand its potential as well as its limits and risks.",
    linkedin: 'Find me on LinkedIn',
    linkedinContact: 'Message me on LinkedIn',
    appsLabel: 'My apps',
    colSub: 'Discover and rate books, films, shows and games',
    colDesc: 'Keep every book, film, show and game people recommend to you in one place. Simple and pleasant to use every day, with recommendations from Claude picked for your taste.',
    signup: 'Create an account',
    login: 'Log in',
    tripsDesc: "Trip planning and quick access to your trip details",
    eventsSub: "Tech events in Singapore",
    eventsCardDesc: "AI, product, startups, climate, careers: Singapore’s tech and networking events in one calendar. Filter, save the ones you like, and see prices and deadlines. Interested in an event? One button takes you straight to its original page (Luma, Meetup, Eventbrite…) to sign up. Updated every week, with no account to create.",
    openApp: "Open the app",
    evPageTitle: "Tech Events SG · Marlène Ménoire",
    evTagline: "Singapore's tech events, finally in one calendar. No account needed.",
    evKicker1: "Why I made it",
    evStory1: "In Singapore, there are tech events every day. But they are scattered across Meetup, Luma, Eventbrite and other sites, and I struggled to get the full picture. So I brought them together in one calendar.",
    evKicker2: "What it changes",
    evStory2: "Everything is in one place: what is on today, this week and next month. I spot what interests me, then sign up on the original page. The app does not replace Meetup, Luma or Eventbrite: it helps you find your way around them.",
    evStep1t: "See your week",
    evStep1d: "Coloured dots show the days when something is on, and what type of event it is.",
    evStep2t: "Open an event",
    evStep2d: "Date, place, price and registration at a glance. One button takes you to the original page to sign up.",
    evStep3t: "Find your picks",
    evStep3d: "Saved events are sorted: the ones you are going to, and the ones still to decide.",
    ev1t: "Many sites, one calendar",
    ev1d: "Meetup, Luma, Eventbrite and organisers' own sites, without switching between them.",
    ev2t: "Updated every week",
    ev2d: "Every Monday, a search run with Claude adds new events and checks the upcoming ones again.",
    ev3t: "The types you care about",
    ev3d: "AI, product, startups, climate, mobility, careers, French Tech: show only what speaks to you.",
    ev4t: "Free or paid",
    ev4d: "Prices, closed registrations and deadlines are shown when the organiser gives them.",
    ev5t: "Save in one tap",
    ev5d: "A bookmark on every event, a personal note, and a way to add it to your own calendar.",
    ev6t: "In person or online",
    ev6d: "Online events are labelled, with times in Singapore time.",
    ev7t: "No account needed",
    ev7d: "Open the app and use it right away. Your picks stay on your device. Install the app on your phone, in English or French.",
    evCtaText: "It is free, and there is no account to create.",
    evNote: "Screenshots from December 2026, with a sample selection.",
    tripName: "Travel Book",
    tripPageTitle: "Travel Book · Marlène Ménoire",
    tripCardDesc: "Flights, hotels, transfers and places to see: the whole trip in one place, day by day and on the map, planned with the people coming along.",
    tripTagline: "The whole trip in one place, to plan and follow with the people coming along.",
    tripKicker1: "What it is for",
    tripStory1: "A trip quickly gets scattered: tickets in your email, hotels on another site, good addresses in your messages. Travel Book brings it all together, from the first flight to the last restaurant.",
    tripKicker2: "Made for travelling together",
    tripStory2: "Share a trip with just an email address. Everyone sees the plan, adds their ideas and marks the places they like.",
    tripStep1t: "Find your trips",
    tripStep1d: "Each trip has its photo, its dates and the number of days to go.",
    tripStep2t: "Follow the trip",
    tripStep2d: "Flights, hotels, transfers and activities, by city and by day, with what is booked and what is left to choose.",
    tripStep3t: "Save places",
    tripStep3d: "Temples, beaches, markets: in photos, then all on the map.",
    t1t: "Your bookings at hand",
    t1d: "Times, addresses, seats and booking references, without digging through your email.",
    t2t: "Compare hotels",
    t2d: "Save several hotels for the same night, compare prices, then choose.",
    t3t: "Day by day",
    t3d: "The plan for each day, and ideas for your free time.",
    t4t: "Your places, as a list or on the map",
    t4d: "Temples, beaches, restaurants: sorted by city, with photos and notes.",
    t5t: "Paste a Google Maps link",
    t5d: "The place's name and location are read from the full link.",
    t6t: "Together",
    t6d: "Invite the people coming along by email: everyone sees and edits the trip.",
    t7t: "Anywhere, even offline",
    t7d: "Installs on your phone, keeps the trip available offline, in French and English.",
    tripCtaText: "It is free. The demo opens on a sample trip to Thailand: nothing to create.",
    tripNote: "Screenshots show a sample trip. Photos, via Wikimedia Commons:",
    routineDesc: 'Workout planning and consistency tracking',
    soon: 'Coming soon',
    aboutName: 'My path',
    foot: 'Installable web apps, in English and French',
    privacy: 'Anonymous visitor stats, no cookies',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    appName: 'My Collection',
    discoverApp: 'Discover the app →',
    colPageTitle: 'My Collection · Marlène Ménoire',
    back: '← All my apps',
    colTagline: 'The books, films, shows and games people recommend to you, finally in one place',
    storyKicker1: 'Why I made it',
    story1: 'Whenever someone recommended a book or a film, I wrote it down in a notes app. But the list kept growing and it became hard to find anything. So I decided to build myself an easy app, one I would actually enjoy opening.',
    storyKicker2: "Why I'm sharing it",
    story2: 'Talking about it with friends, I realised they had the same need. I started letting them try it, and today they use it every day. So I wanted to open it to everyone.',
    motionLabel: 'The app in motion',
    colStep1t: 'Add a title', colStep1d: 'Type a few letters or scan the book, and the entry fills itself in.',
    colStep2t: 'Rate it in one tap', colStep2d: 'Five stars to find your favourites again, and the name of who recommended it.',
    colStep3t: 'Let Claude recommend', colStep3d: 'Suggestions picked for your taste, each with the reason why.',
    rouStep1t: 'Log your sets', rouStep1d: 'Everything carries over from last time. One tick per set, and the workout is saved.',
    rouStep2t: 'See your week', rouStep2d: 'Your workouts, cardio minutes and the muscles you worked, at a glance.',
    rouStep3t: 'Track your progress', rouStep3d: 'A curve for each exercise, and a weight suggestion when you hit your target.',
    featuresTitle: 'What it does',
    f1t: 'Who recommended it', f1d: 'Write down who recommended a title, so you never forget.',
    f2t: "Four types in one place", f2d: "Books, films, shows and video games, sorted by where you're at.",
    f3t: "Entries that fill themselves", f3d: "Type a title or scan a book: the entry fills itself in.",
    f4t: "Ideas by Claude", f4d: "Suggestions picked for your taste, with the reason behind each one.",
    f5t: "Where to watch", f5d: "For every film or show, where you can watch it.",
    f6t: "Your year in numbers", f6d: "What you read, watched and played this year, and your favourites.",
    f7t: "Made to share", f7d: "A link to show your wishlist or favourites to friends and family, no account needed.",
    f8t: 'Everywhere, even offline', f8d: 'Installs on your phone, works without a connection, in English and French.',
    ctaTitle: 'Want to try it?',
    ctaText: "It's free. You can also take a look at the demo, no account needed.",
    demoShort: 'See the demo',
    routinePageTitle: "Routine · Marlène Ménoire",
    routineCardDesc: "Log your workouts in one tap: everything is picked up from last time. Each week, see the muscles you worked, your cardio minutes and your progress.",
    routineTagline: "Your workouts logged in one tap, and the answer to a simple question: am I keeping the pace I set for myself?",
    routineKicker1: "Why I made it",
    routineStory1: "I wanted a simple, effective app to log the exercises from my workouts and track my progress. None of the existing apps really suited me, to the point that I cancelled the one I was paying for: I decided to build my own. I now use it every day, and since my friends liked it too, I wanted to share it.",
    routineKicker2: "How it evolved",
    routineStory2: "I had people around me test it, and every piece of feedback helped the app evolve: an easier start, faster sets to log, a clearer progress view.",
    routineCtaText: "It is free. The demo opens on a sample account with twelve weeks of workouts: nothing to create.",
    r2t: "Your usual workouts, ready made",
    r2d: "Save a usual workout, like “Upper body”: next time, all its exercises are ready, with your numbers.",
    r3t: "Pick up where you left off",
    r3d: "Your weights and reps from last time are right there: you know where you stood, and can aim a little higher. Logging a set takes a second.",
    r4t: "Exercises suited to your goals",
    r4d: "Pick the muscles you want to strengthen: the app suggests suitable exercises.",
    r5t: "Your week at a glance",
    r5d: "See right away whether you hit your workout goal for the week. A nice nudge to go back.",
    r6t: "Your progress",
    r6d: "A curve for each exercise, and a nudge when it's time to add weight.",
    r7t: "Tips to do each exercise right",
    r7d: "For each exercise, the right moves to avoid getting hurt.",
    r8t: "Everywhere, even offline",
    r8d: "Installs on your phone, works without a connection at the gym, in English and French.",
    aboutPageTitle: 'My path · Marlène Ménoire',
    aboutTagline: "A transport engineer turned product leader, with eight years spent turning data about cities into products that help people decide. AI is now part of my toolkit, but I always start from the need, never from the technology.",
    seeApps: 'See my apps',
    backHome: '← Home',
    xpLabel: 'Experience',
    xpBuildings: 'Buildings', xpRetail: "Retail and site selection", xpMobility: 'Mobility',
    cpoWhen: 'since June 2026', cpoNote: 'On assignment for Stonal, employed by Freelance.com',
    hopWhen: 'Jul 2024 – Feb 2026', pmWhen: 'Jul 2023 – Jul 2024',
    stonalText: "A building management platform, built on building data and used mostly by social housing providers to track energy performance and plan renovations.",
    fig1: 'managed in the app', fig2: 'in 3 quarters', fig3: 'monthly active users, ×2 in a year', fig4: 'Managing', fig4b: 'people',
    mytrafficText: "Footfall and traffic data that help retailers choose where to open.",
    fig5: 'of company revenue', fig6b: 'Monthly → weekly', fig6: 'usage',
    explainJob: 'Consultant, transport modelling',
    explainText: "A consultancy advising public bodies on transport and land-use planning.",
    aiWorkTitle: 'AI, at work',
    paperLink: "Read the paper",
    guideLink: "See the user guide",
    teamFig: "Team of 6 (3 PMs, 3 designers), 3 of them hired by me",
    stonalT6: "product decisions in usage data, with Amplitude and Metabase.",
    stonalV6: "Grounded",
    stonalV7: "Reorganised",
    stonalT7: "the team into 7 squads, each with a lead PM, clarifying who does what between product and tech, with rituals for the whole company: a demo every Tuesday, a quarterly roadmap committee.",
    impactTitle: "What I brought",
    aiIntro: "At Stonal, I made AI a working tool for the product team and the whole company: a product in production, redesigned processes, tools people use every day.",
    stonalV1: "Lead",
    stonalT1: "product strategy and annual objectives with the CEO and the board today.",
    stonalV2: "Supported",
    stonalT2: "the company’s scale-up with a self-onboarding platform that lets clients who want it work on their own.",
    stonalV3: "Built",
    stonalT3: "the product team, setting up a product vision, a roadmap and agile development processes.",
    stonalV4: "Brought",
    stonalT4: "the product closer to its users, through regular conversations and co-design. NPS rose from −11 to +23 in three quarters.",
    mytrafficV1: "Owned",
    mytrafficT1: "the site selection product, a third of company revenue.",
    mytrafficV2: "Redesigned",
    mytrafficT2: "the experience with a jobs-to-be-done approach, starting from what clients really need to get done.",
    mytrafficV3: "Moved",
    mytrafficT3: "usage from monthly to weekly.",
    explainV1: "Built",
    explainT1: "the multimodal transport model for the Grand Paris Express, 200 km of new metro around Paris.",
    explainV2: "Produced",
    explainT2: "national road traffic forecasts for France.",
    explainV3: "Shaped",
    explainT3: "a regional rail service redesign with the client and local stakeholders, through a series of workshops.",
    aiw1t: "Product knowledge the whole company shares",
    aiw1d: "I created 51 product sheets generated from the code and written in clients’ own words. They feed a user guide and monthly release notes that update themselves. 21 colleagues used them through Claude in two months, mostly project managers and CSMs.",
    aiw2t: "Product processes redesigned around AI",
    aiw2d: "Specs written with Claude and reviewed according to their risk, an agentic workflow that pre-analyses every product request, and roadmap routines handed to the team bot. PMs spend more time on the decisions that matter.",
    aiw3t: "AI adopted across teams",
    aiw3d: "From the first use cases to shared tools: dedicated Claude channels, the move to Claude Code, and common tools for PMs (9 business personas, getting to grips with a feature, analysing customer feedback).",
    aiw0t: "An AI product in production",
    aiw0d: "I designed and launched a product that reads clients’ documents, extracts the key data and files it in the right place. For one social housing provider, it cut an asbestos survey campaign from 4,500 homes to 500, saving close to €300,000.",
    aiFig1: "4 AI workflows set up in 3 months",
    aiFig2: "21 colleagues using the product sheets in 2 months",
    aiFig3: "close to €300,000 saved for one client",
    ai3t: 'And my own apps', ai3d: 'My Collection, Travel Book and Routine, designed and coded on my own with Claude, in my own time.',
    eduTitle: 'Education and research',
    tagSchool: 'Education', tagResearch: 'Research',
    schoolSub: 'Engineering degree, Lyon · 2015 – 2018',
    schoolText: "MEng in transport and mobility engineering (Master's-level degree). Where I learned to model how people move.",
    prepTitle: "Preparatory classes",
    prepSub: "MPSI / MP, Lycée Pothier, Orléans · 2012 – 2015",
    prepText: "Three years of intensive maths and physics (undergraduate level) to prepare for the competitive entrance exams to French engineering schools.",
    paperTitle: 'Predicting carsharing demand in Montreal',
    paperSub: 'Peer-reviewed paper, lead author · Transportation Research Procedia, Elsevier, 2020',
    paperText: 'Written during a research internship at Polytechnique Montréal, with data from Communauto. Beyond the number of cars, walkability, demographics and bus access all matter.',
    aboutCtaTitle: 'Want to connect?',
    aboutCtaText: "Based in Singapore, happy to grab a coffee if you're in the area.",
    legalLink: "Legal notice and privacy",
    mentionsPageTitle: "Legal notice and privacy · Marlène Ménoire",
    legalTitle: "Legal notice and privacy",
    legalIntro: "Who publishes this site, who hosts it, and what happens to your data.",
    legalEditorT: "Publisher",
    legalEditor: "This site is published personally by Marlène Ménoire, who lives in Singapore. For any question, message me on LinkedIn.",
    legalHostT: "Hosting",
    legalHost: "GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.",
    legalStatsT: "Visitor statistics",
    legalStats: "The site counts visits with GoatCounter, with no cookies and no personal identifier: only overall figures are kept (pages viewed, country, browser, referring site). None of this data can identify you.",
    legalAppsT: "Your data in the apps",
    legalApps: "The site itself collects no personal data. If you create an account in an app, your email and what you save there are stored with Google Firebase, private to your account. In Travel Book, a shared trip can also be seen and edited by the people invited. Each app explains everything in its privacy page:",
    legalAppCol: "My Collection privacy",
    legalAppRoutine: "Routine privacy",
    legalAppTrip: "Travel Book privacy",
    legalRightsT: "Your rights",
    legalRights: "You can ask at any time to access, correct or delete your data by messaging me on LinkedIn.",
    legalOwnT: "Content",
    legalOwn: "Texts, images and apps: © 2026 Marlène Ménoire.",
    legalUpdated: "Last updated: 3 December 2026.",
    nfPageTitle: "Page not found · Marlène Ménoire",
    nfTitle: "This page doesn’t exist",
    nfText: "The link may be old, or there may be a typo in the address.",
    nfBack: "Back to the home page",
    langFrAria: "Version française",
    langEnAria: "English version",
  },
};

// Langue : donnée par l'adresse. Anglais à la racine (langue par défaut), français sous /fr/.
// Les pages des deux langues sont générées par tools/build.mjs à partir de src/.
const PAGE_LANG = location.pathname.startsWith('/fr/') || location.pathname === '/fr' ? 'fr' : 'en';
// La même page dans l'autre langue : /routine.html <-> /fr/routine.html
function pathIn(lang) {
  const page = location.pathname.replace(/^\/fr(\/|$)/, '/');
  return (lang === 'fr' ? '/fr' + page : page) + location.hash;
}
// Anciens liens en ?lang=… et choix mémorisé : on rejoint la bonne version
(function routeLanguage() {
  const wanted = new URLSearchParams(location.search).get('lang');
  let saved = null;
  // Clé neuve : l'ancien site enregistrait la langue à chaque visite, même sans choix du visiteur
  try { saved = localStorage.getItem('site-lang-choice'); } catch (e) {}
  const target = wanted === 'fr' || wanted === 'en' ? wanted : saved === 'fr' ? 'fr' : null;
  if (target && target !== PAGE_LANG) location.replace(pathIn(target));
})();
function pickLanguage() { return PAGE_LANG; }

// Liens vers une appli, dans la langue de la page
function appLink(kind, lang, app = 'collection') {
  const params = new URLSearchParams();
  if (kind === 'signup') params.set('signup', '');
  if (kind === 'demo') params.set('demo', '');
  params.set('lang', lang);
  return `${APP_URLS[app]}?${params.toString().replace(/=(&|$)/g, '$1')}`;
}

function applyLanguage(lang) {
  const t = TEXTS[lang];
  document.documentElement.lang = lang;
  document.title = t[document.documentElement.dataset.titleKey || 'pageTitle'];
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-src]').forEach(el => { el.src = t[el.dataset.i18nSrc]; });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = t[el.dataset.i18nAlt]; });
  document.querySelectorAll('[data-i18n-label]').forEach(el => el.setAttribute('aria-label', t[el.dataset.i18nLabel]));
  document.querySelectorAll('[data-app]').forEach(a => { a.href = appLink(a.dataset.app, lang, a.dataset.appId); });
  document.querySelectorAll('[data-lang]').forEach(a => { if (a.dataset.lang === lang) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  currentLang = lang;
  if (document.getElementById('theme-btn')) updateThemeButton();
}

// FR · EN : des liens vers l'autre version ; le choix est retenu pour les visites suivantes
document.querySelectorAll('[data-lang]').forEach(a => {
  a.href = pathIn(a.dataset.lang);
  a.addEventListener('click', () => { try { localStorage.setItem('site-lang-choice', a.dataset.lang); } catch (e) {} });
});

// Mode sombre : le choix fait avec le bouton prime sur le réglage du système
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
let currentLang = 'fr';

function isDark() {
  const forced = document.documentElement.dataset.theme;
  return forced ? forced === 'dark' : darkQuery.matches;
}

function updateThemeButton() {
  const btn = document.getElementById('theme-btn');
  const label = TEXTS[currentLang][isDark() ? 'toLight' : 'toDark'];
  btn.setAttribute('aria-label', label);
  btn.title = label;
  document.querySelector('meta[name="theme-color"]').content = isDark() ? '#0f0e13' : '#ffffff';
}

// (la page d'erreur n'a pas de bouton de thème)
document.getElementById('theme-btn')?.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('site-theme', next); } catch (e) {}
  updateThemeButton();
});
darkQuery.addEventListener('change', updateThemeButton);

if (LINKEDIN_URL) {
  document.querySelectorAll('[data-linkedin]').forEach(a => {
    a.href = LINKEDIN_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.hidden = false;
  });
}

applyLanguage(pickLanguage());

// ----- Accueil : cartes d'appli en accordéon -----
// Une seule carte ouverte à la fois. Ordinateur : au survol (ou au clavier) ; téléphone : un premier
// toucher ouvre la carte, ses boutons et liens marchent ensuite. Les parties repliées sont « inert ».
const appCards = [...document.querySelectorAll('.pile .app-card')];
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
let cardLock = 0; // le temps de l'animation, pour que le changement de taille ne rouvre pas l'autre carte
function openCard(card) {
  if (card.classList.contains('open')) return;
  cardLock = Date.now() + 400;
  appCards.forEach(c => {
    const on = c === card;
    c.classList.toggle('open', on);
    c.querySelector('.book-more').inert = !on;
  });
}
appCards.forEach(c => {
  c.querySelector('.book-more').inert = !c.classList.contains('open');
  // Survol : on attend un court instant, pour qu'un simple passage de la souris ne fasse pas bouger l'étagère
  let hoverTimer = null;
  c.addEventListener('mouseenter', () => {
    if (!canHover.matches) return;
    hoverTimer = setTimeout(() => { if (Date.now() > cardLock) openCard(c); }, 180);
  });
  c.addEventListener('mouseleave', () => clearTimeout(hoverTimer));
  c.addEventListener('focusin', () => openCard(c));
  c.addEventListener('click', e => { if (!c.classList.contains('open')) { e.preventDefault(); openCard(c); } });
});

// ----- Accueil : le parcours en fil -----
// Une seule étape ouverte à la fois (Stonal au départ). Ordinateur : au survol ; téléphone et clavier : au toucher ou à la touche Entrée.
const filItems = [...document.querySelectorAll('.fil-item')];
function openFil(item) {
  filItems.forEach(it => {
    const on = it === item;
    it.classList.toggle('open', on);
    it.querySelector('.fil-head').setAttribute('aria-expanded', on);
  });
}
filItems.forEach(it => {
  let hoverTimer = null;
  it.addEventListener('mouseenter', () => { if (canHover.matches) hoverTimer = setTimeout(() => openFil(it), 150); });
  it.addEventListener('mouseleave', () => clearTimeout(hoverTimer));
  it.querySelector('.fil-head').addEventListener('click', () => openFil(it));
});

// ----- Pages des applis : les étapes à côté du téléphone suivent l'animation (événements « demo-step » de demos.js) -----
document.querySelectorAll('.motion').forEach(m => {
  const steps = [...m.querySelectorAll('[data-step]')];
  const light = n => steps.forEach(s => s.classList.toggle('on', Number(s.dataset.step) === n));
  light(1);
  m.addEventListener('demo-step', e => light(e.detail));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) m.classList.add('still');
});
// Ordinateur + téléphone (Ma Collection) : la composition suit la largeur de sa colonne
document.querySelectorAll('.motion-devices').forEach(w => {
  const g = w.querySelector('.devices');
  const fit = () => g.style.setProperty('--g', Math.min(1, w.clientWidth / 620));
  fit();
  new ResizeObserver(fit).observe(w);
});

// ----- Mesure d'audience -----
// Une page = son chemin sans paramètres (?lang=, ?ref=…) pour ne pas éclater les chiffres ;
// la source (?ref=linkedin, utm_source…) reste lue par GoatCounter comme provenance.
window.goatcounter = {
  path: () => location.pathname.replace(/\/index\.html$/, '/') || '/',
};
if (GOATCOUNTER_CODE) {
  const gc = document.createElement('script');
  gc.async = true;
  gc.src = 'https://gc.zgo.at/count.js';
  gc.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.head.appendChild(gc);
}
// Clics vers les applis, comptés comme événements (affichés dans l'onglet Site de la page admin) :
// clic-demo… pour Ma Collection, routine-clic-demo… pour Routine, tripbook-clic-demo… pour Carnet de voyage, events-clic-ouvrir pour Tech Events SG
const CLICK_EVENTS = { signup: 'clic-creer-compte', login: 'clic-connexion', demo: 'clic-demo', open: 'clic-ouvrir' };
document.querySelectorAll('[data-app]').forEach(a => a.addEventListener('click', () => {
  const name = CLICK_EVENTS[a.dataset.app] && (a.dataset.appId ? `${a.dataset.appId}-` : '') + CLICK_EVENTS[a.dataset.app];
  if (name && window.goatcounter.count) window.goatcounter.count({ path: name, title: a.textContent.trim(), event: true });
}));
// Clics vers le profil LinkedIn (accueil et « Mon parcours »)
document.querySelectorAll('[data-linkedin]').forEach(a => a.addEventListener('click', () => {
  if (window.goatcounter.count) window.goatcounter.count({ path: 'clic-linkedin', title: 'LinkedIn', event: true });
}));
document.querySelectorAll('[data-github]').forEach(a => a.addEventListener('click', () => {
  if (window.goatcounter.count) window.goatcounter.count({ path: 'clic-github', title: 'GitHub', event: true });
}));
