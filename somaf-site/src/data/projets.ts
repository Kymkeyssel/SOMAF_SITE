import { S, u } from './images';
import { GAL_PROJETS } from './galeries';

export type Categorie = 'administratif' | 'educatif' | 'hotelier' | 'routes' | 'equipements';
export type Projet = {
  slug: string;
  titre: string;
  categorie: Categorie;
  statut: 'livre' | 'en-cours';
  lieu: string;
  region: string;
  annee?: string;
  client?: string;
  resume: string;
  travaux: string[];
  chiffres?: { k: string; v: string }[];
  image: string;
  galerie?: string[];
  coords: [number, number]; // [longitude, latitude]
  aConfirmer?: boolean;     // infos à valider avec le client
  phare?: boolean;
};

export const CATEGORIES: Record<Categorie, string> = {
  administratif: 'Bâtiments administratifs',
  educatif: 'Bâtiments éducatifs',
  hotelier: 'Bâtiments hôteliers',
  routes: 'Routes, ponts & ouvrages d’art',
  equipements: 'Équipements collectifs',
};

const TCE = ['Terrassement', 'Implantation', 'Gros œuvre', 'Second œuvre tout corps d’état', 'VRD'];

const PROJETS_BASE: Projet[] = [
  /* ---------- Chantiers en cours (ancien site) ---------- */
  {
    slug: 'comifac', titre: 'Siège de la COMIFAC', categorie: 'administratif', statut: 'en-cours',
    lieu: 'Yaoundé', region: 'Centre', client: 'Commission des Forêts d’Afrique Centrale',
    resume: 'Projet de construction du futur siège de la Commission des Forêts d’Afrique Centrale (COMIFAC), visité à plusieurs reprises par le ministre des Forêts et de la Faune et par la Direction générale du contrôle des marchés publics.',
    travaux: ['Installation du chantier', 'Coulage des semelles', 'Élévation de la fondation', 'Dallage du deuxième plancher', 'Bâche à eau et fosse septique (radier, voiles)', 'Local technique', 'Ascenseurs', 'Réseau d’assainissement', 'Faux plafond et lots technologiques', 'Habillage des façades', 'Revêtement bois de la salle de conférence', 'Peinture extérieure et éclairage'], image: S.comifac3d, galerie: [S.comifacSite, S.comifacVisite, S.comifacVisite2], coords: [11.52, 3.87],
  },
  {
    slug: 'cour-supreme-chambre-des-comptes', titre: 'Centre des archives de la Chambre des comptes', categorie: 'administratif', statut: 'en-cours',
    lieu: 'Nkozoa, Yaoundé', region: 'Centre', client: 'Cour suprême du Cameroun',
    resume: 'Construction du futur centre des archives de la Chambre des comptes de la Cour suprême du Cameroun, en deux blocs R+6 et R+7.',
    travaux: ['Terrassements et implantation générale', 'Couche de forme et essai de portance', 'Béton de propreté et radier', 'Massif et contrepoids de la grue', 'Poteaux, poutres et planchers', 'Platelage et ferraillage des dalles'], image: S.coursupreme, galerie: [S.vidCour], coords: [11.48, 3.95],
  },
  {
    slug: 'temple-du-centenaire-djoungolo', titre: 'Temple du centenaire — Église presbytérienne', categorie: 'administratif', statut: 'en-cours',
    lieu: 'Djoungolo, Yaoundé', region: 'Centre', client: 'Église presbytérienne camerounaise',
    resume: 'Construction du temple du centenaire de l’Église presbytérienne de Djoungolo.', travaux: TCE,
    image: S.djoungolo, coords: [11.53, 3.89],
  },
  {
    slug: 'extension-immeuble-minsante', titre: 'Extension de l’immeuble siège du MINSANTE', categorie: 'administratif', statut: 'en-cours',
    lieu: 'Yaoundé', region: 'Centre', client: 'Ministère de la Santé publique',
    resume: 'Construction d’un bâtiment SS+R+4 dans le cadre de l’extension de l’immeuble siège du ministère de la Santé publique.', travaux: [...TCE, 'Ferraillage du plancher haut RDC', 'Coffrage et coulage des voiles'],
    chiffres: [{ k: 'Gabarit', v: 'SS+R+4' }], image: S.minsante, coords: [11.51, 3.86],
  },
  {
    slug: 'universite-d-ebolowa', titre: 'Université d’Ebolowa', categorie: 'educatif', statut: 'en-cours',
    lieu: 'Ebolowa', region: 'Sud', client: 'MINESUP', aConfirmer: true,
    resume: 'Travaux de construction de l’Université d’Ebolowa, lot C.', travaux: ['Travaux de terrassement', 'Fouilles', 'Coulage des semelles', 'Ferraillage des amorces de longrines', 'Construction du magasin de chantier'],
    image: u('structureCrew'), coords: [11.15, 2.9],
  },

  /* ---------- Bâtiments administratifs livrés ---------- */
  {
    slug: 'siege-art', titre: 'Siège de l’Agence de Régulation des Télécommunications', categorie: 'administratif', statut: 'livre', phare: true,
    lieu: 'Yaoundé', region: 'Centre', client: 'ART',
    resume: 'Construction, par le Groupement ERDEM-SOMAF, de l’immeuble siège « Platinium » de l’Agence de Régulation des Télécommunications, boulevard du 20 Mai, en face de l’Hôtel Hilton. Inauguré le 20 octobre 2023 par le Premier ministre.',
    annee: 'Inauguré le 20 octobre 2023',
    travaux: ['Études géotechniques', 'Mise en place de la grue', 'Terrassement et reconstitution du sol', 'Gros béton, semelles et implantation', 'Remblais et compactage', 'Ferraillage et coulage des dalles', 'Façades principale, gauche et droite', 'Rampe d’accès véhicules', 'Galerie d’art et pavillon principal'], chiffres: [{ k: 'Statut', v: 'Inauguré' }],
    image: S.artBuilding, galerie: [S.art3d, S.artFondation, S.artInauguration, S.vidArt], coords: [11.5, 3.87],
  },

  /* ---------- Bâtiments éducatifs ---------- */
  {
    slug: 'iuc-akwa-douala', titre: 'Institut Universitaire de la Côte — Akwa', categorie: 'educatif', statut: 'livre', phare: true,
    lieu: 'Akwa, Douala', region: 'Littoral', client: 'IUC',
    resume: 'Construction et équipement d’un immeuble SS+R+7 abritant le campus annexe de l’Institut Universitaire de la Côte à Akwa, Douala.', travaux: [...TCE, 'Équipement'],
    chiffres: [{ k: 'Gabarit', v: 'SS+R+7' }], image: S.iuc, coords: [9.69, 4.05],
  },
  {
    slug: 'universite-ngaoundere-amphi-750', titre: 'Université de Ngaoundéré — Amphithéâtre 750 places', categorie: 'educatif', statut: 'livre',
    lieu: 'Ngaoundéré', region: 'Adamaoua', annee: 'Novembre 2007', client: 'MINESUP',
    resume: 'Construction et équipement d’un amphithéâtre de 750 places, d’un bâtiment R+1 pour bureaux et salles de classe, et aménagement extérieur. Réception solennelle par le Ministre de l’Enseignement supérieur.',
    travaux: [...TCE, 'Fourniture et pose d’équipements (chaises, tables, fauteuils)', 'Climatisation', 'Sonorisation'], chiffres: [{ k: 'Capacité', v: '750 places' }],
    image: S.falsh, coords: [13.58, 7.32],
  },
  {
    slug: 'universite-ngaoundere-egem', titre: 'Université de Ngaoundéré — EGEM', categorie: 'educatif', statut: 'livre',
    lieu: 'Ngaoundéré', region: 'Adamaoua', annee: '2017', client: 'MINESUP',
    resume: 'Construction d’un bloc pédagogique (amphithéâtre de 500 places) et des bureaux connexes de l’École de Géologie et d’Exploitation Minière (phase 01).', travaux: TCE,
    chiffres: [{ k: 'Amphithéâtre', v: '500 places' }], image: S.egem, coords: [13.6, 7.35],
  },
  {
    slug: 'universite-ngaoundere-esmv', titre: 'Université de Ngaoundéré — ESMV', categorie: 'educatif', statut: 'livre',
    lieu: 'Ngaoundéré', region: 'Adamaoua', client: 'MINESUP',
    resume: 'École des Sciences et de Médecine Vétérinaire.', travaux: TCE, image: S.esmv, coords: [13.55, 7.3],
  },
  {
    slug: 'universite-ngaoundere-laboratoires', titre: 'Université de Ngaoundéré — Laboratoires', categorie: 'educatif', statut: 'livre',
    lieu: 'Ngaoundéré', region: 'Adamaoua', client: 'MINESUP',
    resume: 'Laboratoires de la Faculté des sciences.', travaux: TCE, image: S.labo, coords: [13.57, 7.28],
  },
  {
    slug: 'universite-ngaoundere-falsh', titre: 'Université de Ngaoundéré — FALSH', categorie: 'educatif', statut: 'livre',
    lieu: 'Ngaoundéré', region: 'Adamaoua', client: 'MINESUP',
    resume: 'Amphithéâtre de 500 places de la Faculté des Arts, Lettres et Sciences Humaines.', travaux: TCE,
    chiffres: [{ k: 'Capacité', v: '500 places' }], image: S.falsh, coords: [13.59, 7.31],
  },
  {
    slug: 'universite-ngaoundere-ntic', titre: 'Université de Ngaoundéré — Centre des NTIC', categorie: 'educatif', statut: 'livre',
    lieu: 'Ngaoundéré', region: 'Adamaoua', annee: 'Avril 2009', client: 'MINESUP',
    resume: 'Construction du Centre des Nouvelles Technologies de l’Information et de la Communication de l’Université de Ngaoundéré.', travaux: TCE,
    image: u('glassFacade'), coords: [13.56, 7.33],
  },
  {
    slug: 'universite-ngaoundere-decanat', titre: 'Université de Ngaoundéré — Décanat', categorie: 'educatif', statut: 'livre',
    lieu: 'Ngaoundéré', region: 'Adamaoua', client: 'MINESUP', resume: 'Construction d’un bloc inter-facultés (décanat) à l’Université de Ngaoundéré.', travaux: ['Terrassement', 'Implantation', 'Gros œuvre', 'Second œuvre tout corps d’état'],
    image: u('towerBuilding'), coords: [13.58, 7.34],
  },
  {
    slug: 'ens-maroua', titre: 'École Normale Supérieure de Maroua', categorie: 'educatif', statut: 'livre', phare: true,
    lieu: 'Maroua', region: 'Extrême-Nord', client: 'MINESUP',
    resume: 'Construction de la bibliothèque, de l’administration, des bureaux des enseignants et de l’infirmerie de l’École Normale Supérieure de Maroua, ainsi que le terrassement et l’aménagement de ses accès et servitudes.', travaux: [...TCE, 'Terrassement général et plateformes des bâtiments', 'Aménagement des accès et servitudes'],
    image: S.ensMaroua, coords: [14.32, 10.59],
  },
  {
    slug: 'ens-bambili', titre: 'ENS Bambili — Bloc pédagogique', categorie: 'educatif', statut: 'livre',
    lieu: 'Bambili', region: 'Nord-Ouest', annee: 'Décembre 2008', client: 'MINESUP', resume: 'Construction et équipement d’un bloc pédagogique de l’École normale supérieure annexe de Bambili.', travaux: [...TCE, 'Fourniture et pose d’équipements (tables-bancs, bureaux, fauteuils)'],
    image: u('slabCrew'), coords: [10.25, 5.98],
  },
  {
    slug: 'universite-douala-fmsp', titre: 'Université de Douala — FMSP', categorie: 'educatif', statut: 'livre',
    lieu: 'Campus de Logbessou, Douala', region: 'Littoral', annee: 'Avril 2014', client: 'MINESUP',
    resume: 'Construction du bâtiment central R+3 de la Faculté de Médecine et des Sciences Pharmaceutiques de l’Université de Douala, campus de Logbessou (lot 1).', travaux: TCE,
    chiffres: [{ k: 'Gabarit', v: 'R+3' }], image: u('steelWorkers'), coords: [9.78, 4.08],
  },

  /* ---------- Hôtellerie ---------- */
  {
    slug: 'parliamentarian-flats-hotel', titre: 'Parliamentarian Flats Hotel', categorie: 'hotelier', statut: 'livre', phare: true,
    lieu: 'Buea', region: 'Sud-Ouest', annee: '2016', client: 'Assemblée nationale',
    resume: 'Construction, extension et équipement complet de l’hôtel pour la CAN 2016 : piscine, restaurant, court de tennis, salle de fitness.',
    travaux: [...TCE, 'Fourniture et pose d’équipements'], chiffres: [{ k: 'Évènement', v: 'CAN 2016' }],
    image: S.parlNight, galerie: [S.parlDay, S.parlPool, S.parlResto, S.parlTennis, S.parlGlobal, S.parlReception, S.parlCouloir, S.parlFitness], coords: [9.24, 4.15],
  },
  {
    slug: 'new-heaven-hotel', titre: 'New Heaven Hotel', categorie: 'hotelier', statut: 'livre',
    lieu: 'En face de l’ENSP, Yaoundé', region: 'Centre', client: 'New Heaven Hotel',
    resume: 'Construction et équipement d’un hôtel trois étoiles SS+R+4 en face de l’École Nationale Supérieure Polytechnique de Yaoundé.', travaux: [...TCE, 'Équipement'], chiffres: [{ k: 'Standing', v: '3 étoiles' }, { k: 'Gabarit', v: 'SS+R+4' }],
    image: S.heaven, coords: [11.55, 3.84],
  },
  {
    slug: 'centre-d-accueil-kribi', titre: 'Centre d’accueil de Kribi', categorie: 'hotelier', statut: 'livre',
    lieu: 'Kribi', region: 'Sud', resume: 'Construction d’un bâtiment R+1 de 22 chambres et une suite junior au centre d’accueil de Kribi.', travaux: TCE,
    chiffres: [{ k: 'Capacité', v: '22 ch. + 1 suite' }], image: S.kribi, galerie: [S.hotelOcean], coords: [9.91, 2.94],
  },

  /* ---------- Routes, ponts & ouvrages d'art ---------- */
  {
    slug: 'route-nomayos', titre: 'Route d’accès bitumée à la cimenterie de Nomayos', categorie: 'routes', statut: 'livre', phare: true,
    lieu: 'Nomayos', region: 'Centre', annee: '2018 – 2019', client: 'MINTP',
    resume: 'Bitumage des accès à la cimenterie CIMENCAM de Nomayos et de leurs bretelles, dans le département de la Méfou-et-Akono, avec construction de l’ouvrage d’art. Ouvrage mis en service.',
    travaux: ['Dégagement de l’emprise', 'Terrassements', 'Implantation et réalisation des dalots', 'Protection des talus par perrés maçonnés', 'Ferraillage, préfabrication et pose des caniveaux', 'Ouvrage d’art', 'Pose du bitume'],
    chiffres: [{ k: 'Montant', v: '4,6 Mds FCFA' }, { k: 'Statut', v: 'Mis en service' }],
    image: S.nomayos, galerie: [S.ouvrageArt], coords: [11.42, 3.82],
  },
  {
    slug: 'route-ngaoundere-belel', titre: 'Route Ngaoundéré – Belel', categorie: 'routes', statut: 'livre',
    lieu: 'Ngaoundéré – Belel', region: 'Adamaoua', annee: '2014', client: 'MINTP',
    resume: 'Travaux d’entretien de certaines routes principales en terre dans le réseau Nord-Cameroun, axe Ngaoundéré – Belel.', travaux: ['Déblais', 'Remblais', 'Arrosage', 'Compactage'],
    image: S.belel, coords: [14.43, 7.05],
  },
  {
    slug: 'routes-en-terre-programme-triennal', titre: 'Routes en terre — Programme triennal 2008-2010', categorie: 'routes', statut: 'livre',
    lieu: 'Réseau Nord', region: 'Nord', annee: 'Mai 2012', client: 'MINTP',
    resume: 'Entretien courant et/ou périodique de routes en terre du réseau prioritaire Nord (programme triennal 2008-2010), lot n° 3-NO.', travaux: ['Terrassement général (déblais, remblais)', 'Couche de roulement', 'Mise en forme de la plateforme', 'Ouvrages d’assainissement'],
    image: S.triennal, coords: [12.2, 4.6],
  },
  {
    slug: 'tcholire-guidjiba', titre: 'Route Tcholiré – Guidjiba', categorie: 'routes', statut: 'livre',
    lieu: 'Tcholiré – Guidjiba', region: 'Nord', client: 'MINTP', resume: 'Entretien courant et/ou périodique de routes en terre du réseau prioritaire Nord (programme triennal), axe Tcholiré – Guidjiba.',
    travaux: ['Terrassements', 'Chaussée'], image: u('roadAfrica'), coords: [14.17, 8.4],
  },
  {
    slug: 'route-bitumee-nyom', titre: 'Route bitumée de Nyom', categorie: 'routes', statut: 'livre',
    lieu: 'Nyom, Yaoundé', region: 'Centre', resume: 'Bitumage en enduit superficiel de tronçons de routes dans les quartiers de Nyom 1, Nyom 2, Ndjona Assi et Mindjomo. Chantier visité par le DRTP et le MINTP.', travaux: ['Fossés bétonnés', 'Imprégnation', 'Enduit superficiel', 'Pose de caniveaux'],
    image: u('rollerRoad'), coords: [11.56, 3.95],
  },
  {
    slug: 'pont-soum-soum', titre: 'Pont Soum Soum', categorie: 'routes', statut: 'livre', aConfirmer: true,
    lieu: 'Cameroun', region: '—', resume: 'Construction d’un pont sur la Soum-Soum.', travaux: ['Fondations', 'Tablier', 'Culées'],
    image: u('bridgeBeams'), coords: [11.9, 4.3],
  },
  {
    slug: 'snh-mvia-edea', titre: 'Projet SNH — Mvia par Edéa', categorie: 'routes', statut: 'livre',
    lieu: 'Mvia, Edéa', region: 'Littoral', annee: 'Mai 2014', client: 'Société Nationale des Hydrocarbures', resume: 'Réhabilitation de la voie d’accès en terre au site de la SNH situé à Mvia, par Edéa.',
    travaux: ['Terrassement général (déblais, remblais)', 'Couche de roulement', 'Mise en forme de la plateforme', 'Ouvrages d’assainissement'], image: u('excavatorAfrica'), coords: [10.13, 3.8],
  },
  {
    slug: 'clotures-primature', titre: 'Clôtures de la Primature', categorie: 'routes', statut: 'livre',
    lieu: 'Yaoundé', region: 'Centre', annee: 'Mai 2015', client: 'Services du Premier ministre', resume: 'Construction de la clôture autour des services du Premier ministre (412 ml de mur en béton armé et de grille, trois portails électriques) et de la clôture autour de sa résidence (450 ml de mur en béton armé, 430 ml de mur en agglos, 450 ml de grille, trois portails électriques).',
    travaux: ['Murs de clôture en béton armé', 'Murs en agglos', 'Fabrication et pose de grilles métalliques', 'Portails à ouverture électrique'], image: u('wallBuilders'), coords: [11.51, 3.89],
  },
  {
    slug: 'chantier-de-leboudi', titre: 'Chantier de Leboudi', categorie: 'routes', statut: 'livre', aConfirmer: true,
    lieu: 'Leboudi', region: 'Centre', resume: 'Réception provisoire du chantier de Leboudi.', travaux: ['Terrassements', 'Chaussée'],
    image: u('gravelCrew'), coords: [11.45, 3.98],
  },

  {
    slug: 'stations-de-pesage-bekoko', titre: 'Stations de pesage de Bekoko et Nkankanzock', categorie: 'routes', statut: 'livre',
    lieu: 'Bekoko / Nkankanzock', region: 'Littoral', annee: 'Décembre 2010', client: 'MINTP',
    resume: 'Réfection de stations de pesage de Bekoko, des voies d’accès et aires de circulation de la station de pesage de Nkankanzock.',
    travaux: ['Remblai', 'Préparation des plateformes', 'Mise en place du bitume', 'Construction de guérite'],
    image: u('asphaltNew'), coords: [9.62, 4.1],
  },
  {
    slug: 'routes-en-terre-programme-triennal-2005-2007', titre: 'Routes en terre — Programme triennal 2005-2007', categorie: 'routes', statut: 'livre',
    lieu: 'Réseau Nord', region: 'Nord', annee: 'Juillet 2009', client: 'MINTP',
    resume: 'Entretien courant et/ou périodique de routes en terre du réseau prioritaire Nord (programme triennal 2005-2007).',
    travaux: ['Terrassement général (déblais, remblais)', 'Couche de roulement', 'Mise en forme de la plateforme', 'Ouvrages d’assainissement'],
    image: u('dirtRoad'), coords: [13.8, 8.9],
  },
  {
    slug: 'routes-en-terre-programme-annuel-2009', titre: 'Routes en terre — Programme annuel 2009', categorie: 'routes', statut: 'livre',
    lieu: 'Réseau Nord', region: 'Nord', annee: '2009', client: 'MINTP',
    resume: 'Entretien courant et/ou périodique de routes en terre du réseau prioritaire Nord (programme annuel, exercice 2009).',
    travaux: ['Terrassement (déblais, remblais)', 'Couche de roulement', 'Mise en forme de la plateforme', 'Ouvrages d’assainissement'],
    image: u('roadAfrica'), coords: [13.4, 9.3],
  },

  /* ---------- Équipements collectifs ---------- */
  {
    slug: 'mountain-hotel-buea', titre: 'Mountain Hotel — Buea', categorie: 'equipements', statut: 'livre',
    lieu: 'Buea', region: 'Sud-Ouest', annee: '2017 – 2019', resume: 'Fourniture et pose d’équipements pour la CAN féminine 2017 et la CAN 2019.',
    travaux: ['Fourniture d’équipements', 'Pose', 'Mobilier'], image: S.mountain, coords: [9.25, 4.16],
  },
  {
    slug: 'equipement-parliamentarian-flats', titre: 'Parliamentarian Flats Hotel — Équipement', categorie: 'equipements', statut: 'livre',
    lieu: 'Buea', region: 'Sud-Ouest', resume: 'Équipement complet de l’hôtel : réception, chambres, couloirs, salle de fitness.',
    travaux: ['Fourniture d’équipements', 'Mobilier', 'Pose'], image: S.parlReception, galerie: [S.parlCouloir, S.parlFitness, S.parlEquip], coords: [9.23, 4.14],
  },
  {
    slug: 'assemblee-nationale', titre: 'Assemblée nationale — Équipement', categorie: 'equipements', statut: 'livre',
    lieu: 'Yaoundé', region: 'Centre', client: 'Assemblée nationale', resume: 'Installation du plancher, réfection des bureaux et équipement de la salle des commissions de l’Assemblée nationale.',
    travaux: ['Fourniture d’équipements', 'Mobilier', 'Pose'], image: S.parlEquip, coords: [11.52, 3.88],
  },
];

/**
 * Photos d’origine (ancien site) ajoutées en galerie ; la couverture Unsplash est remplacée
 * par une vraie photo du chantier dès qu’il en existe une.
 */
export const PROJETS: Projet[] = PROJETS_BASE.map((p) => {
  const g = GAL_PROJETS[p.slug] ?? [];
  if (!g.length) return p;
  const image = p.image.includes('unsplash') ? g[0] : p.image;
  const galerie = [...new Set([...(p.galerie ?? []).filter((x) => !x.includes('unsplash')), ...g])].filter((x) => x !== image);
  return { ...p, image, galerie };
});

export const enCours = PROJETS.filter(p => p.statut === 'en-cours');
export const livres = PROJETS.filter(p => p.statut === 'livre');
export const projet = (slug: string) => PROJETS.find(p => p.slug === slug)!;
