/**
 * SOURCE UNIQUE DES PRIX.
 * Modifier un montant ici le change partout : grille tarifaire, pages services, accueil,
 * encarts « Dès X€ », etc. Tous les prix sont TTC.
 */

/** Majoration nuit (20h–8h), week-end et jours fériés, en %. */
export const nightSurchargePercent = 50;
export const dayHours = "8h–20h";

/** SOURCE UNIQUE des moyens de paiement acceptés (pages, CGV, FAQ, chatbot). */
export const paiement = {
  long: "carte bancaire, espèces ou virement",
  court: "CB, espèces ou virement",
  /** Puces compactes (accueil). */
  puce: "CB, espèces, virement",
  /** Rappel utile : jamais d'acompte pour un dépannage. */
  acompte: "Aucun acompte n'est demandé pour un dépannage : vous payez une fois le travail terminé et validé.",
};

export interface PriceRow {
  id: string;
  label: string;
  /** Fourchette de prix en journée [min, max] en € TTC */
  day: [number, number];
}

/** Grille tarifaire complète (page « Tarifs »). Le prix nuit/week-end est calculé automatiquement. */
export const priceGrid: PriceRow[] = [
  { id: "porte-claquee", label: "Porte claquée / ouverture fine", day: [120, 180] },
  { id: "serrure-bloquee", label: "Serrure bloquée (standard)", day: [130, 190] },
  { id: "serrure-bloquee-blindee", label: "Serrure bloquée (porte blindée)", day: [180, 280] },
  { id: "cylindre-standard", label: "Remplacement cylindre standard", day: [120, 180] },
  { id: "cylindre-a2p", label: "Remplacement cylindre haute sécurité A2P", day: [180, 280] },
  { id: "multipoints-3", label: "Serrure multipoints 3 pts (fourni + posé)", day: [450, 850] },
  { id: "multipoints-5", label: "Serrure multipoints 5 pts (fourni + posé)", day: [600, 1200] },
  { id: "reparation-serrure", label: "Réparation serrure", day: [80, 190] },
  { id: "cornieres", label: "Cornières anti-pince", day: [250, 350] },
  { id: "pack-securite", label: "Pack sécurité complet", day: [450, 700] },
  { id: "simple-vitrage", label: "Simple vitrage", day: [150, 300] },
  { id: "double-vitrage", label: "Double vitrage", day: [250, 500] },
  { id: "vitrage-securite", label: "Vitrage sécurité / feuilleté", day: [350, 800] },
  { id: "fermeture-provisoire", label: "Fermeture provisoire après effraction", day: [210, 350] },
];

/** Prix « à partir de » des prestations qui ne figurent pas dans la grille. */
export const extraFromPrices: Record<string, number> = {
  "blindage-installation": 1590,
  "audit-securite": 159,
  "maintenance-preventive": 109,
  "copropriete-cle-en-main": 1059,
  "portes-coulissantes": 2590,
  "fenetres-pvc": 399,
  "volets-roulants": 65,
  "cle-entreprise-copropriete": 590,
};

/** Reproduction de clés, badges et télécommandes en atelier : prix « à partir de » (affiche de l'atelier). */
export const reproductionPrices: { id: string; label: string; from: number; image: string }[] = [
  { id: "cle-plate", label: "Clés plates", from: 7, image: "/img/cles/cle-plate.svg" },
  { id: "cle-plate-couleur", label: "Clés plates couleur", from: 8, image: "/img/cles/cle-plate-couleur.svg" },
  { id: "cle-gorge", label: "Clés à gorge", from: 15, image: "/img/cles/cle-gorge.svg" },
  { id: "badge", label: "Badge d'immeuble", from: 30, image: "/img/cles/badge.svg" },
  { id: "cle-points", label: "Clés à points", from: 35, image: "/img/cles/cle-points.svg" },
  { id: "telecommande-portail", label: "Télécommande portail", from: 55, image: "/img/cles/telecommande-portail.svg" },
  { id: "cle-voiture-transpondeur", label: "Clé voiture avec transpondeur", from: 60, image: "/img/cles/cle-voiture-transpondeur.svg" },
  { id: "cle-brevetee", label: "Clés brevetées", from: 90, image: "/img/cles/cle-brevetee.svg" },
  { id: "cle-voiture-telecommande", label: "Clé voiture avec télécommande", from: 130, image: "/img/cles/cle-voiture-telecommande.svg" },
];

const rows = new Map(priceGrid.map((r) => [r.id, r]));

/** Prix « à partir de » d'un id (grille = minimum de la journée). Erreur si l'id est inconnu. */
export function fromPrice(id: string): number {
  const row = rows.get(id);
  if (row) return row.day[0];
  const extra = extraFromPrices[id];
  if (extra === undefined) throw new Error(`Prix inconnu : « ${id} » (voir src/data/pricing.ts)`);
  return extra;
}

export const formatNumber = (n: number): string => new Intl.NumberFormat("fr-FR").format(n).replace(/ /g, " ");

/** « 1 590 » → « 1 590€ » */
export const euro = (n: number): string => `${formatNumber(n)}€`;

/** « Dès 120€ » */
export const fromShort = (id: string): string => `Dès ${euro(fromPrice(id))}`;

/** « À partir de 120€ TTC » */
export const fromTTC = (id: string): string => `À partir de ${euro(fromPrice(id))} TTC`;

/** « 120 – 180 € » */
export const range = (r: [number, number]): string => `${formatNumber(r[0])} – ${formatNumber(r[1])} €`;

/** Fourchette nuit / week-end calculée avec la majoration. */
export const nightRange = (r: PriceRow): [number, number] => [
  Math.round((r.day[0] * (100 + nightSurchargePercent)) / 100),
  Math.round((r.day[1] * (100 + nightSurchargePercent)) / 100),
];
