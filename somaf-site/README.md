# Groupe SOMAF — refonte du site (maquette Astro)

Maquette complète et navigable de la refonte de **groupesomaf.com** : 85 pages générées, tout le contenu de l'ancien site repris.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # site statique dans dist/
npm run preview  # sert dist/
```

Node 18.20+ (ou 20+) requis.

## Organisation

```
src/
├─ styles/global.css     Tokens (couleurs, typo), formes irrégulières, animations
├─ data/                 TOUT le contenu est ici (modifier sans toucher aux pages)
│  ├─ site.ts            Coordonnées, menus, chiffres clés, textes institutionnels
│  ├─ images.ts          Toutes les URL d'images (somaf = ancien site, unsplash = libres de droits)
│  ├─ projets.ts         35 références et chantiers → génère /projets/[slug]/
│  ├─ metiers.ts         7 métiers + catalogue d'engins → génère /metiers/[slug]/
│  └─ actualites.ts      22 actualités, vidéos, partenaires → génère /actualites/[slug]/
├─ components/           Header (méga-menu), Footer, PageHero, SubNav, ProjectCard,
│                        CameroonMap (carte schématique), Terrain (séparateurs en biais)
├─ layouts/Base.astro    Gabarit + script d'animations (révélations irrégulières, parallaxe, compteurs)
└─ pages/                Une page = un fichier
```

## Identité visuelle

| Rôle | Valeur |
|---|---|
| Vert SOMAF (relevé sur le logo) | `#008A25` |
| Orange SOMAF (relevé sur le logo) | `#F8720F` |
| Fond sombre corporate | `#0A1A10` |
| Titres | Barlow Condensed 600-800, capitales |
| Texte | Barlow 400-600 |
| Coins | 0 px partout ; chanfreins `.cut-tr / .cut-br / .cut-tl / .cut-bl` |

### Formes irrégulières (global.css)
- **Chanfreins** : `.cut-tr`, `.cut-br`, `.cut-tl`, `.cut-bl` (+ `.cut-lg`)
- **Coupes en biais** : `.slant-b`, `.slant-b2`, `.slant-t`, `.slant-tb`, `.img-slant-l/r`, `.img-trap`, composant `<Terrain />`
- **Blocs chevauchants** : `.overlap` > `.ov-media` + `.ov-panel` (`.rev` pour inverser)
- **Grille asymétrique** : `.mason` (12 colonnes, placements/décalages volontairement irréguliers)

### Animations (data-attributes)
- `data-reveal="up|left|right"` : apparition, délai/durée/rotation légèrement aléatoires
- `data-reveal="curtain|curtain-r|curtain-up"` : volet coloré oblique qui découvre l'élément
- `.draw` sur un `<svg>` : tracés « plan de chantier » qui se dessinent
- `data-speed="0.08"` : parallaxe différentielle
- `data-count="329"` : compteur
- Tout est désactivé si `prefers-reduced-motion`.

## À fournir / valider par le client (marqué ⚠ dans le code)
- Logo vectoriel (SVG/AI) — actuellement le PNG 208×128 de l'ancien site
- Photos HD originales (remplacer les URL `somaf(...)` par des fichiers dans `public/img/`)
- Forme juridique (SA ou SARL), RCCM, NIU, capital → `mentions-legales.astro`
- Chiffres clés (`STATS` dans `site.ts`), horaires, numéro WhatsApp, fax exact
- Organigramme réel, portrait et mot du fondateur
- Dates et détails manquants des références (`aConfirmer: true` dans `projets.ts`)
- Logos partenaires (autorisations)
- Offres d'emploi réelles (les offres de `carrieres.astro` sont fictives)

## Images
- Photos `groupesomaf.com` : chargées depuis l'ancien site (connexion requise).
- Photos Unsplash : licence Unsplash (usage commercial autorisé, attribution non obligatoire).
- Pour la production : télécharger toutes les images dans `public/img/` et utiliser `astro:assets` pour l'optimisation WebP/AVIF.

## Prochaines étapes suggérées
- Version anglaise (`/en/`) via i18n Astro
- Formulaires branchés (Formspree, API maison ou CMS)
- CMS headless (Decap, Strapi, Sanity) pour que le client gère références et actualités
- Redirections 301 des anciennes URL Joomla (`/index.php/...`)
