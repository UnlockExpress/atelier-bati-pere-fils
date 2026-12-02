/**
 * CATALOGUE DES SERVICES (source unique).
 * Alimente : liste du pied de page, listes déroulantes des formulaires, cartes services.
 * `priceId` renvoie à src/data/pricing.ts ; sans priceId = « sur devis ».
 */
export interface Service {
  id: string;
  name: string;
  /** Proposé dans les listes déroulantes des formulaires */
  inForms?: boolean;
  /** Affiché dans le pied de page */
  inFooter?: boolean;
  priceId?: string;
  /** Page dédiée (quand elle existera) */
  href?: string;
}

export const services: Service[] = [
  { id: "ouverture-porte", name: "Ouverture de porte", inForms: true, inFooter: true, priceId: "porte-claquee", href: "/services/ouverture-porte" },
  { id: "serrure-bloquee", name: "Serrure bloquée", inForms: true, priceId: "serrure-bloquee" },
  { id: "changement-serrure", name: "Changement de serrure", inForms: true, inFooter: true, priceId: "cylindre-standard", href: "/services/changement-serrure" },
  { id: "remplacement-cylindre", name: "Remplacement de cylindre", inForms: true, priceId: "cylindre-standard" },
  { id: "serrure-3-points", name: "Installation serrure 3 points", inForms: true, priceId: "multipoints-3" },
  { id: "vitrerie-urgence", name: "Vitrerie d'urgence", inFooter: true, priceId: "simple-vitrage", href: "/services/vitrerie-urgence" },
  { id: "vitrerie", name: "Vitrerie / Vitrage", inForms: true, priceId: "simple-vitrage" },
  { id: "apres-effraction", name: "Après effraction", inFooter: true, priceId: "fermeture-provisoire" },
  { id: "porte-palliere", name: "Porte palière", inFooter: true },
  { id: "blindage-porte", name: "Blindage de porte", inForms: true, inFooter: true, href: "/services/blindage-porte" },
  { id: "remplacement-vitre", name: "Remplacement vitre", inFooter: true, priceId: "simple-vitrage" },
  { id: "cornieres", name: "Cornières anti‑pince", inFooter: true, priceId: "cornieres" },
  { id: "volets-roulants", name: "Volets roulants", inFooter: true, priceId: "volets-roulants" },
  { id: "syndics-copropriete", name: "Syndics et copropriétés", inFooter: true, href: "/services/syndics-copropriete" },
  { id: "controle-acces-badges", name: "Contrôle d'accès et badges", inFooter: true, href: "/services/controle-acces-badges" },
  { id: "tarifs", name: "Tarifs serrurerie", inFooter: true, href: "/pages/tarifs" },
];

export const servicesFor = (key: "inForms" | "inFooter"): Service[] => services.filter((s) => s[key]);
