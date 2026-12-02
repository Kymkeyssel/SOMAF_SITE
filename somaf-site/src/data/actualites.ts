import { S, u, somaf } from './images';
import { GAL_ACTUS } from './galeries';

export type Actu = {
  slug: string;
  titre: string;
  type: 'Chantier' | 'Visite officielle' | 'Cérémonie' | 'Distinction' | 'Vie interne';
  date?: string;
  /** Date telle qu’elle est connue quand le jour exact manque (ex. « Juillet 2023 »). */
  dateTexte?: string;
  resume: string;
  /** Texte complet de l’article (repris de l’ancien site quand il existe). */
  texte?: string[];
  image: string;
  galerie?: string[];
  video?: string;
};

/**
 * Les 20 évènementiels de l’ancien site (textes et photos d’origine). L’ancien site n’affichait pas de date pour la plupart des articles : ⚠ à compléter.
 */
const ACTUS_BASE: Actu[] = [
  {
    slug: 'inauguration-art', titre: 'Inauguration officielle du siège de l’ART', type: 'Cérémonie', date: '2023-10-20',
    resume: 'Le Premier ministre, Chef du Gouvernement, Joseph Dion Ngute, inaugure l’immeuble siège de l’Agence de Régulation des Télécommunications, construit par le Groupement ERDEM-SOMAF.',
    texte: [
      'Ci-dessous quelques images relatives à la cérémonie d’inauguration de l’immeuble siège de l’Agence de Régulation des Télécommunications (ART) par le Premier Ministre, Chef du Gouvernement, Joseph DION NGUTE.',
      'L’immeuble PLATINIUM incarne, ce 20 octobre 2023, au Boulevard du 20 Mai, l’ambition d’émergence du Cameroun. Ce joyau architectural témoigne des efforts fournis par le Groupement ERDEM-SOMAF en général et le GROUPE SOMAF en particulier.',
    ],
    image: S.artInauguration,
  },
  {
    slug: 'intronisation-fo-o-nkoho-feudjio', titre: 'Intronisation de S.M. Fo’o Nkoho Feudjio Francis', type: 'Cérémonie', date: '2023-07-27', dateTexte: '27 au 29 juillet 2023',
    resume: 'Sortie du La’akem et intronisation de Sa Majesté Fo’o NKOHO FEUDJIO Francis, Chef de 3e degré du village Nkoho, Groupement Bafou.',
    texte: ['Sortie du La’akem et intronisation de Sa Majesté Fo’o NKOHO FEUDJIO Francis, Chef de 3e degré du village Nkoho, Groupement Bafou, du 27 au 29 juillet 2023.'],
    image: S.visitePca,
  },
  {
    slug: 'fete-du-travail-2023', titre: 'Fête du travail 2023', type: 'Vie interne', date: '2023-05-01',
    resume: 'Défilé du Groupe SOMAF apprécié par le Ministre du Travail, suivi d’une réception offerte par l’Administrateur Directeur Général.',
    texte: [
      'Cette fête a pour but de sensibiliser le public sur les droits des travailleurs et de saluer leurs réalisations. Comme de coutume, le GROUPE SOMAF réunit ses employés afin de mieux la célébrer.',
      'Cette année, le défilé, apprécié par le Ministre du Travail en particulier et le public en général, s’est déroulé dans de très bonnes conditions. Une réception à la hauteur de son nom a été offerte par l’Administrateur Directeur Général et Officier de l’Ordre de la Valeur, Monsieur Louis Marie MOUAFO.',
    ],
    image: S.sport,
  },
  {
    slug: 'mise-en-service-route-nomayos', titre: 'Mise en service de l’autoroute de Nomayos', type: 'Cérémonie',
    resume: 'Cérémonie de mise en service de l’accès à la cimenterie CIMENCAM de Nomayos.',
    texte: ['Ci-dessous quelques images relatives à la cérémonie de mise en service de l’accès à la cimenterie (CIMENCAM) de Nomayos.'],
    image: S.nomayos,
  },
  {
    slug: 'officier-ordre-de-la-valeur', titre: 'Élévation au titre d’Officier de l’Ordre de la Valeur', type: 'Distinction',
    resume: 'L’Administrateur Directeur Général du Groupe SOMAF, MOUAFO Louis Marie, est élevé au rang d’Officier de l’Ordre National de la Valeur, à titre exceptionnel, par le Président de la République.',
    texte: [
      'L’Administrateur Directeur Général du Groupe SOMAF, MOUAFO Louis Marie, est élevé au rang d’Officier de l’Ordre National de la Valeur à titre exceptionnel par le Président de la République.',
      'Le Groupe SOMAF, sous la houlette de son Administrateur Directeur Général, MOUAFO Louis Marie, depuis plus de vingt-cinq ans, ne cesse d’inscrire son nom dans les livres d’or des entreprises citoyennes rompues à la tâche dans le domaine du génie civil en général, mais surtout dans le bâtiment et les travaux publics.',
      'C’est en reconnaissance de l’expertise de cette entreprise, mais surtout de sa capacité à travailler sous haute pression, que le Président de la République a décidé de décerner la prestigieuse médaille au grand coach de ce groupe, MOUAFO Louis Marie, pour sa témérité et sa perspicacité dans la gestion des marchés attribués à cette société.',
    ],
    image: S.visitePca,
  },
  {
    slug: 'ouverture-hotel-de-l-ocean', titre: 'Ouverture solennelle de l’Hôtel de l’Océan à Kribi', type: 'Cérémonie',
    resume: 'Quelques images de l’ouverture solennelle de l’Hôtel de l’Océan à Kribi.',
    texte: ['Ci-dessous quelques images de l’ouverture solennelle de l’Hôtel de l’Océan à Kribi.'],
    image: S.hotelOcean,
  },
  {
    slug: 'visite-pca-chantier-art', titre: 'Visite du PCA sur le chantier de l’ART', type: 'Visite officielle',
    resume: 'Visite de travail du Pr Justine Diffo, Présidente du Conseil d’administration de l’ART, sur le chantier du siège, en face de l’Hôtel Hilton de Yaoundé.',
    texte: ['Ci-dessous, quelques images de la visite de travail du Pr Justine DIFFO (PCA de l’ART) sur le chantier de construction de l’ART, situé en face de l’Hôtel Hilton de Yaoundé.'],
    image: S.visitePca,
  },
  {
    slug: 'visite-minmap-chantier-art', titre: 'Visite du MINMAP au chantier de l’ART', type: 'Visite officielle',
    resume: 'Le ministre délégué en charge des Marchés publics visite le chantier du siège de l’ART.',
    texte: ['Ci-dessous, quelques images de la visite du MINMAP au chantier de l’ART.'],
    image: S.artBuilding,
  },
  {
    slug: 'visite-administrateurs-art', titre: 'Visite des administrateurs de l’ART', type: 'Visite officielle',
    resume: 'Visite des administrateurs de l’ART dans le chantier de construction du futur siège de l’Agence de Régulation des Télécommunications.',
    texte: ['Visite des administrateurs de l’ART dans le chantier de construction du futur siège de l’Agence de Régulation des Télécommunications (ART).'],
    image: S.vidArt, video: somaf('/videos/art/visite1.mp4'),
  },
  {
    slug: 'premiere-visite-minfof-comifac', titre: 'Première visite du MINFOF au chantier COMIFAC', type: 'Visite officielle',
    resume: 'Visite du ministre des Forêts et de la Faune dans le chantier de construction du futur siège de la Commission des Forêts d’Afrique Centrale (COMIFAC).',
    texte: ['Visite du MINFOF dans le chantier de construction du futur siège de la Commission des Forêts d’Afrique Centrale (COMIFAC).'],
    image: S.comifacVisite, video: somaf('/videos/comifac/visite-du-minfof/visite-minfop-au-chantier-comifac-02.mp4'),
  },
  {
    slug: 'deuxieme-visite-minfof-comifac', titre: 'Deuxième visite du MINFOF au chantier COMIFAC', type: 'Visite officielle',
    resume: 'Nouvelle visite du ministre des Forêts et de la Faune dans le chantier du futur siège de la COMIFAC.',
    texte: ['Visite du MINFOF dans le chantier de construction du futur siège de la Commission des Forêts d’Afrique Centrale (COMIFAC).'],
    image: S.visiteMinfof2,
  },
  {
    slug: 'visite-president-comifac', titre: 'Visite du Président de la COMIFAC', type: 'Visite officielle',
    resume: 'Le Président de la COMIFAC, Dr Sanctus Niragira, accompagné du MINFOF Jules Doret Ndongo, visite le chantier du futur siège.',
    texte: [
      'Visite du Président de la COMIFAC, Dr SANCTUS NIRAGIRA (par ailleurs Ministre burundais de l’Environnement, de l’Agriculture et de l’Élevage), accompagné du MINFOF (Jules DORET NDONGO), dans le chantier de construction du futur siège de la Commission des Forêts d’Afrique Centrale.',
      'Appréciant la qualité des travaux, le Président et le MINFOF sont partis animés d’un sentiment de satisfaction, attendant avec impatience l’inauguration officielle du joyau architectural dès son achèvement.',
    ],
    image: S.visiteMinfof3,
  },
  {
    slug: 'visite-president-cour-supreme', titre: 'Visite du Président de la Cour suprême', type: 'Visite officielle',
    resume: 'Première visite du Président de la Cour suprême au chantier de la Chambre des comptes, à Nkozoa.',
    texte: ['Ci-dessous, quelques images de la première visite du Président de la Cour Suprême au chantier de la Chambre des Comptes.'],
    image: S.coursupreme,
  },
  {
    slug: 'reception-amphi-750', titre: 'Université de Ngaoundéré : réception solennelle de l’amphi 750', type: 'Cérémonie',
    resume: 'Réception solennelle, par le Ministre de l’Enseignement supérieur, des travaux de construction et d’équipement de l’amphithéâtre 750 places.',
    texte: ['Le GROUPE SOMAF présent aux grands évènements : cérémonie de réception solennelle des travaux de construction et d’équipement de l’amphi 750 de l’Université de Ngaoundéré par le Ministre de l’Enseignement supérieur.'],
    image: S.falsh,
  },
  {
    slug: 'visite-minsep-parliamentarian', titre: 'Buea : le MINSEP visite le Parliamentarian Hotel', type: 'Visite officielle',
    resume: 'Le Ministre des Sports et de l’Éducation physique visite le site des travaux d’extension et de mise à niveau du Parliamentarian Flats Hotel.',
    texte: [
      'Visite du site des travaux d’extension et de mise à niveau de l’hôtel Parliamentarian Hotel par le Ministre des Sports et de l’Éducation Physique.',
      'Au menu : visite du site et état des lieux, évaluation de l’état d’avancement des travaux, recommandations.',
    ],
    image: S.parlDay,
  },
  {
    slug: 'reception-provisoire-leboudi', titre: 'Réception provisoire du chantier de Leboudi', type: 'Cérémonie',
    resume: 'Réception provisoire des travaux du chantier de Leboudi.',
    texte: ['Ci-dessous, quelques images de la réception provisoire du chantier de Leboudi.'],
    image: u('gravelCrew', 1200),
  },
  {
    slug: 'elevation-du-pdg', titre: 'Élévation du PDG à titre exceptionnel par le Président de la République', type: 'Distinction',
    resume: 'Le PDG du Groupe SOMAF, Assa’a Nwelah MOUAFO Louis Marie, est élevé à la dignité de Chevalier de l’Ordre National de la Valeur à titre exceptionnel.',
    texte: [
      'Le PDG du Groupe SOMAF, Assa’a Nwelah MOUAFO Louis Marie, est élevé à la dignité de Chevalier de l’Ordre National de la Valeur à titre exceptionnel par le Président de la République.',
      'Le Groupe SOMAF, sous la houlette de son PDG, Assa’a Nwelah MOUAFO Louis Marie, depuis plus de vingt ans, ne cesse d’inscrire son nom dans les livres d’or des entreprises citoyennes rompues à la tâche dans le domaine du génie civil en général, mais surtout dans le bâtiment et les travaux publics.',
      'C’est en reconnaissance de l’expertise de cette entreprise, mais surtout de sa capacité à travailler sous haute pression, que le Président de la République, par le truchement du Ministre d’État, Ministre du Tourisme et des Loisirs, a décidé de décerner la prestigieuse médaille au grand coach de ce groupe, Assa’a Nwelah MOUAFO Louis Marie, pour sa témérité et sa perspicacité dans la gestion des marchés attribués à cette société.',
    ],
    image: S.base,
  },
  {
    slug: 'fete-du-travail-2018', titre: 'Fête du travail 2018', type: 'Vie interne', date: '2018-05-01',
    resume: 'Comme chaque année, le personnel du Groupe SOMAF célèbre avec effervescence et couleurs la fête du travail.',
    texte: ['Comme il est de tradition chaque année, le personnel du GROUPE SOMAF célèbre avec effervescence et couleurs la fête du travail. La présence de nombreux invités de marque et l’engouement du personnel traduisent à suffisance la mission citoyenne et l’environnement cosmopolite dans lequel cette entreprise exerce ses activités. Le rendez-vous est pris pour 2019.'],
    image: S.sport,
  },
  {
    slug: 'fete-du-travail-2016', titre: 'Fête du travail 2016', type: 'Vie interne', date: '2016-05-01',
    resume: 'Le personnel en effervescence aux couleurs de la 130e édition de la fête du travail, à Yaoundé, Buea, Ngaoundéré et Meiganga.',
    texte: [
      'Le personnel en effervescence aux couleurs de la 130e édition de la fête du travail, le 1er mai 2016, dans tous ses démembrements à travers le triangle national.',
      'Au niveau de la Base principale, qui est en même temps la Direction Générale située à Nkolfoulou à Yaoundé sur l’axe Yaoundé – Soa, le personnel et les invités de marque étaient au rendez-vous.',
      'À Buea, tout le personnel du Groupe SOMAF a assisté avec faste au défilé, suivi d’une grande réception à la base du Parliamentarian Hotel et d’un pique-nique dans un petit coin tranquille de la ville.',
      'À Ngaoundéré, tout le personnel était au rendez-vous. Malgré la forte pluie qui a interrompu le match de football de gala la veille, la participation du Groupe SOMAF au défilé a témoigné de notre enracinement dans cette région du pays à travers les chantiers de l’EGEM, des laboratoires, de l’ESMV et de la FALSH. À Meiganga, la fête était à l’image de celle de Ngaoundéré.',
    ],
    image: S.sport,
  },
  {
    slug: 'fete-du-travail-2015', titre: 'Fête du travail 2015', type: 'Vie interne', date: '2015-05-01',
    resume: 'Le Directeur Général, le personnel et les invités de marque célèbrent la 129e édition de la fête internationale du travail.',
    texte: ['Entouré de tous ses collaborateurs, et dans un esprit d’équipe, le Directeur Général du Groupe SOMAF, le personnel et les invités de marque ont célébré la 129e édition de la fête internationale du travail avec beaucoup d’optimisme.'],
    image: S.sport,
  },
];

/** Galeries d’origine ; la couverture devient une vraie photo de l’évènement quand elle était générique. */
export const ACTUS: Actu[] = ACTUS_BASE.map((a) => {
  const g = GAL_ACTUS[a.slug] ?? [];
  if (!g.length) return a;
  const generic = a.image.includes('unsplash') || a.image === S.sport || (a.image === S.visitePca && a.slug !== 'visite-pca-chantier-art');
  return { ...a, image: generic ? g[0] : a.image, galerie: g };
});

export const VIDEOS = [
  { t: 'Coulage du plancher haut, étage 2 — R+7', img: S.vidCour, src: somaf('/videos/cour-supreme/coulage-plancher-etage-2-R+7.mp4'), d: 'Chambre des comptes — Cour suprême' },
  { t: 'Visite des administrateurs de l’ART', img: S.vidArt, src: somaf('/videos/art/visite1.mp4'), d: 'Siège de l’ART' },
  { t: 'Première visite du MINFOF au chantier COMIFAC', img: S.vidMinfof, src: somaf('/videos/comifac/visite-du-minfof/visite-minfop-au-chantier-comifac-02.mp4'), d: 'Siège de la COMIFAC' },
  { t: 'Terrassement des fondations — COMIFAC', img: S.vidTerrassement, src: somaf('/videos/comifac/terrassement/terassement-des-fondations-chantier-comifac.mp4'), d: 'Siège de la COMIFAC' },
];

/** Partenaires et logos repris de l’ancien site (21 logos). */
const L = (f: string) => somaf('/images/partenaires/' + f);
export const PARTENAIRES = [
  { s: 'MINTP', n: 'Ministère des Travaux publics', logo: L('logo_mintp_cameroun.jpg') },
  { s: 'MINDUH', n: 'Ministère de l’Habitat et du Développement urbain', logo: L('logo-Minduh.png') },
  { s: 'MINESUP', n: 'Ministère de l’Enseignement supérieur', logo: L('Logo-Minesup.png') },
  { s: 'MINEDUB', n: 'Ministère de l’Éducation de base', logo: L('logo minedub.png') },
  { s: 'MINESEC', n: 'Ministère des Enseignements secondaires', logo: L('logo MINESEC.png') },
  { s: 'MINDEF', n: 'Ministère de la Défense', logo: L('logo_mindef_cameroun.jpg') },
  { s: 'MINSANTE', n: 'Ministère de la Santé publique', logo: L('logo_minsante_cameroun.jpg') },
  { s: 'PRIMATURE', n: 'Services du Premier ministre', logo: L('logo_primature_cameroun.jpg') },
  { s: 'SIC', n: 'Société Immobilière du Cameroun', logo: L('logo_sic_cameroun.jpg') },
  { s: 'SNH', n: 'Société Nationale des Hydrocarbures', logo: L('logo_snh_cameroun.jpg') },
  { s: 'BAD', n: 'Banque africaine de développement', logo: L('logo_bad.jpg') },
  { s: 'TRACTAFRIC', n: 'Tractafric Equipment', logo: L('logoTrtactafric.png') },
  { s: 'NEW HEAVEN', n: 'New Heaven Hotel', logo: L('Logo heaven avec 3 etoiles.jpeg') },
  { s: 'UBa', n: 'Université de Bamenda', logo: L('logo_universite_bamenda.jpg') },
  { s: 'UDo', n: 'Université de Douala', logo: L('logo_universite_douala.jpg') },
  { s: 'UDs', n: 'Université de Dschang', logo: L('logo_universite_dschang.jpg') },
  { s: 'UN', n: 'Université de Ngaoundéré', logo: L('logo_universite_gaoundere.jpg') },
  { s: 'UMa', n: 'Université de Maroua', logo: L('logo_universite_maroua.jpg') },
  { s: 'UY I', n: 'Université de Yaoundé I', logo: L('logo_universite_yaounde1.jpg') },
  { s: 'UY II', n: 'Université de Yaoundé II', logo: L('logo_universite_yaounde2.jpg') },
];
