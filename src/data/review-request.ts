/**
 * DEMANDES D'AVIS GOOGLE après intervention.
 * `googleReviewUrl` : lien DIRECT d'écriture d'avis. Pour l'obtenir : fiche Google Business → « Demander des avis »
 * → copier le lien court (https://g.page/r/…/review). Tant qu'il est vide, la fiche Google Maps est utilisée.
 * Après l'avoir renseigné, régénérer le QR code : `npm i --no-save qrcode && npm run qr`.
 */
import { social } from "./social";
import { company } from "./company";

export const googleReviewUrl = "https://search.google.com/local/writereview?placeid=ChIJH9o40AkT5kcRyeEf7OmXbOc";

export const reviewLink: string = googleReviewUrl || social.googleFeedbackUrl;

/** Message envoyé au client (SMS / WhatsApp). {prenom} et {lien} sont remplacés. Ton neutre : on ne trie pas les clients. */
export const reviewMessage =
  `Bonjour {prenom}, merci d'avoir fait appel à ${company.nom}. Votre avis, quel qu'il soit, nous aide à nous améliorer et aide d'autres personnes à choisir un serrurier : {lien} (1 minute). Merci !`;
