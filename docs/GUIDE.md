# Guide : modifier le contenu du site

Tout se fait dans des fichiers de données. Après chaque modification : `npm run build` (ou `npm run dev` pour voir en direct), puis commit et push.

| Je veux changer… | Fichier |
|---|---|
| un article | `src/data/articles.ts` + `src/content/articles/<slug>.html` |
| un avis client | `src/data/reviews.ts` |
| une annonce (fenêtre d'accueil) | `src/data/announcements.ts` |
| un prix | `src/data/pricing.ts` |
| un service (liste, formulaires) | `src/data/services.ts` |
| infos légales, téléphone, adresse | `src/data/company.ts` |
| textes du bandeau cookies | `src/data/cookie-config.ts` |
| la carte Google | `src/data/maps.ts` |
| Snapchat, lien des avis Google Maps | `src/data/social.ts` |
| les images de la galerie | dossier `public/galerie/` (+ `src/data/gallery-meta.json`) |
| siège, assurance, marques (page entreprise) | `src/data/about.ts` |

## Articles

**Ajouter** : `npm run article:new -- mon-slug "Titre" --cat=conseils`, remplir le HTML créé, remplacer les `TODO` dans l'entrée de `articles.ts`, déposer `public/img/articles/mon-slug.webp`. Détail : `docs/ARTICLES.md`.

**Modifier** : texte → `src/content/articles/<slug>.html` ; titre, description, date, image → entrée dans `articles.ts`. Pour signaler une mise à jour, ajouter `updated: "AAAA-MM-JJ"`.

**Supprimer** : retirer l'entrée dans `articles.ts` ET supprimer le fichier `.html` (sinon le build signale un fichier orphelin). L'ancienne URL de `legacy-redirects.ts` redirige alors vers le blog.

## Avis

`src/data/reviews.ts`, tableau `allReviews`.
- **Ajouter** : copier un bloc `{ author, rating, text, ago: "il y a 2 mois" }`. Coller le texte de Google **tel quel** dans `ago` ; la date de copie est `reviewsCapturedAt` (à changer pour un nouveau lot, ou donner `capturedAt` sur l'avis). Si tu connais la date exacte : `date: "AAAA-MM-JJ"` à la place de `ago`.
- **Comment ça reste juste** : la date est estimée (milieu de la plage d'arrondi de Google), puis l'affichage « il y a N mois » est recalculé à chaque visite. Dans 6 mois, « il y a 2 mois » s'affichera « il y a 8 mois ». Sans JavaScript ou pour les robots, le texte de repli est « mois année ».
- **Modifier** : éditer le bloc. **Masquer** : `hidden: true`. **Supprimer** : retirer le bloc.
- Note affichée, nombre d'avis et date de mise à jour : `reviewStats`. `homeLimit` = nombre d'avis sur l'accueil.

## Recherche du blog

Barre de recherche automatique sur `/pages/blog` : insensible aux accents et aux majuscules, tous les mots doivent être présents, le titre compte plus que le texte. Elle se combine avec les filtres de catégorie et la pagination, et l'adresse garde la recherche (`?q=…`). Chaque filtre de catégorie affiche son nombre d'articles ; ces chiffres se recalculent pendant une recherche. Rien à configurer : un nouvel article est trouvé et compté dès son ajout.

## Annonces

`src/data/announcements.ts`. Une seule annonce est montrée par session, après le choix cookies, en alternant.
- **Ajouter** : copier un bloc, `id` unique. `layout` : `banner`, `html` ou `image` (image dans `public/img/announcements/`).
- **Désactiver** : `enabled: false`. **Planifier** : `startDate` / `endDate` (`"AAAA-MM-JJ"`). **Supprimer** : retirer le bloc.
- Les deux annonces `demo-*` sont des tests : les supprimer avant la mise en ligne.

## Prix et services

- `src/data/pricing.ts` : `priceGrid` (grille de la page Tarifs, le prix nuit/week-end est calculé avec `nightSurchargePercent`) et `extraFromPrices` (prestations hors grille). Changer un montant le change partout (accueil, services, tarifs, encarts « Dès X€ »).
- `src/data/services.ts` : liste des services du pied de page et des formulaires. Ajouter un service : une ligne avec `inForms` / `inFooter`, et `priceId` si un prix existe.
- Pour afficher un prix dans une page : `import { fromShort, fromTTC } from ".../data/pricing"` puis `{fromShort("porte-claquee")}`. Un identifiant inconnu fait échouer le build.
- Non centralisés : les prix cités dans le texte des 53 articles et de la FAQ.

## Sitemap et robots.txt

Générés au build (`/sitemap.xml`, `/robots.txt`) : accueil, toute page de `src/pages/pages/*.astro` et tous les articles. Pour exclure une page : l'ajouter à `EXCLUDED` dans `src/pages/sitemap.xml.ts`.

## Pages service et pages zone

- **Services** : `src/data/service-pages.ts` → une page `/services/<slug>` par bloc `published: true`. Les prix viennent de `pricing.ts` (`priceIds`, `fromId`) ; les montants dans les textes FAQ utilisent `euro(fromPrice("id"))`.
- Pages B2B déjà créées (à partir du mémoire technique) : `syndics-copropriete`, `agences-immobilieres`, `controle-acces-badges`, `rideaux-metalliques`. `priceIds: []` affiche « Devis et tarifs » au lieu d'un tableau ; `problemsTitle` / `stepsTitle` personnalisent les titres de sections.
- **Zones** : `src/data/zones.ts` → `/zones/<slug>`. Une zone n'est publiée que si `intro` et `local` contiennent du texte propre à la zone (le build échoue sinon). Un avis de `reviews.ts` avec `zone: "paris-17"` apparaît sur la page de cette zone.
- Le sitemap, le pied de page (liens zones et services) et le JSON-LD (Service, FAQPage, fil d'Ariane) se mettent à jour seuls.
- Pour ajouter une zone ou un service : copier un bloc, changer le `slug`, rédiger un contenu réellement différent des autres pages.

## Données structurées

- Accueil : `LocalBusiness` (type Locksmith) généré depuis `company.ts` (`src/components/LocalBusinessSchema.astro`), sans note ni avis.
- FAQ et Devis : `FAQPage` extrait automatiquement du texte visible de la page (`src/lib/faq-schema.ts`) : modifier une question dans la page met le schéma à jour.

## Formulaires

Les formulaires (accueil, devis) envoient vers Web3Forms avec `subject`, `from_name`, un champ anti-spam `botcheck` et une redirection vers `/pages/merci` (page non indexée). Les deux formulaires utilisent des clés d'accès différentes : vérifier dans Web3Forms qu'elles pointent bien vers la bonne boîte mail.

## Pages service, pages ville, page entreprise

- **Services** : `src/data/service-pages.ts` (pages historiques) et `src/data/service-pages-extra.ts` (suite). 18 pages sous `/services/<slug>`. Chaque prestation de `src/data/services.ts` pointe vers sa page via `href` (pied de page, formulaires, cartes). Pour ajouter une page : copier un bloc de `service-pages-extra.ts`, mettre un `slug` unique, puis ajouter ou compléter `href` dans `services.ts`. Les prix viennent de `pricing.ts`.
- **Villes et arrondissements** : `src/data/zones.ts` (Paris 15e, 17e, Neuilly-sur-Marne, 93) et `src/data/zones-extra.ts` (Paris 8e, 16e, 20e, 12 villes du 93 et du 94, département 94). Une zone est publiée seulement avec un texte local propre (`intro` + `local`) : ne pas dupliquer un texte d'une ville à l'autre, Google le pénalise. Les villes citées dans `/pages/intervention`, sur l'accueil, la page Services et dans les pages zone deviennent cliquables automatiquement dès qu'une page existe avec le même `name`.
- **Entreprise** : `/pages/entreprise`, alimentée par `company.ts` et `src/data/about.ts` (siège social, assurance, marques, moyens). On n'y affirme que ce qu'on peut prouver.
- **Prix dans la FAQ** : les réponses de `/pages/faq` contiennent des prix écrits en toutes lettres (ils sont envoyés tels quels à Google). Si `pricing.ts` change, relire ces réponses.

## Titres h1

Une seule balise `<h1>` par page. Dans le contenu des articles, tout `<h1>` est transformé en `<h2>` automatiquement.


## Polices (variables CSS)
Les polices sont hébergées dans `public/font/` et déclarées dans `public/font/stylesheet.css` :

| Variable | Police | Usage |
|---|---|---|
| `--font-display` | Sniglet (une seule graisse, 400, utilisée pour toutes les demandes de gras) | titres h1 / h2 |
| `--font-heading` | Arima | h3 à h6, menu, boutons, étiquettes |
| `--font-body` | PT Sans Caption | texte courant |

Pour changer une police : remplacer les fichiers woff2, adapter le `@font-face` dans `stylesheet.css` et la valeur de la variable. Les règles globales (tailles, focus visible, lien d'évitement) sont dans `public/css/typography.css`.

## Articles : mise en forme automatique
Un article reste un simple fichier HTML dans `src/content/articles/` (+ une entrée dans `src/data/articles.ts`). À la construction, `src/lib/article-enhance.ts` ajoute seul : un seul h1, des h2/h3 propres avec ancres, un sommaire, des tableaux accessibles, des images en chargement différé, des liens internes vers les prestations et villes (règles dans `src/data/article-links.ts`). Le style est dans `public/css/article-body.css`. Écrire le contenu avec des `<h2>` pour les sections et des `<h3>` pour les sous-parties.

## Galerie
**Ajouter une image : déposer le fichier dans le bon dossier, c'est tout.**

- Dossiers : `public/galerie/serrurerie/`, `securite/`, `metallerie/`, `entreprise/` (le nom du dossier = la catégorie / le filtre). Créer un nouveau dossier crée une nouvelle catégorie.
- Formats : avif, webp, jpg, png. Largeur/hauteur détectées automatiquement ; éviter accents et espaces dans le nom du fichier.
- Titre et texte alternatif : déduits du nom de fichier (`porte-blindee.webp` → « Porte blindée »).
- Pour personnaliser (titre, alt, page liée, ordre, aperçu accueil) : ajouter une entrée `"dossier/fichier.webp"` dans `src/data/gallery-meta.json` (voir l'exemple `_aide`). Facultatif.
- Aperçu de l'accueil : `"apercu": true` (4 maximum).


## Réseaux sociaux et avis Google
`src/data/social.ts` contient le lien Snapchat et celui de la fiche Google Maps. Ils alimentent le pied de page (icônes), les boutons « Voir / Laisser un avis », la page entreprise et les données structurées (`sameAs`). Vider une valeur la masque partout.

## Zones et services cliquables
- Les pastilles « Zones d'intervention » (Tarifs, Devis, Blog, Services) viennent du composant `src/components/ZoneChips.astro` : la liste `featured` donne les `slug` affichés ; ils doivent exister dans `src/data/zones*.ts`.
- Les cartes « Nos services de serrurerie » renvoient vers `/services/<slug>` : toute la carte est cliquable.
- Une ville citée dans un texte devient un lien en l'entourant de `<a href="/zones/<slug>">`.

## Règles de design (uniformité)
- Couleurs : modifier les variables `:root` (en-tête de `public/css/style.css`). Les couleurs d'action (rouge, vert, or foncé) ont été choisies pour respecter le contraste AA : ne pas les éclaircir.
- Boutons : hauteur minimale 48 px (cible tactile), libellés « Appeler… », « WhatsApp », « Devis gratuit » identiques sur toutes les pages.
- Titres : un seul h1 par page, puis h2, h3 sans saut de niveau. Sniglet pour h1/h2, Arima pour le reste.
- Contenu principal dans une balise `<main>` ; icônes décoratives avec `aria-hidden="true"` ; images avec `alt`, `width` et `height`.
- Les règles communes (typographie, focus visible, lien d'évitement, contrastes) sont dans `public/css/typography.css`.

## Contrôles qualité
```bash
npm run build                      # doit finir sans erreur
npm run preview                    # contrôle visuel : ordinateur et mobile (390 px)
```
Pour un audit d'accessibilité automatique : installer `axe-core` et l'exécuter dans le navigateur sur chaque page (aucune violation « serious » ou « critical » ne doit rester).

## Délais annoncés (un seul endroit)
`src/data/delais.ts` : délai d'arrivée en urgence (« 30 min à 1 h ») et délai de réponse à un devis (« sous 48 h »). Les pages Accueil, Devis, Merci et les pages zones lisent ces valeurs. Pour changer un délai : modifier ce fichier uniquement.

## Pages zones : une page pour chaque commune
- La liste complète des communes et arrondissements est dans `src/data/zones-communes.ts` (département, nom, slug, codes postaux). Chaque ligne génère automatiquement une page `/zones/<slug>` (titre, description, FAQ, prestations et prix, liens vers les autres communes du département). Les 7 pages de département sont générées de la même façon.
- Pour **ajouter une commune** : ajouter une ligne dans `zones-communes.ts`, puis `npm run build`. Elle apparaît aussi dans le sitemap. N'oubliez pas de l'ajouter à la liste affichée sur `/pages/intervention`.
- Pour **rédiger une page à la main** (quartiers, repères locaux, rues, interventions réelles) : créer l'entrée dans `zones.ts` / `zones-extra.ts` avec le **même slug** ; elle remplace la page générée. C'est ce qui fait le mieux ressortir une page dans Google : à faire en priorité pour les villes les plus importantes.
- Les pages générées n'utilisent que des faits vérifiables (nom, département, codes postaux, prestations, tarifs, délais).


## Prix : un seul endroit

- Grille et prix « à partir de » : `src/data/pricing.ts`. Ne jamais écrire un montant en dur dans une page, une FAQ ou un composant.
- FAQ (`faq.astro`) : utiliser `{f("id")}` (ex. `{f("cylindre-standard")}`) ; le JSON-LD est résolu automatiquement.
- Articles de blog (`src/content/articles/*.html`) : jetons résolus au build : `{{jour:id}}` / `{{nuit:id}}` (fourchettes de la grille, nuit calculée), `{{from:id}}` (« dès X€ »), `{{p:clé}}` (valeur définie dans `src/data/article-prices.ts`, pour les prestations hors grille).
- Descriptions d'articles (`articles.ts`) : `euro(fromPrice("id"))`.
- Un id inconnu fait échouer le build avec un message clair.
- Limite : quelques montants cités au fil du texte des articles (hors tableaux et encarts) restent écrits en toutes lettres ; à convertir progressivement en jetons.

## Villes à fort potentiel (SEO approfondi)

`src/data/zones-premium.ts` : fiches longues (texte local, sections H2, FAQ propre à la ville, voisines). Même slug qu'une fiche existante = remplacement ; slug de `zones-communes.ts` = remplace la fiche générée. Règle : repères locaux vérifiables uniquement, aucune intervention inventée. Pour ajouter une ville : copier un bloc existant.


## Performance : icônes et CSS

- **Aucun service externe** (CDN) : les icônes Font Awesome Free et l'animation AOS sont hébergées dans le site (`public/css/icons.css`, `public/libs/aos/`). Le site ne contacte donc plus de tiers pour s'afficher.
- **Nouvelle icône** : l'utiliser normalement (`<i class="fa-solid fa-nom"></i>`), puis régénérer `icons.css` :
  `npm i --no-save @fortawesome/fontawesome-free@6.5.2 && node scripts/build-icons.mjs` (le fichier est généré : ne pas l'éditer à la main). Une icône oubliée s'affiche invisible.
- **CSS fusionnées** : `npm run build` lance `astro build` puis `scripts/bundle-css.mjs`, qui regroupe par page toutes les feuilles `/css/*.css` en un seul fichier minifié (même ordre, même rendu). Les fichiers de `public/css/` restent la source à modifier.
- **Images responsives** : après le build, `scripts/responsive-images.mjs` génère des variantes 400/800/1200 px dans `dist/` et ajoute `srcset`, `sizes`, `width`, `height` à chaque `<img>` de `/img/` et `/galerie/`. Les originaux de `public/` ne changent pas : déposez simplement une image correcte (WebP/AVIF, ≤ 1600 px de large, nom en minuscules sans accent ni espace).
- **Garde-fou** : `scripts/check-dist.mjs` fait échouer le build si une page contient « undefined », « [object Object] » ou « NaN ».
- **TypeScript** : `npm run check` (astro check) doit afficher 0 erreur.
- **Dossiers à publier** : tout le dépôt, y compris `public/libs/` (animation AOS) et `.nojekyll` (fichier vide qui dit à GitHub Pages de ne pas traiter le site avec Jekyll ; sans lui, les dossiers commençant par `_`, comme `_astro/`, ne seraient pas servis).

## Annonces : layouts disponibles

`src/data/announcements.ts` : `banner` (fond coloré), `html` (fond clair), `image` (image + texte), **`flyer` (image seule, sans aucun texte)**. Pour un flyer : déposer l'image dans `public/img/announcements/`, puis ajouter un bloc `layout: "flyer"` avec `image`, `title` (texte alternatif, non affiché) et, si l'image doit mener quelque part, `cta: { label, href }` (l'image entière devient cliquable). Un exemple commenté est dans le fichier.

## Image de fond du héros (accueil)

Fichiers : `public/img/hero-cylindre.webp` (bureau) et `hero-cylindre-900.webp` (mobile, plus léger). Réglages dans `public/css/style.css` (`.hero-bg`) : dégradés sombres pour la lisibilité du texte, position à droite. Pour changer le visuel : remplacer les deux fichiers (mêmes noms) en gardant la zone gauche sombre/vide.

### Annonces : carrousel et layout « liste »

- **Toutes les annonces actives s'affichent dans UNE seule fenêtre**, parcourable (flèches, points, touches ← →, balayage sur mobile). Une seule ouverture par session ; l'annonce montrée en premier change à chaque nouvelle session. Une seule annonce active = pas de navigation.
- **Layout `liste`** : titre + lignes libellé/prix (`items`) ou arguments (`points`) + `note`. Idéal pour reproduire une affiche en version propre plutôt qu'en photo. Les tarifs de reproduction de clés sont dans `src/data/pricing.ts` (`reproductionPrices`).
- **Affiches papier** : ne pas publier une photo prise à l'atelier (perspective, reflets). Soit recréer en `liste`, soit fournir le fichier d'origine (PDF/PNG de l'imprimeur) et l'utiliser en `flyer`.

## Pages ajoutées (v22)

- **Lexique** (`/pages/lexique`) : termes dans `src/data/lexique.ts` ; recherche, tri A→Z / Z→A / catégorie et filtres gérés par `public/js/lexique.js`. Un « voir aussi » inconnu fait échouer la build.
- **Marques** (`/pages/marques`, `/marques/<slug>`) : `src/data/marques.ts`. Ne rien affirmer de non prouvé (pas d'agrément revendiqué).
- **Syndics** (`/pages/coproprietes`) : formulaire de partenariat (clé `PUBLIC_WEB3FORMS_KEY_SYNDIC`, sinon la clé DEVIS) et plaquette PDF `public/docs/plaquette-syndics.pdf`. La plaquette est générée depuis `/pages/plaquette-syndics` : `npm run build`, puis `npm i --no-save playwright && npx playwright install chromium`, puis `npm run plaquette`, et commiter le PDF.
- **Certifications et assurances**, **Plan du site** (automatique), **Avis clients** (`src/data/reviews.ts`), **Contact**.
- **Images des clés** : `public/img/cles/<id>.svg`, référencées par `reproductionPrices[].image` (remplaçables par de vraies photos, même chemin ou chemin modifié).
- **Priorité des annonces** : `priority` (flyers = 10 par défaut) ; les plus prioritaires passent en premier dans le carrousel.

## Assistant de chat (v23)

Bouton « Aide rapide » en bas à gauche de chaque page. **Pas d'IA** : parcours écrits à l'avance dans `src/data/chatbot.ts` (prix et délais lus dans `pricing.ts` / `delais.ts`). Ajouter un cas = ajouter un nœud et le relier depuis `options` ; `mots` alimente la saisie libre. Fin de parcours : urgent → Appeler / WhatsApp (message pré-rempli) / Être rappelé ; non urgent → Être rappelé (envoi Web3Forms, clé DEVIS) / WhatsApp / Appeler, plus un lien utile. Fichiers : `src/components/Chatbot.astro`, `public/js/chatbot.js`, `public/css/chatbot.css`. Si vous ajoutez des icônes : `node scripts/build-icons.mjs`.

## Menu principal et assistant v2 (v24)

- **Menu** : tout est dans `src/data/navigation.ts` (menus → groupes → liens avec description, icône, badge ; côté « feature » avec illustration `NavIllustration.astro`). Un slug de service ou de zone inconnu fait échouer la build. Desktop : dropdown au survol (CSS), clavier (Entrée/Échap) ; mobile (≤ 1240 px) : accordéon avec barre Appeler / WhatsApp / Devis. Fichiers : `SiteHeader.astro`, `public/js/nav.js`, fin de `public/css/headerFooter.css`.
- **Assistant** : `src/data/chatbot.ts` (nœuds de réponse, `chatIntents` pour la saisie libre, `chatLabels`). La base est servie en `/chatbot-data.json` (zones, lexique, pages et articles inclus) et chargée à la première ouverture. Il répond sur : urgences, prix, clés, sécurité, pros, zones et délais, navigation dans le site, confiance, et problèmes du site (formulaire, annonce, cookies, bouton appeler…). Il reconnaît une commune ou un code postal, définit un terme du lexique, et propose des pages du site si la question est inconnue. Écriture progressive + points de chargement ; clic sur une bulle = affichage immédiat ; désactivé automatiquement si l'utilisateur préfère moins d'animations.

## Mise à jour v26

- **CGV** : section 7 complétée (travaux planifiés hors établissement, remboursement, modèle de formulaire de rétractation). À faire relire par un juriste.
- **Pages « double de clé »** : `src/data/double-cle.ts` (Montreuil, Neuilly-sur-Marne, Noisy-le-Grand) → `/double-de-cle/<slug>`. Ajouter une ville = copier un bloc ; sitemap, plan du site et page zone suivent seuls.
- **Communes générées** : `zones-generator.ts` ajoute désormais des sections (prestations, conseils, communes voisines) et une FAQ variables par commune.
- **Pages migrées vers `LandingLayout`** : tarifs, intervention (liste des communes lue dans les données), blog (la recherche/filtres/pagination gardent `blog.css`). `devis` reste en l'état (formulaire spécifique). `tarifs.css` supprimé.
- **Couleurs** : rouge et vert adoucis (`#B84450`, `#2E7D5B`), doré remplacé par du bleu marine pour les textes sur fond blanc dans les menus et le bloc « contact urgence » des articles.
- **Images** : `brand-logo.png` (og:image et schéma), `Carte_de_l'Ile_de_France.svg` dans la galerie (SVG accepté, ignoré par le redimensionnement automatique).

## Seine-et-Marne, Oise et destinations à confirmer (v26 bis)

- **77 et 60** : départements ajoutés dans `zones-communes.ts` (communes générées) ; 11 villes approfondies dans `zones-premium-77-60.ts` (Chelles, Meaux, Melun, Pontault-Combault, Lagny-sur-Marne, Champs-sur-Marne, Beauvais, Compiègne, Creil, Senlis, Chantilly). Les communes éloignées (tout le 60 + liste `FAR_77` dans `zones-generator.ts`) n'affichent pas « 30 min à 1 h » : le délai est donné à l'appel.
- **Destinations à confirmer** (02, 10, 27, 28, 45, 51, 89) : `src/data/zones-confirm.ts`, SANS page par ville. Affichées sur `/pages/intervention` et le plan du site, et reconnues par le chatbot (réponse « à confirmer par téléphone »).
- **Correctifs** : le CSS des articles (`articles.css`) ne s'applique plus au menu (listes, puces) ; icônes des garanties de l'accueil visibles.

## Simulateur, avis Google, suivi du chatbot, photos (v27)

- **Simulateur de prix** `/pages/simulateur` : situations et options dans `src/data/simulateur.ts` ; **tous les montants viennent de `pricing.ts`** (jour et nuit calculés). Le client choisit sa situation, voit la fourchette TTC, puis envoie sa demande (Web3Forms, clé « devis ») ; un bouton propose ensuite d'envoyer une photo sur WhatsApp. Mention « estimation non contractuelle » affichée.
- **Photo** : Web3Forms gratuit n'accepte pas les pièces jointes. Après chaque formulaire (page *merci*, simulateur, rappel du chatbot), un bouton « Envoyer la photo sur WhatsApp » ouvre une conversation avec message prérempli.
- **Suivi du chatbot** : quand l'assistant ne comprend pas, il propose (facultatif) de transmettre la question à l'équipe par e-mail (sujet « Assistant : question non comprise »). Seul le texte de la question, la page et le parcours sont envoyés — jamais de nom ni de téléphone. Les rappels demandés contiennent déjà le parcours du visiteur. Relire ces e-mails chaque semaine pour ajouter les réponses manquantes dans `chatbot.ts` (`chatIntents`).
- **Demande d'avis Google** : voir `docs/AVIS-GOOGLE.md`.
- **Tests et GitHub Actions** : voir `docs/TESTS.md`.

## Refonte de la galerie (v28)

- 22 vraies photos, rangées en 4 catégories : `serrurerie/`, `cles/` (nouvelle), `securite/`, `entreprise/` ; noms propres (sans espace ni accent), redimensionnées (largeur max 1000 px, WebP) : 22 Mo → 3 Mo ; métadonnées (dont la géolocalisation éventuelle) supprimées.
- Titres, textes alternatifs et liens vers les prestations : `src/data/gallery-meta.json`. Aperçu de l'accueil / Interventions : entrées `apercu: true` (4 maximum).
- Écartées : flyer (déjà présent ailleurs sur le site), logo (doublon de `brand-logo.png`), photo avec drapeaux sur les porte-clés d'un client, photo avec horodatage superposé, doublon d'une main tenant une clé.
- Ajouter une photo : la déposer dans le bon dossier (ou créer un dossier + son libellé dans `galleryCategories`), puis ajouter une entrée dans `gallery-meta.json`. Poids conseillé < 300 Ko.
