export const SITE = {
  name: 'Groupe SOMAF',
  baseline: 'Bâtiment & Travaux Publics',
  slogan: 'Notre expérience à votre service !',
  founded: 1995,
  address: 'Nkolfoulou, route Yaoundé–Soa, en face d’Hysacam',
  bp: 'B.P. 4393 Yaoundé — Cameroun',
  phone: '(+237) 242 67 09 12',
  phoneHref: 'tel:+237242670912',
  fax: '(+237) 242 67 67 70', // ⚠ l’ancien site affiche « 242 67 67 7 » (chiffre manquant) : à confirmer
  email: 'info@groupesomaf.com',
  emailAlt: 'groupsomaf@yahoo.fr', // tel qu’affiché sur l’ancien site
  whatsapp: '#', // ⚠ numéro à obtenir
  hours: 'Lun – Ven · 7h30 – 17h30 · Sam · 8h – 13h', // ⚠ à confirmer
  webmail: 'https://www.groupesomaf.com:2096/',
  director: 'MOUAFO Louis Marie',
  directorTitle: 'Assa’a Nwelah', // titre traditionnel, tel qu’écrit sur l’ancien site
};

/** Chiffres clés — ⚠ à valider avec le client avant mise en ligne */
export const STATS = [
  { n: 30, suffix: 'ans', label: 'd’expertise BTP au Cameroun, depuis 1995' },
  { n: 100, suffix: '+', label: 'engins dans notre parc matériel' },
  { n: 7, suffix: '', label: 'métiers, de la route à l’équipement' },
  { n: 10, suffix: '', label: 'régions couvertes, du Sud à l’Extrême-Nord' },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string; group?: string }[] };

export const NAV: NavItem[] = [
  {
    label: 'Le Groupe', href: '/groupe/',
    children: [
      { label: 'Qui sommes-nous ?', href: '/groupe/' },
      { label: 'Mission', href: '/groupe/mission/' },
      { label: 'Nos valeurs', href: '/groupe/valeurs/' },
      { label: 'Nos compétences', href: '/groupe/competences/' },
      { label: 'Organigramme', href: '/groupe/organigramme/' },
      { label: 'Implantation', href: '/groupe/implantation/' },
    ],
  },
  {
    label: 'Métiers & Services', href: '/metiers/',
    children: [
      { label: 'Les routes', href: '/metiers/routes/' },
      { label: 'Génie civil', href: '/metiers/genie-civil/' },
      { label: 'Bâtiments', href: '/metiers/batiments/' },
      { label: 'Parc matériel & location d’engins', href: '/metiers/parc-materiel/' },
      { label: 'Béton prêt à l’emploi', href: '/metiers/beton-pret-a-l-emploi/' },
      { label: 'Centrale d’enrobés', href: '/metiers/centrale-d-enrobes/' },
      { label: 'Import-export & équipement', href: '/metiers/import-export-equipement/' },
    ],
  },
  {
    label: 'Nos références', href: '/references/',
    children: [
      { group: 'Bâtiments', label: 'Bâtiments administratifs', href: '/references/?cat=administratif' },
      { group: 'Bâtiments', label: 'Bâtiments éducatifs', href: '/references/?cat=educatif' },
      { group: 'Bâtiments', label: 'Bâtiments hôteliers', href: '/references/?cat=hotelier' },
      { group: 'Infrastructures', label: 'Routes, ponts & ouvrages d’art', href: '/references/?cat=routes' },
      { group: 'Infrastructures', label: 'Équipements collectifs', href: '/references/?cat=equipements' },
    ],
  },
  { label: 'Chantiers en cours', href: '/references/chantiers-en-cours/' },
  {
    label: 'SOMAF en plus', href: '/actualites/',
    children: [
      { label: 'Évènementiels & actualités', href: '/actualites/' },
      { label: 'Carrière et emploi', href: '/carrieres/' },
      { label: 'Nos partenaires', href: '/partenaires/' },
      { label: 'Galerie d’images', href: '/galerie/' },
      { label: 'Vidéos', href: '/videos/' },
      { label: 'Sport', href: '/sport/' },
    ],
  },
];

export const CONTENT = {
  quiSommesNous: [
    'Créé en 1995, le GROUPE SOMAF est spécialisé dans le bâtiment, les travaux publics, l’import et l’export. En plus de son siège principal situé à Nkolfoulou sur la route de Soa, en face d’Hysacam, il est aussi représenté dans toutes les autres régions du pays.',
    'Le GROUPE SOMAF est l’une des grandes entreprises du génie civil au Cameroun et compte rester dans ce rang de leader. Nos collaboratrices, collaborateurs et partenaires sont notre force : notre groupe est construit autour d’un esprit d’équipe soudé par l’engagement individuel.',
    'Conscients des enjeux de l’heure, nous œuvrons pour le développement durable et l’amélioration des infrastructures au Cameroun. Le respect des procédures et des normes nous a permis d’acquérir la confiance de nos partenaires : nous sommes devenus un acteur reconnu et incontournable de notre secteur d’activité.',
  ],
  mission:
    'Devenir une référence incontournable au Cameroun et dans la sous-région CEMAC dans le domaine du Bâtiment et des Travaux Publics, de l’import-export et de l’équipement. La qualité innovante de nos ouvrages, services et produits est notre gage de pérennité.',
  valeursIntro: 'Le Groupe SOMAF œuvre principalement pour le développement durable. Nos engagements :',
  valeurs: [
    { t: 'Perfection', d: 'Recherche permanente de la perfection dans chaque ouvrage.' },
    { t: 'Excellence', d: 'La passion pour l’excellence guide nos équipes au quotidien.' },
    { t: 'Délais', d: 'Respect des délais d’exécution, engagement contractuel et moral.' },
    { t: 'Environnement', d: 'Protection de l’environnement et limitation de l’impact de nos chantiers sur les riverains et le milieu.' },
    { t: 'Remise en question', d: 'Remise en question permanente de nos méthodes de travail.' },
    { t: 'Personnel', d: 'Valorisation du personnel, première richesse du Groupe.' },
  ],
  competencesIntro: 'En plus des compétences requises dans notre secteur d’activité, des études aux corps d’état secondaires en passant par le gros œuvre, nous disposons de toutes les autres ressources hautement qualifiées et avant-gardistes :',
  competences: [
    'Des experts nationaux et internationaux',
    'Des ingénieurs hors hiérarchie',
    'Des diplômés des grandes écoles d’ingénierie et de travaux publics',
  ],
  implantation:
    'Le Groupe SOMAF intervient partout sur le territoire camerounais, aussi bien en milieu urbain que dans les zones enclavées. Fort de notre expérience, nos équipes déploient au quotidien toutes leurs compétences sur le triangle national.',
  carriere:
    'Nous nous sommes donné pour défi de détecter les aptitudes de personnes éloignées de l’emploi ou de nos métiers afin de leur apporter la qualification professionnelle requise. Pour y parvenir, le Groupe SOMAF offre des stages académiques, de perfectionnement et de pré-emploi, vecteurs de développement des nouvelles compétences exigées par la performance des grands ouvrages et des chantiers. Cette démarche permet de sélectionner les plus méritants et de les intégrer dans nos équipes en prenant en compte leur diversité. Réussir dans cette action permanente d’insertion est, pour nous, tout à la fois contribuer à un fort enjeu social et pouvoir répondre à de nouveaux besoins de recrutement et de fidélisation.',
  partenaires:
    'La rigueur et la qualité des ouvrages réalisés par le Groupe SOMAF au cours de ces dernières années lui ont valu la confiance d’organisations de grande renommée, qui lui ont confié des missions délicates et importantes.',
  sport:
    'Le GROUPE SOMAF, c’est aussi le bien-être des collaborateurs par la pratique d’une activité physique au travail, qui leur permet d’éviter le stress, de créer du lien avec leurs collègues et d’entretenir une bonne hygiène de vie.',
};
