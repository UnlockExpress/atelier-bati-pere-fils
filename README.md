# Site vitrine — Atelier Bati Père & Fils

Site statique (Astro + TypeScript) de serrurerie, vitrerie et métallerie, publié sur GitHub Pages.
Aucune base de données, aucun serveur : le site est construit en pages HTML, puis mis en ligne.

> **Ce dépôt ne doit contenir aucun secret.** Clés, mots de passe, pièces d'identité, documents comptables ou contrats n'y ont pas leur place. Voir « Ce qu'il ne faut jamais publier ».

## Démarrage rapide

Prérequis : Node.js 22 ou plus récent.

```bash
npm install            # une seule fois
cp .env.example .env   # puis renseigner les clés des formulaires (voir plus bas)
npm run dev            # site local, rechargé à chaque modification
npm run build          # construit le site dans dist/
npm run preview        # teste le site construit
```

## Où modifier quoi

Tout le contenu courant se change dans `src/data/` sans toucher au code. Le détail pas à pas est dans **`docs/GUIDE.md`**.

| Je veux… | Fichier |
|---|---|
| Changer téléphone, adresse, e-mail, mentions légales | `src/data/company.ts` |
| Changer un prix | `src/data/pricing.ts` (il se met à jour partout) |
| Ajouter / retirer un service | `src/data/services.ts`, `src/data/service-pages*.ts` |
| Ajouter une ville ou un arrondissement | `src/data/zones*.ts` |
| Publier un article | `npm run article:new` (voir `docs/ARTICLES.md`) |
| Gérer les avis clients | `src/data/reviews.ts` |
| Gérer les annonces de l'accueil | `src/data/announcements.ts` |
| Ajouter une image à la galerie | déposer le fichier dans `public/galerie/<catégorie>/` |
| Ajouter une icône | classe `fa-solid fa-nom` puis `node scripts/build-icons.mjs` (voir docs/GUIDE.md) |
| Modifier Snapchat / lien Google Maps | `src/data/social.ts` |
| Changer les polices | `public/font/stylesheet.css` (variables `--font-display`, `--font-heading`, `--font-body`) |

Après toute modification : `npm run build` doit se terminer sans erreur avant de publier.

## Variables d'environnement

Deux clés d'accès Web3Forms (une par formulaire), **jamais écrites dans le code** :

| Nom | Rôle |
|---|---|
| `PUBLIC_WEB3FORMS_KEY_ACCUEIL` | formulaire de l'accueil |
| `PUBLIC_WEB3FORMS_KEY_DEVIS` | formulaire de la page Devis |

- En local : dans le fichier `.env` (ignoré par Git).
- En production : dépôt GitHub → Settings → Secrets and variables → Actions → *New repository secret*, avec ces deux noms.
- Ces clés sont des clés « publiques » de Web3Forms (visibles dans le navigateur par conception) : les limiter côté Web3Forms au domaine du site.

## Mise en ligne (GitHub Pages)

1. Dépôt GitHub → Settings → Pages → Source : **GitHub Actions**.
2. Copier `docs/deploy.yml.exemple` vers `.github/workflows/deploy.yml`.
3. Ajouter les deux secrets ci-dessus.
4. Tester en local (`npm run build && npm run preview`), puis fusionner dans la branche `main` : le déploiement est automatique.
5. Domaine : le fichier `public/CNAME` conserve le nom de domaine ; DNS chez le registrar, puis cocher « Enforce HTTPS » dans Pages.

Checklist détaillée avant et après la mise en ligne : **`docs/MISE-EN-PROD.md`**.

## Contrôles avant chaque publication

- [ ] `npm run build` sans erreur ni avertissement
- [ ] Un seul `<h1>` par page, un titre (≤ 60 caractères) et une description uniques
- [ ] Aucun lien cassé (menu, pied de page, boutons, `/404`)
- [ ] Téléphone, WhatsApp, e-mail identiques partout (ils viennent de `company.ts`)
- [ ] Prix cohérents avec `pricing.ts`
- [ ] Formulaires : envoi réel de test + redirection vers `/pages/merci`
- [ ] Mobile (390 px) et ordinateur : pas de défilement horizontal

## Structure

```
src/
  pages/        pages du site (accueil, /pages/*, /services/*, /zones/*, /articles/*)
  layouts/      gabarits communs (BaseLayout, ArticleLayout, LandingLayout)
  components/   en-tête, pied de page, cartes, cookies, annonces…
  data/         ← contenu modifiable (prix, services, zones, avis, galerie…)
  content/      corps des articles (HTML)
  lib/          outils (mise en forme SEO des articles, FAQ, formulaires)
public/         CSS, JavaScript, polices, images, robots/CNAME
docs/           guides
```

## Référencement (SEO)

Générés automatiquement : `sitemap.xml`, `robots.txt`, balises canoniques, Open Graph, fil d'Ariane et données structurées (entreprise locale, FAQ, services). Les articles reçoivent à la construction un seul `<h1>`, des sections, un sommaire, des liens internes vers les services et les villes. Après la mise en ligne : envoyer le sitemap dans Google Search Console.

## Ce qu'il ne faut jamais publier

- le fichier `.env` et toute clé ou mot de passe ;
- extraits Kbis, pièces d'identité, attestations d'assurance, contrats, devis ou factures de clients ;
- coordonnées personnelles de clients ou de salariés (avis : prénom et initiale seulement) ;
- RIB, numéros de compte ou identifiants d'outils internes.

Les informations d'entreprise affichées sur le site (nom, SIRET, adresse du local, téléphone) sont des données publiques et se règlent uniquement dans `src/data/company.ts`.
