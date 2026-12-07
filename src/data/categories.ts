/**
 * Catégories du blog : identifiant (utilisé dans le registre et par le filtre du blog),
 * libellé affiché. La première catégorie d'un article donne l'étiquette colorée de sa carte.
 */
export const categories = {
  depannage: { label: "Dépannage" },
  urgence: { label: "Urgence" },
  securite: { label: "Sécurité" },
  conseils: { label: "Conseils" },
  tarifs: { label: "Tarifs" },
  technique: { label: "Technique" },
  vitrerie: { label: "Vitrerie" },
  domotique: { label: "Domotique" },
  coproprietes: { label: "Copropriétés" },
  comparatif: { label: "Comparatif" },
} as const;

export type CategoryId = keyof typeof categories;

/** Ordre des boutons de filtre (le bouton « Nouveaux » et « Tous » sont ajoutés par la page). */
export const categoryOrder = Object.keys(categories) as CategoryId[];
