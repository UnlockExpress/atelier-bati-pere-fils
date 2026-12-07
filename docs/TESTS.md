# Tests et GitHub Actions — guide d'utilisation

## Ce que vérifient les tests

**Tests statiques** (`npm test`, ~1 s, aucune dépendance) — lisent le dossier `dist/` :
- chaque page indexable a un `<title>`, une description (50–200 caractères) et un seul `<h1>` ;
- aucun lien interne ou image locale cassé ;
- toutes les URL du `sitemap.xml` existent ;
- pas de « undefined », « [object Object] » ou « NaN » dans le texte ;
- la base du chatbot est cohérente (chaque bouton mène à une réponse existante) ;
- les pages clés (double de clé, 77, 60, simulateur) existent ; l'outil `demande-avis` n'est pas indexé.

**Tests de parcours** (`npm run test:e2e`, ~20 s, Chromium) :
- le menu s'ouvre au survol et reste lisible (le bug du panneau étroit ne reviendra pas) ;
- le simulateur : choix → fourchette → formulaire → confirmation (l'envoi Web3Forms est simulé) ;
- le chatbot répond, y compris pour une commune « à confirmer » ;
- aucun débordement horizontal sur mobile (390 px) sur 6 pages.

## Lancer les tests chez vous
```bash
npm run build          # obligatoire avant les tests
npm test               # tests statiques
npm i --no-save playwright && npx playwright install chromium   # une seule fois
npm run test:e2e       # tests de navigateur
```

## GitHub Actions
Le fichier `.github/workflows/ci.yml` s'exécute à chaque `push` (branches `main` et `migration/astro`) et à chaque pull request : types (`npm run check`) → build → tests statiques → tests de navigateur. Il **ne publie rien** : votre workflow de déploiement GitHub Pages reste inchangé.
- Résultat : onglet **Actions** du dépôt ; une croix rouge indique l'étape en échec (le journal donne le message).
- Secrets : si `PUBLIC_WEB3FORMS_KEY_ACCUEIL` / `_DEVIS` existent dans *Settings → Secrets*, ils sont utilisés ; sinon une valeur factice sert au test.
- Pour **bloquer le déploiement quand un test échoue** : dans votre workflow de déploiement, ajoutez `needs: verifier` (si les deux jobs sont dans le même fichier) ou activez la règle « Require status checks » dans *Settings → Branches*.

## Ajouter un test
- Statique : copier un bloc `test("…", () => { … })` dans `tests/dist.test.mjs`.
- Parcours : copier un bloc de `tests/e2e.test.mjs` (utiliser `page()` puis `p.goto(base + "/chemin")`).
- Un test rouge après une modification du site est normal si le comportement a changé volontairement : adapter le test dans la même modification.
