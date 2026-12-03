# Gérer les articles du blog

## Ajouter un article (3 étapes)

1. Générer le squelette :

   ```bash
   npm run article:new -- mon-slug "Titre de l'article" --cat=conseils --minutes=5
   ```

   Options : `--cat=` (une catégorie de `src/data/categories.ts`), `--minutes=`, `--date=AAAA-MM-JJ`.
   Le script crée `src/content/articles/mon-slug.html` et ajoute une entrée dans `src/data/articles.ts`.

2. Remplir le contenu HTML dans `src/content/articles/mon-slug.html` (corps uniquement : pas de header, footer ni `<h1>`, ils sont générés). Commencer par `<p class="intro">`. Utiliser `<h2>` pour les sections.

3. Compléter l'entrée dans `src/data/articles.ts` : remplacer tous les `TODO` (`seoTitle`, `description` 130–160 caractères, `excerpt`), et déposer l'image dans `public/img/articles/mon-slug.webp`.

Aucune page Astro à créer : la route `src/pages/articles/[slug].astro` génère `/articles/mon-slug`, la page Blog, ses filtres et sa pagination se mettent à jour seuls.

## Validation

Au `npm run build`, les erreurs bloquent la build : slug invalide ou en double, fichier HTML manquant ou orphelin, date invalide, champ vide, `TODO` restant, catégorie inconnue, image absente, description > 170 caractères. En `npm run dev` elles s'affichent dans la console. Les avertissements (description hors 90–160, titre SEO > 70) ne bloquent pas.

## Catégories

Définies dans `src/data/categories.ts`. Une nouvelle catégorie apparaît automatiquement dans les filtres du blog dès qu'un article l'utilise. Il faut aussi lui donner un style `tag-cat <id>` dans `public/css/blog.css` si on veut une couleur dédiée.

## Pagination

Réglages en haut de `src/pages/pages/blog.astro` :

- `ARTICLES_PER_PAGE` (9) : articles par page ;
- `MAX_PAGE_NUMBERS` (7) : nombre maximal de numéros affichés (5 sur mobile).

Le nombre de pages est calculé à partir du nombre d'articles. Exemples avec 7 numéros : `1 2 3 4 … 7 8 9`, `1 … 4 5 6 … 9`, `1 2 3 … 6 7 8 9`. L'URL garde l'état (`?cat=securite&page=2`).

## Anciennes URLs

`src/data/legacy-redirects.ts` liste les 53 anciens slugs : chacun génère `/pages/articles/<slug>.html`, une redirection vers la nouvelle URL. **Ne pas y ajouter de nouveaux articles.**

## Favicons

Composant `src/components/Favicons.astro`, fichiers dans `public/favicon/` et `public/favicon.ico` (racine). Pour changer l'icône, remplacer ces fichiers en gardant les mêmes noms.

## Cookies, carte et annonces

- Consentement : `src/data/cookie-config.ts` (textes, durée 180 jours) et `src/scripts/cookie-consent.ts`. Bandeau, préférences et bouton « Gérer mes cookies » (pied de page) sont ajoutés par `BaseLayout.astro`.
- Toute iframe Google Maps doit utiliser `<GoogleMap embedUrl mapsUrl />` (données dans `src/data/maps.ts`) : elle ne se charge qu'après accord.
- Annonces : `src/data/announcements.ts` (`enabled`, dates `startDate`/`endDate`). Elles tournent automatiquement (une par session, après le choix cookies), sans notion de priorité.
- `ContactForm`, `ReviewCard`, `ServiceCard` sont disponibles mais pas encore placés dans les pages. Clé Web3Forms : variable `PUBLIC_WEB3FORMS_KEY_ACCUEIL` et `PUBLIC_WEB3FORMS_KEY_DEVIS` (copier `.env.example` en `.env`).
