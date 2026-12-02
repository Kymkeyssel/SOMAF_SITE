import { S, u, somaf } from './images';
import type { Categorie } from './projets';

export type Metier = {
  slug: string; num: string; titre: string; court: string; accroche: string;
  intro: string; points: { t: string; d: string }[]; image: string; image2: string;
  categorie?: Categorie; cta: string;
};

export const METIERS: Metier[] = [
  {
    slug: 'routes', num: '01', titre: 'Les routes', court: 'Routes en terre et bitumées',
    accroche: 'Du tracé au tapis d’enrobé.',
    intro: 'Le Groupe SOMAF réalise des routes en terre et bitumées, en milieu urbain comme dans les zones les plus enclavées du pays.',
    points: [
      { t: 'Création de routes', d: 'Ouverture de nouveaux axes et désenclavement.' },
      { t: 'Études', d: 'Études techniques, topographie et dimensionnement.' },
      { t: 'Déblais', d: 'Terrassements en déblai, purges et évacuation.' },
      { t: 'Remblais', d: 'Mise en œuvre et compactage des couches de forme.' },
      { t: 'Bitumage', d: 'Couches de base et imprégnation.' },
      { t: 'Revêtement', d: 'Enrobés produits dans notre centrale de Nkolfoulou.' },
    ],
    image: u('asphaltNew'), image2: S.belel, categorie: 'routes', cta: 'Demander une étude',
  },
  {
    slug: 'genie-civil', num: '02', titre: 'Génie civil', court: 'Ouvrages de toutes tailles',
    accroche: 'Du micro-chantier au gros œuvre.',
    intro: 'Nous réalisons des ouvrages de génie civil de toutes tailles. Du micro-chantier au gros œuvre, nous assurons toutes les phases du projet.',
    points: [
      { t: 'Gros œuvre', d: 'Structures porteuses, fondations, voiles et dalles.' },
      { t: 'Moyen œuvre', d: 'Ouvrages intermédiaires et équipements techniques.' },
      { t: 'Mini œuvre', d: 'Interventions ciblées et ouvrages de proximité.' },
      { t: 'Ouvrages d’art', d: 'Ponts, dalots et ouvrages hydrauliques.' },
    ],
    image: u('bridgeBeams'), image2: S.artFondation, categorie: 'routes', cta: 'Parler à un ingénieur',
  },
  {
    slug: 'batiments', num: '03', titre: 'Bâtiments', court: 'Clés en main',
    accroche: 'Bâtiments publics et privés, livrés clés en main.',
    intro: 'Construction et réhabilitation de bâtiments publics et privés : sièges administratifs, universités, hôtels. Nous livrons des ouvrages clés en main.',
    points: [
      { t: 'Construction neuve', d: 'Immeubles jusqu’à SS+R+7 et plus.' },
      { t: 'Réhabilitation', d: 'Remise à niveau et extension de bâtiments existants.' },
      { t: 'Tous corps d’état', d: 'Gros œuvre, second œuvre et VRD.' },
      { t: 'Clés en main', d: 'De l’étude à l’équipement complet.' },
    ],
    image: u('craneTower'), image2: S.iuc, categorie: 'administratif', cta: 'Lancer mon projet',
  },
  {
    slug: 'parc-materiel', num: '04', titre: 'Parc matériel & location', court: 'Une centaine d’engins',
    accroche: 'Une centaine d’engins à votre disposition.',
    intro: 'Riche d’une centaine d’engins, le parc matériel du Groupe SOMAF équipe nos chantiers et est également proposé à la location à nos partenaires.',
    points: [
      { t: 'Terrassement', d: 'Bulldozers, pelles chargeuses, tractopelles, niveleuses.' },
      { t: 'Compactage', d: 'Compacteurs à rouleau lisse et à pied de mouton.' },
      { t: 'Transport', d: 'Camions d’agrégats, plateaux, fourgons, porte-chars.' },
      { t: 'Levage & béton', d: 'Grues, centrales à béton, bétonnières, répandeuses.' },
    ],
    image: u('loader'), image2: somaf('/images/engins/engin-buldozer.JPG'), cta: 'Demander une location',
  },
  {
    slug: 'beton-pret-a-l-emploi', num: '05', titre: 'Béton prêt à l’emploi', court: 'Livré sur chantier',
    accroche: 'Un béton maîtrisé, livré dans les plus brefs délais.',
    intro: 'Le béton prêt à l’emploi est un béton fabriqué en centrale, à partir de ciment, de granulats, d’eau et d’adjuvants, puis livré sur chantier prêt à être mis en œuvre. Il garantit une qualité constante et un gain de temps considérable.',
    points: [
      { t: 'Composition maîtrisée', d: 'Dosages précis de ciment, granulats et eau.' },
      { t: 'Adjuvants', d: 'Plastifiants, retardateurs ou accélérateurs selon l’ouvrage.' },
      { t: 'Pompage', d: 'Mise en œuvre par pompe à plus de 40 m de hauteur.' },
      { t: 'Livraison rapide', d: 'Sur vos chantiers dans les plus brefs délais.' },
    ],
    image: u('rebarCrew'), image2: u('slabAerial'), cta: 'Commander du béton',
  },
  {
    slug: 'centrale-d-enrobes', num: '06', titre: 'Centrale d’enrobés', court: 'Production à Nkolfoulou',
    accroche: 'Notre propre béton bitumineux.',
    intro: 'Le Groupe SOMAF dispose de sa propre centrale de production d’enrobés à Nkolfoulou, qui fabrique le béton bitumineux destiné au revêtement des routes.',
    points: [
      { t: 'Production intégrée', d: 'Maîtrise de la qualité et des délais d’approvisionnement.' },
      { t: 'Béton bitumineux', d: 'Formulations adaptées au trafic et au climat.' },
      { t: 'Vente aux partenaires', d: 'Fourniture d’enrobés pour d’autres chantiers.' },
    ],
    image: S.centrale, image2: u('paver'), cta: 'Nous consulter',
  },
  {
    slug: 'import-export-equipement', num: '07', titre: 'Import-export & équipement', court: 'Fourniture et pose',
    accroche: 'Équiper les ouvrages que nous construisons.',
    intro: 'Le Groupe SOMAF assure l’import-export, la fourniture et la pose de mobilier et d’équipements pour les hôtels, les administrations et les amphithéâtres.',
    points: [
      { t: 'Hôtellerie', d: 'Équipement complet de chambres, réceptions et espaces de loisirs.' },
      { t: 'Institutions', d: 'Mobilier de l’Assemblée nationale et des administrations.' },
      { t: 'Enseignement', d: 'Sonorisation, climatisation et mobilier d’amphithéâtres.' },
    ],
    image: S.parlReception, image2: S.mountain, categorie: 'equipements', cta: 'Demander un devis',
  },
];

export const ENGINS = [
  { t: 'Bulldozer', img: somaf('/images/engins/engin-buldozer.JPG'), cat: 'Terrassement' },
  { t: 'Compacteur Bomag', img: somaf('/images/engins/engin-compacteur-bomag-pour-location.jpg'), cat: 'Compactage' },
  { t: 'Compacteur à rouleau lisse', img: somaf('/images/engins/engin-compacteur-lisse.JPG'), cat: 'Compactage' },
  { t: 'Mini-compacteur', img: somaf('/images/engins/engin-compacteur-mini.jpg'), cat: 'Compactage' },
  { t: 'Porte-char', img: somaf('/images/engins/engin-camion-porte-char.JPG'), cat: 'Transport' },
  { t: 'Camion-citerne', img: somaf('/images/engins/engin-camion-citerne.jpg'), cat: 'Transport' },
  { t: 'Camion d’agrégats', img: somaf('/images/engins/engin-camion-transport-agregat1.jpg'), cat: 'Transport' },
  { t: 'Camion plateau', img: somaf('/images/engins/engin-camion-plateua.JPG'), cat: 'Transport' },
  { t: 'Fourgon', img: somaf('/images/engins/engin-camion-fourgon.JPG'), cat: 'Transport' },
  { t: 'Pelle chargeuse', img: u('loader', 900), cat: 'Terrassement' },
  { t: 'Pelle hydraulique', img: u('excavator', 900), cat: 'Terrassement' },
  { t: 'Tombereau', img: u('dumper', 900), cat: 'Transport' },
];

export const TYPES_ENGINS = ['Grues', 'Bulldozers', 'Pelles chargeuses', 'Tractopelles', 'Niveleuses', 'Répandeuses', 'Compacteurs à rouleau lisse', 'Compacteurs à pied de mouton', 'Camions d’agrégats', 'Camions plateaux', 'Fourgons', 'Porte-chars', 'Centrales à béton', 'Pick-up', 'Bétonnières'];

/** Textes d’origine des pages métiers de l’ancien site (repris tels quels, orthographe corrigée). */
export const TEXTES_METIERS: Record<string, string[]> = {
  routes: [
    'Le Groupe SOMAF est spécialisé dans les routes en terre et bitumées grâce à des engins modernes et performants, des conducteurs disciplinés et une Direction expérimentée qui ne cesse de mettre son savoir-faire au service du développement durable.',
    'Notre intervention est orientée vers la création des routes, les études, les déblais, les remblais, le bitumage et le revêtement des routes.',
  ],
  'genie-civil': [
    'Autonomie, indépendance : le Groupe SOMAF dispose des moyens humains et matériels qui lui offrent la capacité de réaliser, où et quand il faut, des chantiers de génie civil, qu’il s’agisse de gros, moyen ou mini œuvre.',
    'Conscients de notre potentiel et de la qualité de notre personnel, nous réalisons des prestations techniques pour la plus grande satisfaction de nos clients. Du micro-chantier au gros œuvre, nous assurons toutes les phases du projet, coordonnons tous les corps de métier et appliquons toutes les techniques, même les plus avancées, dans un souci permanent de respect des délais et de maîtrise des coûts.',
  ],
  batiments: [
    'Nos compétences avérées en bâtiments font de nous une référence incontournable. En fonction des besoins, nous apportons une réponse spécifique et/ou personnalisée à tous les projets de construction ou de réhabilitation des bâtiments publics et privés.',
    'En somme, nous mettons à la disposition de nos partenaires des bâtiments clés en main.',
  ],
  'parc-materiel': [
    'L’ensemble des machines et engins qui constituent notre parc matériel tient une place toute particulière dans la veille stratégique du Groupe SOMAF. Riche d’une centaine d’engins et soutenu par un investissement régulier, le parc constitue un des piliers de notre indépendance et de notre réactivité dans la réalisation de divers chantiers.',
    'Outre les usages internes, le Groupe met aussi ses engins à la disposition de ses partenaires sous forme de location : grues à usage multiple, bulldozers, pelles chargeuses, tractopelles, niveleuses, répandeuses, compacteurs à rouleaux lisses et à pieds de mouton, camions de transport d’agrégats, camions plateaux, camions fourgons, porte-chars, centrales à béton, pick-up et bétonnières.',
  ],
  'beton-pret-a-l-emploi': [
    'Le béton est un mélange de ciment, d’eau et de granulats en proportions différentes selon le type de béton souhaité. En plus de ces trois constituants, on peut ajouter des éléments complémentaires, les adjuvants, incorporés pendant le malaxage, qui renforcent certaines propriétés du béton.',
    'Le béton prêt à l’emploi est une forme de béton directement mise à disposition du chantier. Loin d’être anodin, l’ajout d’adjuvants permet d’influer sur de nombreuses caractéristiques du béton : sa résistance mécanique, sa résistance aux chocs, sa maniabilité… Il est donc important de bien choisir les adjuvants en fonction du climat de l’ouvrage et de l’usage souhaité.',
    'Quels que soient vos projets de construction ou de réhabilitation de bâtiments, nous vous fournissons un béton dans les plus brefs délais, répondant aux strictes exigences en matière de sécurité et de respect de l’environnement.',
  ],
  'centrale-d-enrobes': [
    'La centrale d’enrobage de Nkolfoulou a pour fonction de fabriquer, à partir de granulats constituant la charge d’une part, et d’huiles bitumineuses constituant le liant d’autre part, un béton bitumineux destiné au revêtement des routes et aires de roulement.',
  ],
};
