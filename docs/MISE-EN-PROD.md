# Mise en production

## 1. À vérifier dans `src/data/company.ts` (fichier propre à l'entreprise, jamais écrasé par les envois)

Reporter fidèlement les informations de l'extrait Kbis (document à garder hors du dépôt) :

- `formeJuridique` / `formeCourte`, `capital`, `rcsGreffe`, `siren`, `siret`, `tva` ;
- `adresse` : le local commercial affiché sur le site et sur Google ; le siège social, s'il est différent, se règle dans `src/data/about.ts` (champ `siege`) ;
- `mediateur` (médiateur de la consommation, obligatoire pour la vente aux consommateurs) et `assurance` : à compléter ; un champ vide n'est pas affiché ;
- `dateCreation` et `miseAJourLegale`.

## 2. Contenu à valider avant publication

- Assurance : vérifier le nom de l'assureur dans `about.ts` (vider `assureur` en cas de doute) et la date de fin de l'attestation en cours.
- Annonces de démonstration (`demo-image`, `demo-html`) : à supprimer dans `src/data/announcements.ts`.
- Clés Web3Forms : voir le README (deux variables d'environnement). Tester un envoi réel pour chaque formulaire et la redirection vers `/pages/merci`.
- Image de partage : un JPG/PNG de 1200×630 pour Facebook et WhatsApp (valeur `ogImage` par défaut dans `BaseLayout.astro`).
- Réseaux et avis : `src/data/social.ts` (Snapchat, fiche Google Maps).

## 3. Déploiement GitHub Pages (Astro)

1. Dépôt GitHub, Settings → Pages → Source : **GitHub Actions**.
2. Copier `docs/deploy.yml.exemple` dans `.github/workflows/deploy.yml`.
3. `public/CNAME` (déjà présent) garde le domaine `serrurerieatelierbati.fr` dans le site construit. Le `.gitignore` ignorait `CNAME` : une exception a été ajoutée pour `public/CNAME`.
4. Travailler sur une branche, ouvrir une pull request : le workflow `ci.yml` vérifie types, build et tests avant la fusion dans `main` (qui déclenche le déploiement).
5. IONOS : enregistrements DNS inchangés (A vers GitHub Pages ou CNAME `www`). HTTPS : cocher « Enforce HTTPS » dans Pages.
6. Les anciennes URLs `.html` des articles redirigent vers les nouvelles (voir `legacy-redirects.ts`).

## 4. Après la mise en ligne

- Google Search Console : ajouter la propriété, envoyer `https://serrurerieatelierbati.fr/sitemap.xml`, demander l'indexation de l'accueil, de `/pages/entreprise` et d'une page service.
- Test des résultats enrichis (LocalBusiness, FAQ, fil d'Ariane) sur l'accueil, une page service et une page ville.
- PageSpeed sur l'accueil et un article (polices déjà hébergées ; les icônes Font Awesome sont encore chargées depuis un CDN).
- Fiche Google Business : même adresse que celle du site, mêmes horaires, lien vers le site.
- Vérifier que `/404` s'affiche pour une adresse inexistante.
