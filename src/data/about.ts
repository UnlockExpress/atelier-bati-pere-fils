/**
 * Données de la page « L'entreprise » (/pages/entreprise) qui ne sont pas dans company.ts.
 * Source : mémoire technique et extrait Kbis de l'entreprise.
 * Ne rien affirmer ici que l'on ne peut pas prouver (certifications, partenariats, références).
 */
import { adresseComplete } from "./company";

export const about = {
  /** Siège social (extrait Kbis du 26/07/2026) — domiciliation. Laisser vide pour ne pas l'afficher. */
  siege: { rue: "86 rue Voltaire", codePostal: "93100", ville: "Montreuil" },
  experience: "sept années d'expérience",
  partenaires: "six artisans partenaires",
  /** Assurance (attestation d'assurance). `assureur` vide = nom non affiché. */
  assurance: {
    garanties: "responsabilité civile générale et responsabilité civile décennale obligatoire",
    activite: "Serrurerie-métallerie",
    assureur: "ERGO France",
  },
  marques: ["Heracles", "Vachette", "Picard", "Fichet", "ABUS", "ISEO", "dormakaba", "Valente"],
  moyens: [
    "Machines Silca pour la reproduction de clés",
    "Outillage électroportatif Milwaukee",
    "Matériel de soudure et de métallerie",
    "Matériel de contrôle d'accès",
    "Véhicules utilitaires professionnels",
    "Stock de fournitures et de pièces",
  ],
};

/** Adresse du siège social pour les pages légales (retombe sur l'adresse de company.ts si `siege` est vide). */
export const siegeComplete = about.siege.rue
  ? `${about.siege.rue}, ${about.siege.codePostal} ${about.siege.ville}`
  : adresseComplete;
