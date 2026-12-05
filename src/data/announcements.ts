
import { company } from "./company";
import { delais } from "./delais";
import { reproductionPrices, euro } from "./pricing";

export type AnnouncementLayout = "image" | "html" | "banner" | "flyer" | "liste";

export type AnnouncementType = "info" | "promotion" | "urgence";

export interface AnnouncementCTA {
  label: string;
  href: string;
}

export interface Announcement {
  id: string;
  title: string;
  /** Facultatif pour le layout « flyer » (image seule). */
  message?: string;
  type: AnnouncementType;
  layout: AnnouncementLayout;

  enabled: boolean;

  /** Ordre dans le carrousel : plus grand = affiché en premier (flyers = 10, autres = 0 par défaut). */
  priority?: number;

  startDate?: string | null;
  endDate?: string | null;

  image?: string | null;
  imageAlt?: string;

  eyebrow?: string;
  background?: string | null;

  /** Layout « liste » : lignes libellé + prix (ex. tarifs de reproduction de clés). */
  items?: { label: string; price?: string; image?: string }[];
  /** Layout « liste » : arguments (titre + texte court). */
  points?: { title: string; text: string }[];
  /** Layout « liste » : petite mention en bas (ex. « Agréé pour les copropriétés »). */
  note?: string;

  cta?: AnnouncementCTA | null;
  secondaryCta?: AnnouncementCTA | null;
}

/**
 * ANNONCES (fenêtre affichée une fois par session, après le choix cookies). Une seule est montrée,
 * en alternant entre celles qui sont éligibles.
 * AJOUTER   : copier un bloc { … } dans `announcements` avec un `id` unique.
 * SUPPRIMER : retirer le bloc.   DÉSACTIVER : `enabled: false`.
 * PLANIFIER : `startDate` / `endDate` au format "AAAA-MM-JJ" (ou null).
 * ORDRE     : toutes les annonces actives se parcourent dans UNE seule fenêtre (flèches, points, clavier, balayage) ; l'annonce montrée en premier change à chaque nouvelle session.
 * LAYOUT    : "banner" (fond coloré), "html" (fond clair), "image" (image en haut + texte ; fichier dans public/img/announcements/),
 *              "liste" (titre + lignes libellé/prix `items`, ou arguments `points`, + `note`),
 *              "flyer" (IMAGE SEULE, sans texte : affiche/flyer ; `title` = texte alternatif ; `cta` facultatif rend l'image cliquable).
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
  // ── Annonce BANNIÈRE (fond coloré) : serrurerie automobile (service présent sur le flyer de l'entreprise) ──
  {
    id: "serrurerie-auto",
    title: "Clé de voiture perdue, cassée ou bloquée ?",
    message:
      "Double de clé auto, programmation, télécommande, réparation de clé et ouverture de véhicule sans dégâts. Toutes marques, tous modèles.",
    type: "urgence",
    layout: "banner",
    enabled: true,
    startDate: null,
    endDate: null,
    eyebrow: "Serrurerie automobile",
    image: null,
    imageAlt: "",
    background: "#1a1f2e",
    cta: { label: "Appeler maintenant", href: `tel:${company.telephoneLien}` },
    secondaryCta: { label: "Voir nos services", href: "/pages/services" },
  },
  // ── Annonce HTML (fond clair) : devis gratuit, prix annoncé avant intervention ──
  {
    id: "devis-gratuit",
    title: "Devis gratuit, prix annoncé avant toute intervention",
    message: `Décrivez votre problème en 2 minutes : ${delais.reponseDevisPhrase.toLowerCase()}. En urgence, appelez-nous : arrivée en moyenne ${delais.arriveeCourte}, 24h/24 et 7j/7.`,
    type: "info",
    layout: "html",
    enabled: false,
    startDate: null,
    endDate: null,
    eyebrow: "Sans engagement",
    background: "#fff8e1",
    cta: { label: "Demander un devis", href: "/pages/devis" },
    secondaryCta: { label: "Appeler", href: `tel:${company.telephoneLien}` },
  },
  // ── Annonce IMAGE (visuel + texte) : sécurité des serrures ──
  {
    id: "securite-serrure",
    title: "Une serrure fiable, c'est une porte qui protège vraiment",
    message:
      "Cylindres haute sécurité, serrures multipoints, blindage de porte : nous vous conseillons la solution adaptée à votre porte, devis à l'appui.",
    type: "promotion",
    layout: "image",
    enabled: false,
    startDate: null,
    endDate: null,
    image: "/img/announcements/cylindre-securite.webp",
    imageAlt: "Cylindre de serrure vu en coupe, mécanisme en laiton et acier",
    eyebrow: "Sécurité",
    cta: { label: "Voir nos tarifs", href: "/pages/tarifs" },
    secondaryCta: { label: "Demander un devis", href: "/pages/devis" },
  },
  // ── Annonce LISTE : tarifs de reproduction de clés (prix centralisés dans pricing.ts → reproductionPrices) ──
  {
    id: "tarifs-cles",
    title: "Double de clés, badges et télécommandes",
    message: "Reproduction en atelier, tarifs à partir de :",
    type: "info",
    layout: "liste",
    enabled: false,
    startDate: null,
    endDate: null,
    eyebrow: "Reproduction de clés",
    items: reproductionPrices.map((p) => ({ label: p.label, price: `dès ${euro(p.from)}`, image: p.image })),
    note: "Badge d'immeuble copié en 2 minutes · agréé pour les copropriétés",
    cta: { label: "Tarifs et détails", href: "/services/reproduction-cles" },
    secondaryCta: { label: "Appeler", href: `tel:${company.telephoneLien}` },
  },
  // ── Annonce LISTE : reproduction de badges ──
  {
    id: "reproduction-badges",
    title: "Copiez ici tous vos badges d'immeuble",
    message: "Reproduction de badges, sur place, en atelier.",
    type: "promotion",
    layout: "liste",
    enabled: true,
    startDate: null,
    endDate: null,
    eyebrow: "Reproduction de badges",
    points: [
      { title: "Pratique", text: "Copiez votre badge pour tous les membres de votre foyer." },
      { title: "Rapide", text: "N'attendez pas : votre copie sur place en moins de 2 minutes." },
      { title: "Garantie", text: "Copie garantie 2 ans. Satisfait ou remboursé." },
    ],
    note: "Agréé pour les copropriétés",
    cta: { label: "Reproduction de clés et badges", href: "/services/reproduction-cles" },
    secondaryCta: { label: "Appeler", href: `tel:${company.telephoneLien}` },
  },
  // ── Annonces FLYER (image seule, sans texte) : flyers de l'entreprise ──
  {
    id: "flyer-automobile",
    title: "Flyer Atelier Bati : serrurerie automobile, toutes marques, 24h/24 7j/7",
    type: "promotion",
    layout: "flyer",
    priority: 10,
    enabled: true,
    startDate: null,
    endDate: null,
    image: "/img/announcements/flyer-automobile.webp",
    imageAlt:
      "Flyer Atelier Bati Père & Fils : serrurerie automobile, double de clé, programmation, télécommandes, toutes marques, 24h/24 et 7j/7, 07 59 65 60 65",
    cta: { label: "Appeler Atelier Bati", href: `tel:${company.telephoneLien}` },
  },
  {
    id: "flyer-services",
    title: "Flyer Atelier Bati : serrurier de confiance en Île-de-France",
    type: "promotion",
    layout: "flyer",
    priority: 10,
    enabled: false,
    startDate: null,
    endDate: null,
    image: "/img/announcements/flyer-services.webp",
    imageAlt:
      "Flyer Atelier Bati Père & Fils : serrurier de confiance en Île-de-France, ouverture de porte, blindage, vitrerie, rideau métallique, 24h/24 et 7j/7, 07 59 65 60 65",
    cta: { label: "Voir nos services", href: "/pages/services" },
  },
];
