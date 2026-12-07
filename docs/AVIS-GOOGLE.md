# Demandes d'avis Google après intervention

L'intervention et le paiement se font **hors du site** : le site ne peut donc pas déclencher la demande tout seul. La solution est de donner au technicien un outil de 20 secondes, et de mettre le lien partout où le client passe.

## Les 3 canaux
1. **Message au client** (le plus efficace) : le technicien ouvre `https://serrurerieatelierbati.fr/pages/demande-avis` sur son téléphone (page non indexée, à mettre en favori), saisit le prénom et le mobile, puis touche **SMS** ou **WhatsApp** : le message est prérempli avec le lien. À envoyer dans les 24 h.
2. **QR code** : la même page affiche un QR code imprimable. À mettre sur la facture / le devis (modèle Word ou PDF) et sur une carte laissée au client. Le client scanne et arrive sur la fiche Google.
3. **Page Avis clients** du site : le bouton « Laisser un avis » y existe déjà.

## Réglage obligatoire (5 minutes)
1. Fiche Google Business → **Demander des avis** → copier le lien court (`https://g.page/r/…/review`).
2. Le coller dans `src/data/review-request.ts` (`googleReviewUrl`).
3. Régénérer le QR : `npm i --no-save qrcode && npm run qr`, puis publier.
Tant que le lien n'est pas renseigné, la fiche Google Maps est utilisée (le QR est alors plus dense et moins pratique).

## Règles à respecter
- Demander à **tous** les clients (pas de tri des satisfaits : interdit, et Google le sanctionne).
- Aucune contrepartie (remise, cadeau) en échange d'un avis.
- Le message type est modifiable dans `review-request.ts` (`reviewMessage`).
- Informer le client sur la facture qu'il peut recevoir ce message : pas de relance, un seul envoi.
- Aucune donnée n'est stockée par le site : le prénom et le numéro restent dans le navigateur du technicien et servent uniquement à ouvrir l'application SMS/WhatsApp.
