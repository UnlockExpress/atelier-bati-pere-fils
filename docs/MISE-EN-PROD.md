# Mise en production

## 1. À corriger dans `src/data/company.ts` (fichier propre à l'entreprise, jamais écrasé par les envois)

Valeurs tirées de l'extrait Kbis du 26/07/2026 :

```ts
formeJuridique: 'SAS, société par actions simplifiée à associé unique',
formeCourte: 'SASU',
capital: '100 €',
rcsGreffe: 'Bobigny',
// adresse = le local commercial / bureau (20 rue Gambetta, Neuilly-sur-Marne) : on la garde pour le site et Google.
// Le siège social (86 rue Voltaire, 93100 Montreuil) se règle dans src/data/about.ts (champ `siege`).
```

À compléter plus tard (champs vides = non affichés) : `mediateur` (médiateur de la consommation, obligatoire pour la vente aux consommateurs), `assurance`.
Vérifier aussi : `dateCreation` (16/02/2026 = début d'activité, immatriculation au RCS le 20/02/2026) et `miseAJourLegale`.

## 2. Contenu à valider avant publication

- Assureur : le mémoire technique cite ERGO France (attestation du 17/04/2026 au 31/12/2026), un ancien document cite AXA. `about.ts` affiche ERGO France ; vider `assureur` si doute. L'attestation expire le 31/12/2026 : à renouveler.
- Annonces de démonstration (`demo-image`, `demo-html`) : à supprimer dans `src/data/announcements.ts`.
- Clés Web3Forms : deux variables dans `.env` (modèle : `.env.example`) — `PUBLIC_WEB3FORMS_KEY_ACCUEIL` (formulaire de l'accueil) et `PUBLIC_WEB3FORMS_KEY_DEVIS` (page Devis). Sur GitHub : Settings → Secrets and variables → Actions → mêmes noms. Puis tester un envoi réel et la redirection vers `/pages/merci`.
- Image de partage : remplacer `brand-logo.avif` (non lue par Facebook, WhatsApp) par un JPG/PNG 1200×630 et la passer en `ogImage` par défaut dans `BaseLayout.astro`.
- Les liens Snapchat de l'ancien nom (Unlock Express) ont été retirés de l'en-tête et du pied de page.

## 3. Déploiement GitHub Pages (Astro)

1. Dépôt GitHub, Settings → Pages → Source : **GitHub Actions**.
2. Copier `docs/deploy.yml.exemple` dans `.github/workflows/deploy.yml`.
3. `public/CNAME` (déjà présent) garde le domaine `serrurerieatelierbati.fr` dans le site construit. Le `.gitignore` ignorait `CNAME` : une exception a été ajoutée pour `public/CNAME`.
4. Fusionner `migration/astro` dans `main` seulement après test de l'aperçu (`npm run build && npm run preview`).
5. IONOS : enregistrements DNS inchangés (A vers GitHub Pages ou CNAME `www`). HTTPS : cocher « Enforce HTTPS » dans Pages.
6. Les anciennes URLs `.html` des articles redirigent vers les nouvelles (voir `legacy-redirects.ts`).

## 4. Après la mise en ligne

- Google Search Console : ajouter la propriété, envoyer `https://serrurerieatelierbati.fr/sitemap.xml`, demander l'indexation de l'accueil, de `/pages/entreprise` et d'une page service.
- Test des résultats enrichis (LocalBusiness, FAQ, fil d'Ariane) sur l'accueil, une page service et une page ville.
- PageSpeed sur l'accueil et un article (polices et icônes à héberger : voir la liste personnelle).
- Fiche Google Business : même adresse que celle du site (20 rue Gambetta), mêmes horaires, lien vers le site.
- Vérifier que `/404` s'affiche pour une adresse inexistante.
