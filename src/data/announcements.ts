
import { company } from "./company";

export type AnnouncementLayout = "image" | "html" | "banner";

export type AnnouncementType = "info" | "promotion" | "urgence";

export interface AnnouncementCTA {
  label: string;
  href: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  type: AnnouncementType;
  layout: AnnouncementLayout;

  enabled: boolean;
  priority: number;

  startDate?: string | null;
  endDate?: string | null;

  image?: string | null;
  imageAlt?: string;

  eyebrow?: string;
  background?: string | null;

  cta?: AnnouncementCTA | null;
  secondaryCta?: AnnouncementCTA | null;
}

/**
 * ANNONCES (fenêtre affichée une fois par session, après le choix cookies). Une seule est montrée,
 * en alternant entre celles qui sont éligibles.
 * AJOUTER   : copier un bloc { … } dans `announcements` avec un `id` unique.
 * SUPPRIMER : retirer le bloc.   DÉSACTIVER : `enabled: false`.
 * PLANIFIER : `startDate` / `endDate` au format "AAAA-MM-JJ" (ou null).
 * ORDRE     : `priority` plus grand = plus prioritaire.
 * LAYOUT    : "banner" (fond coloré), "html" (fond clair), "image" (image en haut ; fichier dans public/img/announcements/).
 */
export const announcements: Announcement[] = [
  {
    id: "depannage-24h",
    title: "Dépannage serrurerie 24h/24",
    message:
      "Notre équipe intervient à Paris et en Île-de-France pour vos urgences en serrurerie et vitrerie.",
    type: "urgence",
    layout: "banner",
    enabled: true,
    priority: 10,
    startDate: null,
    endDate: null,
    eyebrow: "Disponible 7j/7",
    image: null,
    imageAlt: "",
    background: "#8c4b26",
    cta: {
      label: "Appeler maintenant",
      href: `tel:${company.telephoneLien}`,
    },
    secondaryCta: {
      label: "Demander un devis",
      href: "/pages/devis",
    },
  },
  // ── DÉMOS pour tester les mises en page : à supprimer ou passer en `enabled: false` avant la mise en ligne ──
  {
    id: "demo-image",
    title: "Annonce de démonstration (image)",
    message: "Texte de test pour la mise en page « image ». Remplacez l'image et le texte, puis activez.",
    type: "promotion",
    layout: "image",
    enabled: true,
    priority: 5,
    startDate: null,
    endDate: null,
    image: "/img/announcements/offre-hiver.webp",
    imageAlt: "Image de démonstration",
    eyebrow: "Démo",
    cta: { label: "Demander un devis", href: "/pages/devis" },
  },
  {
    id: "demo-html",
    title: "Annonce de démonstration (texte)",
    message: "Texte de test pour la mise en page « html » : fond clair, titre, message et deux boutons.",
    type: "info",
    layout: "html",
    enabled: true,
    priority: 4,
    startDate: null,
    endDate: null,
    eyebrow: "Démo",
    background: "#fff7f0",
    cta: { label: "Voir nos services", href: "/pages/services" },
    secondaryCta: { label: "Appeler", href: `tel:${company.telephoneLien}` },
  },
];
