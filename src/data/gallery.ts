/**
 * Galerie du site (page /pages/galerie + aperçu sur /pages/intervention).
 * Pour ajouter une image : copier le fichier dans public/img/ puis ajouter UNE ligne ci-dessous.
 * Renseigner toujours alt (description pour les non-voyants et Google), width/height réels, et un lien utile.
 */
export type GalleryCategory = "serrurerie" | "securite" | "metallerie" | "atelier";

export interface GalleryItem {
  src: string;
  width: number;
  height: number;
  /** Description de l'image (référencement + accessibilité). */
  alt: string;
  /** Légende courte affichée sous l'image. */
  title: string;
  category: GalleryCategory;
  /** Page liée (prestation, zone…). */
  href: string;
  linkLabel: string;
}

export const galleryCategories: Record<GalleryCategory, string> = {
  serrurerie: "Serrurerie",
  securite: "Sécurité & blindage",
  metallerie: "Métallerie & fermetures",
  atelier: "L'entreprise",
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/img/services/ouverture_de_Porte.webp",
    width: 1024, height: 1536,
    alt: "Ouverture de porte claquée ou fermée à clé par un serrurier, sans dégât sur la serrure",
    title: "Ouverture de porte",
    category: "serrurerie",
    href: "/services/ouverture-porte",
    linkLabel: "Voir l'ouverture de porte",
  },
  {
    src: "/img/services/changement_serrure.webp",
    width: 1024, height: 1536,
    alt: "Changement de serrure et de cylindre sur une porte d'entrée",
    title: "Changement de serrure",
    category: "serrurerie",
    href: "/services/changement-serrure",
    linkLabel: "Voir le changement de serrure",
  },
  {
    src: "/img/services/d%C3%A9pannage_d'urgence_rapide.webp",
    width: 1536, height: 1024,
    alt: "Dépannage serrurerie d'urgence rapide, 24h/24 et 7j/7 en Île-de-France",
    title: "Dépannage d'urgence",
    category: "serrurerie",
    href: "/services/serrure-bloquee-cle-cassee",
    linkLabel: "Serrure bloquée, clé cassée",
  },
  {
    src: "/img/services/installation_de_poign%C3%A9es.webp",
    width: 1024, height: 1024,
    alt: "Installation de poignées et de béquilles de porte",
    title: "Poignées et béquilles",
    category: "serrurerie",
    href: "/pages/services",
    linkLabel: "Toutes nos prestations",
  },
  {
    src: "/img/services/haute_s%C3%A9curit%C3%A9.webp",
    width: 1024, height: 1536,
    alt: "Serrure haute sécurité multipoints installée sur une porte palière",
    title: "Serrure haute sécurité",
    category: "securite",
    href: "/services/serrure-multipoints",
    linkLabel: "Voir la serrure multipoints",
  },
  {
    src: "/img/services/porte_blind%C3%A9e.webp",
    width: 1024, height: 1536,
    alt: "Porte blindée posée par un serrurier pour renforcer la sécurité d'un logement",
    title: "Porte blindée",
    category: "securite",
    href: "/services/blindage-porte",
    linkLabel: "Voir le blindage de porte",
  },
  {
    src: "/img/services/renforcement_de_portes_existantes.webp",
    width: 1024, height: 1536,
    alt: "Renforcement d'une porte existante : plaque de blindage et cornières anti-pince",
    title: "Renforcement de porte existante",
    category: "securite",
    href: "/services/cornieres-anti-pince",
    linkLabel: "Voir les cornières anti-pince",
  },
  {
    src: "/img/services/installation_de_rideau_m%C3%A9tallique.webp",
    width: 1024, height: 1536,
    alt: "Installation d'un rideau métallique sur une boutique ou un local professionnel",
    title: "Rideau métallique",
    category: "metallerie",
    href: "/services/rideaux-metalliques",
    linkLabel: "Voir les rideaux métalliques",
  },
  {
    src: "/facade.avif",
    width: 960, height: 1280,
    alt: "Façade du local Atelier Bati Père & Fils, serrurerie et métallerie",
    title: "Notre local",
    category: "atelier",
    href: "/pages/entreprise",
    linkLabel: "Découvrir l'entreprise",
  },
  {
    src: "/brand-logo.avif",
    width: 1280, height: 853,
    alt: "Logo de l'entreprise Atelier Bati Père & Fils",
    title: "Atelier Bati Père & Fils",
    category: "atelier",
    href: "/pages/entreprise",
    linkLabel: "Qui sommes-nous ?",
  },
  {
    src: "/img/carte-ile-de-france-oise.webp",
    width: 1024, height: 1024,
    alt: "Carte des zones d'intervention d'Atelier Bati Père & Fils à Paris, en Île-de-France et dans l'Oise",
    title: "Nos zones d'intervention",
    category: "atelier",
    href: "/pages/intervention",
    linkLabel: "Voir toutes les zones",
  },
];

/** Images mises en avant sur la page Interventions (mosaïque d'aperçu). */
export const galleryPreview = ["Notre local", "Porte blindée", "Rideau métallique", "Nos zones d'intervention"]
  .map((t) => galleryItems.find((i) => i.title === t))
  .filter((i): i is GalleryItem => i !== undefined);
