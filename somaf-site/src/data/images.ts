/**
 * Toutes les images du site sont référencées ici : remplace une URL pour changer
 * l'image partout. Deux sources :
 *  - somaf(...)  : photos de l’ancien site groupesomaf.com, rapatriées (redimensionnées
 *                  à 1600 px max) dans /public/somaf/ en gardant leur chemin d’origine.
 *                  Les originaux HD du client pourront les remplacer au même chemin.
 *  - unsplash(...): photos libres de droits (licence Unsplash, usage commercial autorisé,
 *                  sans attribution obligatoire), seulement là où l’ancien site n’a pas de photo.
 */
export const somaf = (path: string) => '/somaf' + encodeURI(path);
export const unsplash = (id: string, w = 1800, h?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=78&w=${w}${h ? `&h=${h}` : ''}`;

export const LOGO = somaf('/templates/themesomaf2018/images/object784227337.png');

/* Ambiances (Unsplash) */
export const U = {
  asphaltNew: 'photo-1693019108329-1889fb170f2e',      // route neuve, finisseur
  paver: 'photo-1706712637075-f47fb47548f2',           // finisseur d'enrobé
  paverCrew: 'photo-1708117390188-d1547de962be',       // équipe + compacteur
  roadAfrica: 'photo-1613463918637-3574cd5d34c0',      // route africaine
  roadSavanna: 'photo-1542545610-eb10cb0e8591',        // route en savane
  gravelCrew: 'photo-1667844551497-686b8847986f',      // ouvriers, granulats
  dirtRoad: 'photo-1527436446415-a2db1025f089',        // piste en terre
  bridgeCable: 'photo-1559843788-693858bf7338',
  bridgeDeck: 'photo-1633363961301-4f100a78e92d',
  bridgeBeams: 'photo-1569925457326-59b1c3611227',
  slabCrew: 'photo-1541888946425-d81bb19240f5',
  steelWorkers: 'photo-1587582423116-ec07293f0395',
  siteAerial: 'photo-1504307651254-35680f356dfd',
  loader: 'photo-1629807473015-41699c4471b5',
  excavatorRocks: 'photo-1580901369227-308f6f40bdeb',
  excavator: 'photo-1630288214173-a119cf823388',
  excavatorAfrica: 'photo-1583024011792-b165975b52f5',
  rebarCrew: 'photo-1531834685032-c34bf0d84c77',
  rebarWorker: 'photo-1582540730843-f4418d96ccbe',
  craneDusk: 'photo-1485083269755-a7b559a4fe5e',
  craneSky: 'photo-1539269071019-8bc6d57b0205',
  aerialTruck: 'photo-1623428454599-0b106ed85f67',
  aerialSite: 'photo-1723107638858-331404b1a09a',
  wallBuilders: 'photo-1668609268461-4f6a15269ff1',
  workshop: 'photo-1551356522-dea94b68b81f',
  haulTruck: 'photo-1622645636770-11fbf0611463',
  dumper: 'photo-1629807472592-2649bfa09f9c',
  interchange: 'photo-1508916319692-80a99da75692',
  glassFacade: 'photo-1621831337128-35676ca30868',
  roller: 'photo-1660508597900-f19ae2dc6b65',
  rollerRoad: 'photo-1595734939818-f4e0d44957df',
  rebarAerial: 'photo-1591645321243-3adc1e75cfdc',
  towerBuilding: 'photo-1429497419816-9ca5cfb4571a',
  slabAerial: 'photo-1640101086894-7d70c3e70179',
  craneTower: 'photo-1569169513673-2cecbfc943a9',
  structureCrew: 'photo-1565008447742-97f6f38c985c',
};

/* Photos du site actuel (groupesomaf.com) */
export const S = {
  base: somaf('/images/entree-base-principale.jpg'),
  centrale: somaf('/images/centrale/CENTRALE.png'),
  artBuilding: somaf('/images/chantiers-en-cours/art/actuel2/art1.jpg'),
  art3d: somaf('/images/ACCamera_3.jpg'),
  artFondation: somaf('/images/chantiers-en-cours/art/FONDATION/GROS PLAN FONDATION.PNG'),
  artInauguration: somaf('/images/evenements/inauguration-art/24.png'),
  comifac3d: somaf('/images/chantiers-en-cours/comifac/COMIFAC 3D.jpg'),
  comifacSite: somaf('/images/chantiers-en-cours/comifac/actuel7/1-ok.jpg'),
  comifacVisite: somaf('/images/chantiers-en-cours/comifac/visite-du-minfop/DSCN4836.JPG'),
  comifacVisite2: somaf('/images/chantiers-en-cours/comifac/visite-du-minfop/visite-minfop-au-chantier-comifac-01.JPG'),
  coursupreme: somaf('/images/chantiers-en-cours/cour-supreme/futur-batiment/FUTURE-CHAMBRE-DES-COMPTES.png'),
  djoungolo: somaf('/images/chantiers-en-cours/djoungolo/maquette/3-maquette.jpeg'),
  minsante: somaf('/images/chantiers-en-cours/minsante/maquette/2.jpeg'),
  iuc: somaf('/images/references/iuc/CAMPUS-AKWA.jpg'),
  ensMaroua: somaf('/images/references/ens-maroua/finitions/ens_de_maroua.jpg'),
  egem: somaf('/images/chantiers-en-cours/uvn-egem/juin-2017/EGEM-VUE-DE-FACE.jpeg'),
  esmv: somaf('/images/chantiers-en-cours/uvn-esmv/ESMV - UNIVERSITE DE NGAOUNDERE.jpeg'),
  labo: somaf('/images/chantiers-en-cours/uvn-labo/LABO---UNIVERSITE-DE-NGAOUNDERE-2.jpg'),
  falsh: somaf('/images/chantiers-en-cours/unv-falsh/FALSH - UNIVERSITE DE NGAOUNDRE-01.jpg'),
  parlNight: somaf('/images/references/buea/parliamentarian-flats-hotel/construction/construction-paliamentariant-flats-hotel-vue-face-noctune.jpg'),
  parlPool: somaf('/images/references/buea/parliamentarian-flats-hotel/construction/construction-paliamentariant-flats-hotel-piscine.jpg'),
  parlResto: somaf('/images/references/buea/parliamentarian-flats-hotel/construction/construction-paliamentariant-flats-hotel-restaurant.jpg'),
  parlDay: somaf('/images/references/buea/parliamentarian-flats-hotel/construction/construction-paliamentariant-flats-hotel-vue-face-jour.jpg'),
  parlGlobal: somaf('/images/references/buea/parliamentarian-flats-hotel/construction/construction-paliamentariant-flats-hotel-vue-globale.jpg'),
  parlLeft: somaf('/images/references/buea/parliamentarian-flats-hotel/construction/construction-paliamentariant-flats-hotel-vue-gauche.jpg'),
  parlTennis: somaf('/images/references/buea/parliamentarian-flats-hotel/construction/construction-paliamentariant-flats-hotel-cours de tenis.jpg'),
  parlReception: somaf('/images/references/buea/parliamentarian-flats-hotel/equipement/Parliamentarian flats Hotel (Reception).jpg'),
  parlCouloir: somaf('/images/references/buea/parliamentarian-flats-hotel/equipement/Equipement Parliamentarian flats (couloir).jpg'),
  parlFitness: somaf('/images/references/buea/parliamentarian-flats-hotel/equipement/Equipement Parliamentarian flats hotel  (Fitness 2).jpg'),
  parlEquip: somaf('/images/references/buea/parliamentarian-flats-hotel/equipement/Equipement Parliamentaraint flats.jpg'),
  mountain: somaf('/images/references/buea/mountain-hotel/Equipement Mountain Hotel .jpg'),
  heaven: somaf('/images/HEAVEN_HOTEL_4.jpg'),
  kribi: somaf('/images/chantiers-en-cours/kribi/centre-accueil/encours/2.jpeg'),
  hotelOcean: somaf('/images/evenements/hotel-ocean/14.jpeg'),
  nomayos: somaf('/images/chantiers-en-cours/route-nomayos/finalisation/d.jpeg'),
  ouvrageArt: somaf('/images/ouvrage-art/OUVRAGE-ART-v2.png'),
  douala: somaf('/images/chantiers-en-cours/douala/2.jpeg'),
  belel: somaf('/images/baniere/chantier-en-cours/route-belel-arrosage.jpg'),
  triennal: somaf('/images/baniere/chantier-en-cours/route-trienal-deblais-remblais.JPG'),
  sport: somaf('/images/evenements/sport/1.PNG'),
  visiteMinfof2: somaf('/images/evenements/visite2-minfof-comifac/21.JPG'),
  visiteMinfof3: somaf('/images/evenements/visite3-minfof-comifac/16.JPG'),
  visitePca: somaf('/images/evenements/visite-pca-art/nice.jpeg'),
  vidCour: somaf('/videos/cour-supreme/1.png'),
  vidArt: somaf('/videos/art/visite-administrateur-art.png'),
  vidMinfof: somaf('/videos/comifac/visite-du-minfof/visite-minfop-au-chantier-comifac-02.png'),
  vidTerrassement: somaf('/videos/comifac/terrassement/terassement-des-fondations-chantier-comifac.jpg'),
};

export const u = (key: keyof typeof U, w = 1800, h?: number) => unsplash(U[key], w, h);
