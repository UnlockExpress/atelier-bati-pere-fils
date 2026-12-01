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

## Articles

**Ajouter** : `npm run article:new -- mon-slug "Titre" --cat=conseils`, remplir le HTML créé, remplacer les `TODO` dans l'entrée de `articles.ts`, déposer `public/img/articles/mon-slug.webp`. Détail : `docs/ARTICLES.md`.

**Modifier** : texte → `src/content/articles/<slug>.html` ; titre, description, date, image → entrée dans `articles.ts`. Pour signaler une mise à jour, ajouter `updated: "AAAA-MM-JJ"`.

**Supprimer** : retirer l'entrée dans `articles.ts` ET supprimer le fichier `.html` (sinon le build signale un fichier orphelin). L'ancienne URL de `legacy-redirects.ts` redirige alors vers le blog.

## Avis

`src/data/reviews.ts`, tableau `allReviews`.
- **Ajouter** : copier un bloc `{ author, rating, text, date: "AAAA-MM-JJ" }`.
- **Modifier** : éditer le bloc. **Masquer** sans supprimer : `hidden: true`. **Supprimer** : retirer le bloc.
- La note affichée, le nombre d'avis et la date de mise à jour sont dans `reviewStats` (à tenir à jour à la main). `homeLimit` = nombre d'avis sur l'accueil.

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
