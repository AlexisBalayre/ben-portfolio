# CLAUDE.md · Portfolio Benjamin Balayre

Site CV personnel bilingue (FR/EN) de Benjamin Balayre, déployé en production sur Vercel.

Le volet créatif ne vit **pas** ici : la photo a ses propres sites, sous le nom de
**Benevolence** : [Benevolence Studio](https://studio.benevolence.fr) pour les prestations,
[Benevolence Gallery](https://benevolence.fr) pour les tirages. Ce site-ci en dit le minimum
sur une page dédiée, `/benevolence`, qui pose le contexte et ouvre les deux portes : offres,
réalisations, devis et fiches de tirages restent sur leurs sites, jamais recopiés ici.

---

## Repères de travail

- **Plan et statut** : `hub.yaml` à la racine, hors suivi parce que ce dépôt est public ; le lire par `hub_plan` (projet `ben-portfolio`).
- **Journal** : pas de fichier de journal dédié.
- **Audits** : `audits/AAAA-MM-JJ-<type>.md`, jamais commités.
- **Terminé** : `yarn lint` et `yarn build` passent et la CI est verte. Depuis Next.js 16, le build ne relit plus le style du code : `yarn lint` le fait à part.

## Ce que le site promet, et à qui

C'est la phrase contre laquelle se juge tout le reste (pages, titres, boutons) :

> Le site présente Benjamin Balayre, consultant Strategy & Transformation chez Capgemini Invent, à un recruteur, un client ou un pair qui veut le situer, et l'invite à télécharger son CV ou à lui écrire. Les projets et Benevolence en sont les preuves, pas une offre à vendre.

### Les pages et l'action attendue de chacune

| Page | Ce qu'elle doit faire | Action attendue |
|---|---|---|
| `/` | situer Benjamin en quelques secondes : poste, parcours, projets | télécharger le CV, ou écrire (liens « M'écrire » et LinkedIn sous les boutons, puis pied de page) |
| `/projets` | montrer ce qu'il construit à côté de son poste | ouvrir un projet en ligne |
| `/benevolence` | dire ce qu'est Benevolence, sans recopier ses sites | partir vers le studio ou la galerie |
| `/associativeCareer` | raconter l'engagement étudiant, en second plan | revenir au parcours ou au CV |
| `/mentions-legales` | tenir les obligations | aucune |
| 404 | ne pas perdre le visiteur | revenir à l'accueil ou au CV |

Toutes les pages existent en anglais sous `/en`. Le contact passe par un lien mail, sous les boutons de l'accueil et dans le pied de page, présent partout : **le site n'a aucun formulaire**. L'ancre `#contact` est posée sur la colonne « Me contacter », pas sur le pied de page entier : sur téléphone cette colonne vient en dernier, et le lien s'arrêtait avant l'adresse.

### Contenu, adresse, audience

- **Contenu** : les textes vivent dans `public/locales/{fr,en}/common.json`, la structure dans `public/assets/data/*.json`, les photos dans `public/assets/images/`, les CV dans `public/assets/documents/`. **Les CV et les images de partage se refont, ils ne se retouchent pas** : leur source est dans `sources/`, voir **CV et images de partage** plus bas. La pile d'un projet se relève dans son `hub.yaml`, jamais de mémoire.
- **Adresse canonique** : `https://benjamin.balayre.com`, sans `www` (le sous-domaine n'existe pas). Cloudflare redirige `http` vers `https` en 301 et pose HSTS.
- **Audience : aucune mesure, par choix.** Pas d'outil d'audience, donc ni cookie, ni bandeau, ni traceur : les mentions légales le disent. En poser un (Vercel Web Analytics, sans cookie) se décide avec Benjamin, et change les mentions légales dans le même commit.

### Obligations légales

- **Mentions légales** (éditeur, hébergeur) : `/mentions-legales`, liée depuis le pied de page de chaque page.
- **Données personnelles** : le site n'en collecte aucune. Restent les journaux techniques de l'hébergeur et de Cloudflare, que les mentions légales nomment.
- **Cookies et traceurs** : aucun. La CSP de `next.config.mjs` n'autorise ni script ni connexion vers un autre domaine.
- **Vente, conditions générales, médiateur** : sans objet, le site ne vend rien.
- **Accessibilité** : aucune obligation légale pour un site personnel. Le site tient tout de même 4,5:1, le clavier seul et un lien d'évitement (voir **Lisibilité** plus bas).

**Cloudflare injecte deux scripts que le dépôt ne contient pas** : le décodage des adresses mail protégées (`/cdn-cgi/.../email-decode.min.js`) et un pont WebMCP (`/.webmcp/bridge.js`, environ 40 ko, qui interroge `/mcp`). Ils sont servis depuis le domaine du site, donc la CSP les laisse passer. Ce sont des réglages de la zone Cloudflare, pas du code : les retirer se fait dans son tableau de bord.

---

## Stack technique

- **Framework** : Next.js 16 (Pages Router, pas App Router), compilé avec webpack : les scripts `dev` et `build` passent `--webpack`, parce que `next.config.mjs` porte un bloc `webpack` et que Next.js 16 prend Turbopack par défaut. Passer à Turbopack se décide à part : il réécrit toute la feuille de style, donc les pages se relisent à l'œil
- **React** : 19
- **Langage** : TypeScript (strict)
- **CSS** : Tailwind CSS 4 + DaisyUI 5 (thème custom `mytheme`), par le greffon PostCSS `@tailwindcss/postcss`. Plus de `tailwind.config.ts` : les dossiers lus, le thème et la palette se déclarent en tête de `src/styles/globals.css`. Voir **Direction artistique** plus bas
- **i18n** : next-i18next 16, react-i18next 18 et i18next 27 (FR par défaut, EN secondaire), trois paquets qui se montent ensemble. Depuis next-i18next 16, le Pages Router s'importe depuis `next-i18next/pages` et `next-i18next/pages/serverSideTranslations` : la racine du paquet sert l'App Router
- **Animations** : Framer Motion pour le titre des pages intérieures, le menu et le fondu d'entrée ; du CSS pour le reste
- **Icons** : Heroicons, et les logos de `public/assets/svg/`
- **Navigateurs suivis** : `browserslist` dans `package.json`, à partir de Chrome et Edge 99, Firefox 97 et Safari 15.4. En dessous, les couches CSS (`@layer`) n'existent pas et la feuille de Tailwind 4 ne s'applique pas : descendre plus bas ne servirait à rien. `globals.css` répète les bleus et les surfaces dans `@theme` pour que ces navigateurs, sans `color-mix()`, gardent les gris transparents
- **Police** : Plus Jakarta Sans **auto-hébergée** via `next/font/local` (fichier variable latin dans `src/fonts/`). Ne pas repasser sur `next/font/google` : le build redeviendrait dépendant du réseau
- **Deploy** : Vercel (production), branche `main`. Yarn est versionné (`.yarn/releases/`, lu par `yarnPath`) : sans lui, Vercel ignorait `packageManager`, prenait Yarn 1 et servait d'autres versions que celles du lockfile

---

## Structure du projet

```
ben-portfolio/
├── src/
│   ├── pages/                    # Routes Next.js (Pages Router)
│   │   ├── index.tsx             # Accueil : héros + 3 chapitres (parcours, image, associatif)
│   │   ├── associativeCareer.tsx # Parcours associatif : héros, sommaire, 3 chapitres (données)
│   │   ├── projets.tsx           # Projets indépendants en détail (description, pile, lien)
│   │   ├── benevolence.tsx       # Benevolence : le studio, la galerie, deux portes sortantes
│   │   ├── _app.tsx              # Wrapper global (ErrorBoundary, Header, Footer, fonts)
│   │   └── _document.tsx         # Document HTML custom (lang, favicon)
│   ├── components/
│   │   ├── ui/                   # Socle de la DA : toute section neuve passe par là
│   │   │   ├── Section.tsx       # Surface + rythme vertical + container + apparition
│   │   │   ├── SectionHeading.tsx# Titre + chapô, rien au-dessus
│   │   │   ├── PageHero.tsx      # Héros de page intérieure (photo + voile encre)
│   │   │   ├── Action.tsx        # actionClasses() : géométrie unique des boutons
│   │   │   ├── motion.ts         # EASE, VIEWPORT, fadeUp, fadeIn, stagger
│   │   │   └── index.ts          # Ré-exports
│   │   ├── Header.tsx            # Header fixe (hauteur = --header-h) + burger mobile
│   │   ├── Footer.tsx            # Footer encre : identité, navigation, contact, réseaux
│   │   ├── JourneyDetail.tsx     # Onglets Formation / Expérience au-dessus de Timeline
│   │   ├── Timeline.tsx          # Timeline verticale en `details`, imbrique les échanges
│   │   ├── ParallelTimeline.tsx  # Frise Gantt formation / expérience + repère « aujourd'hui »
│   │   ├── ProjectCards.tsx      # Les projets menés en indépendant, en liste éditoriale
│   │   ├── AssociativePreview.tsx# Aperçu du parcours associatif sur l'accueil
│   │   ├── AssoChapter.tsx       # Un engagement associatif, piloté par la donnée
│   │   ├── LanguageSwitcher.tsx  # Switcher FR/EN
│   │   ├── MetaHeader.tsx        # Meta tags SEO par page (dont viewport)
│   │   └── ErrorBoundary.tsx     # Error boundary global
│   ├── data/
│   │   └── journey.ts            # Typage et dérivations des JSON parcours (source unique)
│   ├── hooks/
│   │   ├── index.ts              # Re-exports des hooks
│   │   ├── useOutsideClick.ts    # Fermeture dropdown au clic extérieur
│   │   └── useParallax.ts        # Offset parallax au scroll
│   ├── styles/
│   │   └── globals.css           # CSS global (importé dans _app.tsx)
│   └── fonts/
│       └── PlusJakartaSans-latin-variable.woff2  # Police auto-hébergée (next/font/local)
├── public/
│   ├── assets/
│   │   ├── data/                 # JSON de contenu (associations, experiences, formation, skills)
│   │   ├── documents/            # CVs PDF (FR + EN)
│   │   ├── images/               # Images optimisées AVIF/WebP (~45 Mo)
│   │   └── svg/                  # Composants React de logos SVG (GitHub, LinkedIn, Instagram, Discord, YouTube)
│   ├── locales/
│   │   ├── fr/common.json        # Toutes les traductions françaises
│   │   └── en/common.json        # Toutes les traductions anglaises
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── sources/                      # Ce dont sortent les CV et les images de partage
│   ├── cv-fr.html, cv-en.html    # Le texte des deux CV
│   ├── cv.css                    # Leur mise en page commune
│   ├── og.html                   # L'image de partage, dans les deux langues
│   └── generer.sh                # Refait les deux PDF et les deux images
├── next.config.mjs               # Config Next.js (i18n, images remote patterns, webpack)
├── eslint.config.mjs             # Config ESLint, au format plat (eslint-config-next)
├── next-i18next.config.js        # Config i18n (fr par défaut)
├── postcss.config.js             # Greffon PostCSS de Tailwind 4 ; sa config vit dans src/styles/globals.css
└── tsconfig.json                 # Path alias ~~ → racine, @ → src/
```

---

## Alias de chemin

```ts
import Component from '~~/src/components/Component';
import data from '~~/public/assets/data/data.json';
```

Deux alias sont définis dans `tsconfig.json` :

- `~~/*` → racine du projet (`["./*"]`), utilisé partout dans le code actuel, y compris pour les composants (`~~/src/components/...`)
- `@/*` → dossier `src` (`["./src/*"]`), déclaré mais pas encore utilisé

---

## Internationalisation (i18n)

- Toutes les clés de traduction sont dans `public/locales/{fr,en}/common.json`
- Chaque page utilise `getStaticProps` avec `serverSideTranslations(locale, ['common'])`
- Hook : `const { t } = useTranslation('common')`, importé de `next-i18next/pages`
- Une traduction vide compte comme absente depuis i18next 27 : la page affiche le français, sinon le nom de la clé. Pour ne rien afficher, ne pas appeler `t()`, plutôt que de laisser une valeur vide
- Locale par défaut : **fr**
- Les URLs sans préfixe sont en français (`/associativeCareer`), en anglais : `/en/associativeCareer`

Pour ajouter une clé :
1. Ajouter dans `public/locales/fr/common.json`
2. Ajouter la traduction dans `public/locales/en/common.json`
3. Utiliser `{t('section.key')}` dans le composant

---

## Données JSON (contenu statique)

Tous les contenus dynamiques sont dans `public/assets/data/` :

| Fichier | Contenu |
|---|---|
| `experiences.json` | Expériences professionnelles et projets menés à côté (Timeline, frise, chapitre Mes projets) |
| `formation.json` | Formations (Timeline, frise) |
| `associations.json` | Engagements associatifs (frise, aperçu de l'accueil). Les dates vivent dans `roles[]`, pas au niveau de l'entrée |
| `projects.json` | Projets vidéo/photo (YouTube embeds) |
| `tech.json` | Compétences tech (carousel dans Header ou autre) |

Modifier ces fichiers suffit pour mettre à jour le contenu, sans toucher aux composants.

**Attention** : pour `experiences.json` et `formation.json`, le texte affiché vient **toujours** des locales (`experiences.<id>.title` / `.description` / `.period` / `.short`). Le JSON ne porte que la structure :

| Champ | Utilisé par | Rôle |
|---|---|---|
| `id`, `logo` | `Timeline` | clé de traduction et logo rond |
| `period` | (aucun) | mémo lisible ; l'affichage passe par la locale |
| `nature` | `ParallelTimeline` | surtitre en petites majuscules sur la barre, clé de `journey.nature.*` (`cursus`, `exchange`, `internship`, `freelance`, `permanent`) |
| `start`, `end` | `ParallelTimeline` | `"AAAA-MM"`, **borne de fin exclusive** (le mois qui suit le dernier mois actif). Sans `start`, ou sans `end` pour une entrée terminée, l'entrée n'apparaît pas dans la frise |
| `ongoing` | `ParallelTimeline` | l'activité se poursuit : **pas de `end`**, la barre s'arrête d'elle-même quelques mois après le jour J (`RUNWAY`), avec flèche « → » et dégradé de fuite. La frise se recale ainsi seule sur la date du jour, sans retoucher le JSON |
| `integratedIn` | `ParallelTimeline` | *(experiences.json)* id du cursus : le stage passe dans la voie **Formation**, sous-groupe « Stages intégrés au cursus », au lieu de la voie Expérience |
| `track` | `ParallelTimeline`, `src/data/journey.ts` | *(experiences.json)* `"projects"` : l'entrée rejoint la voie **Projets** de la frise et la grille du chapitre « Mes projets » de l'accueil |
| `nature: "project"` | `src/data/journey.ts` | l'entrée est un projet, pas un poste : elle sort de la timeline des expériences pour n'être racontée que dans le chapitre « Mes projets ». Une carte de projet a en plus les clés `kind` et `card` |
| `url` | `PhotoProjects` | lien externe affiché en pied de carte projet |
| `roles[]` | `ParallelTimeline` | *(associations.json)* un objet `{ role, start, end }` par année scolaire. La frise dessine un segment par mandat, coupé à chaque rentrée de septembre, et affiche le rôle dessus. `role` est une clé de `associative.roles.*` |
| `exchanges[]` | `Timeline` + `ParallelTimeline` | *(formation.json)* échanges menés **pendant** ce cursus : sous-branche dans la timeline, segment bleu vif à l'intérieur de la barre dans la frise |

Ajouter une entrée = 1 bloc dans le JSON + les clés `title`, `description`, `period`, `short` dans `fr/common.json` **et** `en/common.json`.

Le parcours associatif suit le même principe : la liste `ASSOS` en tête de `src/pages/associativeCareer.tsx` décrit les trois engagements (logo, blocs, rôles, liens) et alimente à la fois le sommaire et les chapitres.

`projects.json` et `tech.json` ne sont importés par aucun composant à ce jour. `tech.json` liste encore des compétences blockchain qui ne correspondent à rien de réel : à nettoyer ou supprimer.

---

## Composants : conventions

- Tous les composants sont en `.tsx` dans `src/components/` ; le socle de la DA est dans `src/components/ui/`
- Chargement dynamique (`next/dynamic`) pour tout ce qui est sous la ligne de flottaison, mais **jamais pour le héros**, qui est le LCP de la page
- Les images utilisent toujours `next/image` avec `fill` ou `width/height`, un `sizes` quand `fill` est utilisé, et un `alt` renseigné (`alt=""` pour une image purement décorative)
- `quality` ne peut prendre qu'une valeur déclarée dans `images.qualities` de `next.config.mjs` (75, 80, 85, 90). Toute autre valeur fait planter le rendu
- Les intégrations tierces (YouTube) se chargent au clic, jamais au chargement de la page
- Les liens externes ont systématiquement `target="_blank" rel="noopener noreferrer"`
- Les icônes SVG inline ont `aria-hidden="true"` ; les liens icône-only ont un `aria-label`

---

## Direction artistique

DA « bleu nuit, sobre » (refondue le 05/12/2026 pour retirer les tics de site généré). Trois règles portent tout le reste.

### 1. Trois surfaces, jamais plus

| Ton | Classe | Usage |
|---|---|---|
| `paper` | `bg-base-100` (`#ffffff`) | fond par défaut |
| `mist` | `bg-base-200` (`#f3f5f8`) | section alternée, panneaux |
| `ink` | `bg-secondary` (`#14213d`) | footer, voiles photo |

`base-300` (`#e2e6ec`) sert aux filets et bordures. **Aucune couleur de fond en dur** (`bg-white`, `bg-gray-100`, `bg-[#0c0c0c]`) : passer par les tons.

### 2. Deux familles chromatiques

- **Bleu = académique.** `primary` `#1f3d7a` (marine : cursus, actions principales, liens), `accent` `#3d5fa8` (ardoise : échanges internationaux, repères). Deux bleus choisis pour ce site, pas ceux de la palette par défaut de Tailwind, tous deux au-dessus de 4,5:1 sur le papier.
- **Ambre = professionnel.** `amber-600/100` pour les expériences salariées dans la frise.
- **Teal = mes projets.** `teal-600/100` pour la voie Projets, ce que je construis pour mon compte.
- **Violet = engagement associatif.** `violet-600/100` pour la voie Associatif.
- **Encre = structure.** `secondary` `#14213d` pour le texte (`base-content`), les surfaces sombres et le repère « aujourd'hui ».

### 3. Rien qui fasse « gabarit »

Ce que les sites générés répètent partout, et que ce site ne fait plus :

- **Pas d'ornement au-dessus des titres** : ni numéro `01`, ni surtitre en capitales espacées, ni icône. Le titre dit de quoi parle la section.
- **Pas de capitales pour les petits libellés** : nature d'un projet, période, intitulé de colonne s'écrivent en minuscules, en `text-sm`. Seules les barres de la frise gardent leurs petites capitales, qui y portent une information.
- **Pas de cartes identiques** : les projets sont une liste en rangées, les offres et les engagements sont posés sur un filet, sans boîte ni ombre. Une ombre ne reste que là où un élément flotte au-dessus d'un autre (le menu mobile).
- **Un seul mouvement par page** : le titre des pages intérieures qui se dévoile mot à mot. Pas d'apparition au défilement, pas de carte qui se soulève au survol, pas de rideau entre les pages. Les mouvements qui répondent à un geste (onglets, « Lire la suite », menu) restent.
- **Boutons rectangulaires** (`rounded-md`), sans soulèvement ni ombre. La flèche ↗ ne se met que sur un lien qui quitte le site.

### Primitives : à utiliser, pas à recomposer

```tsx
import { Section, SectionHeading, PageHero, actionClasses } from '~~/src/components/ui';

<Section id="parcours" tone="mist" size="lg">
  <SectionHeading title={t('journey.title')} lead={t('journey.subtitle')} />
  …
</Section>
```

| Primitive | Rôle |
|---|---|
| `<Section>` | surface (`tone`), rythme vertical (`size`), container. `contained={false}` pour un contenu pleine largeur ; `reveal` (désactivé par défaut) pour une apparition au défilement |
| `<Container>` | colonne `max-w-5xl px-5 sm:px-8`, même gouttière partout |
| `<SectionHeading>` | titre + chapô, décliné clair/`ink` via `tone` |
| `<PageHero>` | héros de page intérieure : photo plein cadre, voile encre plus dense en bas, titre en bas à gauche animé mot à mot |
| `actionClasses(variant, tone, size, extra)` | `solid` \| `outline` \| `quiet` × `light` \| `dark` × `md` \| `sm`. **Tous** les boutons du site en viennent |
| `motion.ts` | `EASE`, `VIEWPORT`, `fadeUp`, `fadeIn`, `stagger` : une seule courbe, un seul seuil |

### Rayons

`rounded-md` (boutons, photos, portrait) · `rounded-lg` (panneaux : frise, fiches du parcours, menu mobile) · `rounded-xl` (blocs internes) · `rounded-full` (pastilles, avatars de logo, sélecteurs) · `rounded-md` / `rounded` (barres et pastilles de la frise) · `rounded-sm` (tirages fine art, volontairement anguleux).

### Header

Sa hauteur est la variable CSS `--header-h` (`3.5rem`), lue par `scroll-padding-top` sur `html`, qui arrête toutes les ancres sous le header. Changer la hauteur du header = changer cette seule variable. Ne pas ajouter de `scroll-mt` à une section : les deux marges s'additionnent, et l'ancre s'arrêtait deux fois trop bas.

**Il occupe toute la largeur de l'écran**, sans colonne centrale : l'identité se cale à gauche, la nav au centre, langue et CV à droite, avec une gouttière qui s'ouvre à `lg`. Les deux groupes latéraux partagent `flex-1`, ce qui centre la nav sur l'écran et non sur la place qui reste. Le métier sous le nom ne s'affiche qu'à partir de `xl`, la seule largeur où il tient en entier : mieux vaut pas de surtitre qu'un surtitre coupé au milieu d'un mot. Le groupe de droite ne prend `flex-1` qu'à `lg`, là où il y a une nav à centrer ; en dessous il ne prend que sa place et laisse tout le reste à l'identité. C'est le seul élément du site en pleine largeur, le corps des pages garde sa colonne `max-w-5xl`.

Deux autres règles portent son allure. **La page courante se signale par un filet accent sous le mot**, pas par une pastille pleine : la barre reste une ligne de texte. La pastille pleine ne survit que dans le tiroir mobile, où les entrées forment une liste. Les deux formes vivent dans `MENU_SHAPE`, une entrée par variante (`bar`, `drawer`), qui porte aussi les couleurs actives et au repos et décide si l'icône s'affiche : elle est réservée au tiroir, la barre s'en passe. **Le filet du bas n'apparaît qu'au décollage** : tant que la page est en haut, le header n'a pas de bordure et se confond avec le héros ; passé 8 px de défilement, la bordure et une ombre légère le détachent du contenu qui passe dessous.

---

## Commandes

```bash
yarn dev        # Serveur de dev sur http://localhost:3000 (webpack)
yarn build      # Build de production (webpack), relit aussi les types
yarn start      # Serveur de production
yarn lint       # ESLint 10, configuré dans eslint.config.mjs
```

Node.js requis : **24.x**, la version que Vercel lit dans `engines` (sans borne haute, il passerait seul à la suivante). Package manager : **yarn** (v3.6.4).

---

## Déploiement (Vercel)

- Branch de production : `main`
- Chaque push sur `main` déclenche un déploiement automatique
- Les images locales sont servies depuis `/public/assets/images/` (AVIF/WebP via Next.js)
- Images distantes : aucune n'est autorisée. `next.config.mjs` ne déclare pas de `remotePatterns`, parce qu'un hôte ouvert ferait de `/_next/image` un relais d'optimisation pour n'importe quelle image. Si une image distante devient nécessaire, la déclarer avec un `pathname` précis, jamais un hôte nu

**Ne jamais committer :**
- `images_original_backup/` (backup de 243 Mo, supprimé)
- Fichiers `.env` ou secrets

---

## Pages et navigation

Chaque page suit la même partition : héros → chapitres → footer. Les chapitres ne portent plus de numéro depuis la refonte du 05/12/2026 : `SectionHeading` ne rend qu'un titre et son chapô.

| Route | Chapitres | Ancres |
|---|---|---|
| `/` | héros → Parcours → Mes projets → Vie associative | `#parcours`, `#projets`, `#associatif` |
| `/projets` | titre → un article par projet | `#<id>` du projet (`#relive`, `#seed4soft`, `#benevolence`) |
| `/benevolence` | héros → le studio → la galerie → les deux portes | `#studio`, `#gallery`, `#devis` |
| `/associativeCareer` | héros → sommaire → ISEP Live → Vizion BDE → ISEP Drone | `#engagements`, `#iseplive`, `#vizion`, `#isepdrone` |

Le chapitre **Parcours** de l'accueil enchaîne la frise (vue d'ensemble) puis `JourneyDetail`, deux onglets qui posent Expérience et Formation au même endroit. **L'onglet Expérience s'ouvre par défaut** : c'est ce qu'un recruteur ou un client vient lire (audit UX du 05/12/2026). Les ancres historiques `#education` et `#experience` restent valides : elles sélectionnent l'onglet correspondant.

**Tout le texte du parcours est dans la page servie.** Les deux panneaux d'onglets y sont, l'inactif seulement masqué (`hidden`), et chaque étape de `Timeline` est un `details` : la première, donc le poste actuel, arrive ouverte. Ne pas revenir à un rendu conditionné par un état React ni à une apparition depuis `opacity: 0` : l'expérience n'était alors lisible ni sans JavaScript, ni par la plupart des robots d'IA (audits du 26/12/2026). Au clavier, les onglets se parcourent aux flèches.

Le chapitre **Mes projets** présente l'activité indépendante : les projets menés à côté (refonte **Seed4Soft**, produit web **ReLive**, boutique **Benevolence**). Chaque rangée porte son propre lien sortant, et le chapitre finit sur une seule porte, « Voir les projets en détail », vers `/projets`. La photo et la vidéo n'y figurent pas : c'est un métier exercé, pas un projet en construction, il vit dans la voie **Expérience** de la frise et sur la page `/benevolence`.

Chaque rangée porte le logo du projet dans sa colonne de gauche, au-dessus de la nature et de la période, à 28 px de haut. Les fichiers vivent dans `public/assets/images/projects/<id>.png`, détourés au plus près et exportés à 96 px de haut (trois fois la hauteur d'affichage). La table `PROJECT_LOGOS` en tête de `ProjectCards.tsx` porte le chemin **et** les dimensions, qui varient d'un logo à l'autre : la carte cale la hauteur, la largeur suit, aucune marque n'est déformée. Les logos sont décoratifs (`alt=""`), la carte nomme déjà le projet deux lignes plus bas. Une carte sans entrée dans `PROJECT_LOGOS` garde sa période et sa mise en page.

La page `/projets` reprend les mêmes projets (`sideProjects`, donc `track: "projects"` dans `experiences.json`) en détail : la description longue (`experiences.<id>.description`), la pile technique et le lien. **La pile vit dans le JSON** (`stack`), pas dans les locales : les noms d'outils ne se traduisent pas. Elle se relève dans le `hub.yaml` du dépôt du projet, jamais de mémoire. N'y entrent que des projets en ligne et montrables : les outils personnels qui touchent aux finances ou à la vie privée n'y vont pas, et un projet nouveau s'y ajoute avec l'accord de Benjamin.

La page `/benevolence` présente **Benevolence**, le nom de photographe de Benjamin, et ses deux activités : **Benevolence Studio** (les deux métiers dans l'ordre où le studio les présente, `METIERS`, d'après `metiers.json` de Benevolence-presta : le mariage, puis les entreprises et les institutions) et **Benevolence Gallery** (trois photos de voyage, `VOYAGES`, prises parmi les destinations de la boutique). ReLive n'y est qu'un renvoi vers `/projets#relive` : c'est un produit, pas une activité de photographe. La page ne liste ni tarifs, ni réalisations, ni fiches de tirage : dès qu'un détail y apparaît, il diverge de sa source. Le menu la nomme « Benevolence ». L'ancienne adresse `/prestation` (et `/en/prestation`) redirige vers elle en 308 depuis le 05/12/2026. Quand le studio change de métiers ou de clients cités, ou la boutique de destinations, cette page et `llms.txt` suivent.

Le chapitre **Vie associative** nomme les trois engagements et renvoie à leur page. Chaque chapitre de l'accueil se termine ainsi sur une seule porte de sortie.

La frise est **dynamique** : l'axe va toujours jusqu'à aujourd'hui, le repère « Aujourd'hui » tombe sur le jour (pas seulement le mois) et affiche la date, et il se recale toutes les heures sur un onglet resté ouvert. Avant l'hydratation, la date du jour est remplacée par le mois le plus récent attesté par la donnée (`latestKnownMonth`), pour que serveur et client dessinent la même frise. Sur mobile, les noms de voies (Formation, Expérience pro, Projets, Associatif) sont collés au bord gauche (`sticky left-0`) et restent lisibles quand on fait glisser la frise.

**Le détail d'une étape s'ouvre sous sa voie**, à la largeur visible de la frise (`viewWidth`), et la page défile juste assez pour le montrer : posé sous toute la frise, il tombait hors de l'écran et le clic semblait sans effet. La voie Associatif porte ses années à côté de son nom, parce que sur téléphone la frise s'ouvre sur 2026, où cette voie est vide.

Dans la frise, la voie **Associatif** ne dessine pas une barre continue par association mais **un segment par année scolaire**, coupé à chaque rentrée de septembre, portant le rôle tenu cette année-là. Les segments d'un même engagement restent groupés sur une ligne : c'est le rôle de `packGroupedLanes`, distinct de `packLanes` utilisé par les autres voies.

Les mandats listés sur `/associativeCareer` lisent **le même `associations.json`** via le helper `rolesOf()` de la page. Ne jamais les recopier en dur : c'est ce qui avait fait diverger la frise et la page.

La nav du header est gérée dans `src/components/Header.tsx` via `menuLinks` (tableau exporté) : quatre entrées, À propos, Projets, Benevolence, Contact. Ce sont de **vrais liens** (`Link`, `aria-current="page"` sur la page courante) ; « Contact » est une ancre vers le pied de page, présent partout. Le parcours associatif **n'est plus dans le menu** : c'est un engagement étudiant, il garde sa page, son aperçu en bas de l'accueil et son lien dans le pied de page.

**Lisibilité** : aucun texte sous 12 px (`text-xs`), et aucun gris sous `/65` sur le papier ou la brume, frise comprise. Le sélecteur de langue garde son dessin mais sa zone de toucher fait 44 px (pseudo-élément `before:`). Le seuil se mesure : `/60` sur le papier donne 4,3:1, sous les 4,5 ; `/65` donne 5:1. **Au clavier**, le premier arrêt est le lien d'évitement « Aller au contenu » (vers `#contenu`, le `main` de `_app.tsx`), et Échap referme le menu mobile en rendant le focus à son bouton.

**Pages techniques** : `404.tsx` bilingue, non indexée, qui ramène à l'accueil ou au CV ; `mentions-legales.tsx` (non indexée), liée depuis le bas du pied de page. Ses phrases sur les cookies, l'audience et les formulaires sont vraies aujourd'hui : si l'un d'eux arrive, le texte change dans le même commit.

---

## SEO

- `src/components/MetaHeader.tsx` : titre, description, canonical, hreflang, Open Graph et JSON-LD de chaque page
- `public/sitemap.xml` : sitemap statique (à mettre à jour manuellement si nouvelle page)
- `public/robots.txt` : autorisation crawl complet

**Toutes les URL passent par `urlOf(page, locale)`**, une seule fonction en tête de `MetaHeader`. Le français vit à la racine, l'anglais sous `/en`. Canonical, alternates et `og:url` en sortent tous : c'est ce qui empêche qu'ils se contredisent, comme c'était le cas quand le canonical ignorait la locale et déclarait chaque page anglaise duplicata de sa version française. Chaque page cite **toutes** les locales, la sienne comprise, plus un `x-default` sur le français : sans réciprocité, Google ignore l'annotation. Les URL du sitemap doivent rester identiques au caractère près à celles-ci.

**Le JSON-LD est un `@graph` unique** : une fiche `Person` (`#person`), un `WebSite` (`#website`), puis la page courante en `ProfilePage` sur l'accueil ou `WebPage` ailleurs, avec un `BreadcrumbList`. Les nœuds se référencent par `@id` plutôt que de se recopier. `sameAs` ne liste que des pages qui parlent de la personne (réseaux, pages « à propos » du studio et de la boutique) : c'est ce qui rattache le tout à une seule identité, pour les moteurs classiques comme génératifs. Les accueils du studio et de la boutique n'y vont pas, ils décrivent des entreprises : `worksFor` et `founder` les relient. L'accueil porte `mainEntity` vers la personne, que Google exige sur une `ProfilePage`, et `/projets` la liste de ses projets, lue dans `sideProjects`.

**Les images de partage** sont `public/assets/images/og.jpg` (français) et `og-en.jpg` (anglais), en 1200 x 630, le format qu'attend `summary_large_image`. Elles portent le poste écrit en toutes lettres : quand il change, elles se refont. Ne pas y remettre une photo carrée : elle serait recadrée n'importe comment.

### CV et images de partage

`sources/generer.sh` refait d'un coup les deux CV (PDF d'une page) et les deux images de partage, avec Google Chrome. Le texte se modifie dans `sources/cv-fr.html` et `sources/cv-en.html`, toujours les deux ensemble, puis le résultat se relit à l'œil. Un fait du parcours qui change se change à quatre endroits : les locales, `llms.txt`, les deux CV, et l'image de partage si c'est le poste.

`public/sitemap.xml` porte une entrée par adresse, donc deux par page (français et anglais), chacune avec son `lastmod`, à remettre à jour quand le contenu change. Ses URL doivent rester identiques au caractère près à celles que `urlOf` produit, trailing slash compris.

### Moteurs génératifs

`public/llms.txt` résume en une page qui je suis, ce que fait chaque page du site, les projets et les autres domaines. C'est le format que lisent les moteurs génératifs. Il double le site, il faut donc le mettre à jour en même temps que le contenu, sans quoi il finit par mentir.

`public/robots.txt` autorise nommément les robots d'IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, etc.) en plus du `User-agent: *`. C'est redondant aujourd'hui mais l'intention reste lisible, et un `Disallow` générique ajouté un jour plus haut ne les coupera pas par accident.

**Le titre des pages intérieures ne doit être écrit qu'une fois.** `PageHero` l'anime mot à mot, avec de **vrais espaces** entre les mots. Ne pas revenir à des marges CSS et à une doublure `sr-only` : les moteurs qui n'exécutent pas de JavaScript, dont la plupart des robots d'IA, lisaient alors le titre en double et collé (« ParcoursAssociatif »).

**Le premier écran ne s'anime pas à l'arrivée.** Le fondu de `_app.tsx` ne joue qu'après un premier changement de page (`hasNavigated`) : sans cela, framer-motion sert la page à `opacity:0` (écrit `opacity:0.001` depuis sa version 15, tout aussi invisible) et elle reste blanche jusqu'à la fin du JavaScript (audit UX du 05/12/2026).

**Pas d'animation de sortie entre deux pages, et pas de `scroll={false}` sur les liens de page.** Un `AnimatePresence` en `mode="wait"` gardait l'ancienne page à l'écran pendant que Next cherchait l'ancre ou la position à rétablir : un lien vers `/projets#relive` arrivait en haut, et le retour arrière aussi. La nouvelle page se monte maintenant tout de suite, Next trouve l'ancre et le navigateur rétablit la position. L'option `experimental.scrollRestoration` a été essayée et écartée : elle casse le retour après un clic sur « Contact ». Le sélecteur de langue garde `scroll={false}`, pour rester au même endroit de la page.

**Un clic dont la cible a quitté le document n'est pas un clic extérieur.** `useOutsideClick` l'ignore : le bouton du menu mobile remplace son icône pendant le clic, et le menu se refermait aussitôt ouvert. L'en-tête est en `z-40`, au-dessus des étiquettes collées de la frise (`z-30`).

---

## Points d'attention pour les agents

- **Pages Router uniquement** : ne pas migrer vers App Router sans décision explicite
- **Next.js 16, lire la documentation livrée avec le paquet** : avant d'écrire du code qui touche au framework, lire le guide concerné dans `node_modules/next/dist/docs/`, qui correspond à la version installée, plutôt que de se fier à sa mémoire des API. `next dev` écrit à la racine un `AGENTS.md` qui le rappelle : il est réécrit à chaque démarrage, donc ignoré par git
- **Pas de base de données** : tout le contenu est dans les JSON de `public/assets/data/`
- **i18n obligatoire** : toute chaîne visible par l'utilisateur passe par `t('key')`
- **Jamais de tiret en milieu de phrase** : ni cadratin (`—`), ni demi-cadratin (`–`), nulle part. Ni dans la copie du site, ni dans les titres, les périodes, les commentaires de code ou cette documentation. Utiliser une virgule, deux-points, une parenthèse, ou couper la phrase. Les ranges de dates s'écrivent « Septembre 2024 à janvier 2025 », les séparateurs de `meta.title` utilisent `·`. Les traits d'union à l'intérieur d'un mot (auto-entrepreneur, vice-président) restent bien sûr valides
- **Images** : utiliser `next/image`, ne jamais utiliser `<img>` HTML natif
- **Jamais `overflow-x-hidden` sur un conteneur de page** : le CSS force alors `overflow-y` à `auto`, ce qui crée un conteneur de défilement imbriqué et bloque le scroll au trackpad. Utiliser `overflow-x-clip`, qui rogne sans créer de scroller. Même logique pour un défileur horizontal : lui ajouter `overflow-y-hidden`
- **Tailwind only** : pas de CSS modules, pas de styled-components
- **Passer par les primitives** : une nouvelle section = `<Section>` + `<SectionHeading>`, un nouveau bouton = `actionClasses()`. Ne pas recomposer un titre ou un bouton à la main : c'est ce qui avait fait diverger le site
- **Ne pas écrire de couleur en dur** : les trois tons (`base-100` / `base-200` / `secondary`) et les deux familles chromatiques couvrent tous les cas
- **Attention aux conflits d'utilitaires Tailwind** : `w-full` et `w-40` appartiennent au même groupe : c'est l'ordre dans le CSS généré qui tranche, pas l'ordre dans `className`. Ne pas mettre deux classes du même groupe sur un élément
- **DaisyUI** : utiliser les classes DaisyUI avant d'inventer des classes custom
- **Tailwind 4, ce que la migration du 24/12/2026 a appris.** Le site a gardé l'aspect qu'il avait sous Tailwind 3, et `globals.css` dit comment, bloc par bloc. Quatre règles en découlent :
  - une règle CSS du site s'écrit dans une couche (`@layer base` ou `@layer components`), jamais hors couche : elle écraserait toutes les classes utilitaires, quelle que soit leur précision ;
  - `leading-*` tient désormais à toutes les largeurs. Là où la taille du texte change (`sm:text-lg`), poser aussi la hauteur de ligne voulue (`sm:leading-7`), sinon celle du mobile reste ;
  - `space-y-*` et `divide-y` agissent par le bas de chaque enfant sauf le dernier. Sur un conteneur dont le premier enfant est en absolu (le rail de `Timeline`), écrire `*:not-first:mt-10` ;
  - les familles `amber`, `teal` et `violet` de la frise, le gris des bordures et les hauteurs de ligne des tailles de texte gardent leurs valeurs de Tailwind 3, déclarées dans `@theme`. Une autre famille de la palette par défaut aurait les teintes de Tailwind 4
- **TypeScript strict** : `ignoreBuildErrors: false`, toujours typer correctement
- **Yarn** : ne pas utiliser npm ou pnpm

---

## Skills actifs

- **ui-ux-pro-max** ([nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)) : Design intelligence : 67 styles UI, 161 palettes, 57 font pairings. Utiliser pour toute modification visuelle ou création de nouveau composant.
- **frontend-design** : Interfaces frontend production-grade, éviter les esthétiques génériques AI.
- **simplify** : Revue de code après modifications importantes.

---

## Ressources externes

- Prestations photo et vidéo : [Benevolence Studio](https://studio.benevolence.fr), anciennement prestation.benevolence.fr, qui redirige (dépôt local `~/Projets/Benevolence-presta`). Le `@id` du balisage (`https://prestation.benevolence.fr/#business`) garde l'ancienne adresse : c'est celui que le studio publie, et le `worksFor` doit le citer à l'identique. `/portfolio` de ce site-ci y redirige en 308, et la page `/benevolence` y renvoie
- Portfolio photo : **plus référencé**. `portfolio.benevolence.fr` et `benjaminbalayre.myportfolio.com` ne doivent plus apparaître nulle part sur ce site (liens, `sameAs`, `llms.txt`) : tout passe par studio.benevolence.fr, qui porte les réalisations
- Boutique fine art : [benevolence.fr](https://benevolence.fr)
- Site en production : [benjamin.balayre.com](https://benjamin.balayre.com)
