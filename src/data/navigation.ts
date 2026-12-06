/**
 * MENU PRINCIPAL (source unique du header, desktop + mobile).
 * MODIFIER : éditer un libellé / une description / un lien. AJOUTER un lien : une ligne dans `items` d'un groupe.
 * Les liens vers /services/… et /zones/… sont vérifiés au build (un slug inconnu fait échouer la build).
 * `feature` = le côté illustré du dropdown (SVG choisi par `art`, voir NavIllustration.astro).
 * `current` des pages (BaseLayout) → `match` : le menu parent est surligné.
 */
import { getServicePage, getZone, servicePath, zonePath } from "../lib/landing";
import { company } from "./company";
import { delais } from "./delais";
import { fromTTC, reproductionPrices, euro } from "./pricing";

export interface NavItem { label: string; href: string; desc?: string; icon?: string; badge?: string }
export interface NavGroup { title: string; items: NavItem[] }
export interface NavMenu {
  id: string;
  label: string;
  icon: string;
  match: string[]; // valeurs de `current` qui surlignent ce menu
  groups: NavGroup[];
  feature: { art: "serrure" | "tarif" | "carte" | "immeuble" | "livre" | "bouclier"; title: string; text: string; cta: { label: string; href: string } };
}

const svc = (slug: string, desc: string, icon: string, label?: string, badge?: string): NavItem => {
  const p = getServicePage(slug);
  if (!p) throw new Error(`navigation.ts : service inconnu « ${slug} »`);
  return { label: label ?? p.name, href: servicePath(slug), desc, icon, badge };
};
const zone = (slug: string, label?: string): NavItem => {
  const z = getZone(slug);
  if (!z) throw new Error(`navigation.ts : zone inconnue « ${slug} »`);
  return { label: label ?? z.name, href: zonePath(slug), icon: "fa-solid fa-location-dot" };
};

export const navMenus: NavMenu[] = [
  {
    id: "services",
    label: "Services",
    icon: "fa-solid fa-key",
    match: ["services"],
    groups: [
      {
        title: "Urgence 24h/24",
        items: [
          svc("ouverture-porte", "Porte claquée ou fermée à clé", "fa-solid fa-door-open", undefined, "24h/24"),
          svc("serrure-bloquee-cle-cassee", "Clé cassée, cylindre qui force", "fa-solid fa-key"),
          svc("vitrerie-urgence", "Vitre cassée, mise en sécurité", "fa-solid fa-shield-halved"),
          svc("apres-effraction", "Sécurisation après cambriolage", "fa-solid fa-triangle-exclamation"),
        ],
      },
      {
        title: "Sécuriser sa porte",
        items: [
          svc("changement-serrure", "Serrure et cylindre", "fa-solid fa-lock"),
          svc("serrure-multipoints", "3 ou 5 points de fermeture", "fa-solid fa-lock"),
          svc("blindage-porte", "Blindage et porte blindée", "fa-solid fa-shield-halved"),
          svc("cornieres-anti-pince", "Protection anti-effraction", "fa-solid fa-shield"),
        ],
      },
      {
        title: "Clés, accès et métal",
        items: [
          svc("reproduction-cles", "Clés, badges, télécommandes", "fa-solid fa-key", undefined, `dès ${euro(Math.min(...reproductionPrices.map((p) => p.from)))}`),
          svc("controle-acces-badges", "Immeubles et locaux", "fa-solid fa-headset"),
          svc("rideaux-metalliques", "Rideaux, grilles, volets", "fa-solid fa-store", "Rideaux et grilles"),
          svc("metallerie-soudure", "Sur mesure : garde-corps, portes", "fa-solid fa-screwdriver-wrench"),
        ],
      },
    ],
    feature: { art: "serrure", title: "Bloqué dehors ?", text: `Intervention 24h/24, arrivée généralement ${delais.arriveeUrgence}. Prix annoncé avant de commencer.`, cta: { label: "Tous les services", href: "/pages/services" } },
  },
  {
    id: "tarifs",
    label: "Tarifs et devis",
    icon: "fa-solid fa-tag",
    match: ["tarifs", "devis"],
    groups: [
      {
        title: "Connaître le prix",
        items: [
          { label: "Simulateur de prix", href: "/pages/simulateur", desc: "Estimez en 3 questions", icon: "fa-solid fa-calculator", badge: "nouveau" },
          { label: "Grille des tarifs", href: "/pages/tarifs", desc: `Ouverture de porte ${fromTTC("porte-claquee").toLowerCase()}`, icon: "fa-solid fa-tag" },
          { label: "Prix d'une reproduction de clé", href: "/services/reproduction-cles", desc: "Tarifs de l'atelier avec images", icon: "fa-solid fa-key" },
          { label: "Combien coûte un serrurier ?", href: "/articles/combien-coute-serrurier", desc: "Le guide complet", icon: "fa-solid fa-euro-sign" },
        ],
      },
      {
        title: "Demander un devis",
        items: [
          { label: "Devis gratuit", href: "/pages/devis", desc: `Réponse sous ${delais.reponseDevis}`, icon: "fa-solid fa-calculator", badge: "gratuit" },
          { label: "Syndics et copropriétés", href: "/pages/coproprietes", desc: "Devis AG, plaquette, partenariat", icon: "fa-regular fa-building" },
          { label: "Éviter les arnaques", href: "/articles/guide-anti-arnaque-serrurerie-2026", desc: "Les bons réflexes", icon: "fa-solid fa-shield-halved" },
        ],
      },
    ],
    feature: { art: "tarif", title: "Prix annoncé d'avance", text: `Pas de mauvaise surprise : le prix exact vous est donné avant l'intervention. Majoration nuit et week-end indiquée.`, cta: { label: "Devis gratuit", href: "/pages/devis" } },
  },
  {
    id: "zones",
    label: "Zones",
    icon: "fa-solid fa-location-dot",
    match: ["intervention"],
    groups: [
      {
        title: "Paris",
        items: [zone("paris-8", "Paris 8e"), zone("paris-15", "Paris 15e"), zone("paris-16", "Paris 16e"), zone("paris-17", "Paris 17e"), zone("paris-20", "Paris 20e"), zone("paris", "Tout Paris")],
      },
      {
        title: "Petite couronne",
        items: [zone("boulogne-billancourt"), zone("montreuil"), zone("saint-denis"), zone("creteil"), zone("nanterre"), zone("levallois-perret")],
      },
      {
        title: "Départements",
        items: [zone("hauts-de-seine-92", "Hauts-de-Seine (92)"), zone("seine-saint-denis-93", "Seine-Saint-Denis (93)"), zone("val-de-marne-94", "Val-de-Marne (94)"), zone("yvelines-78", "Yvelines (78)"), zone("val-d-oise-95", "Val-d'Oise (95)"), zone("seine-et-marne-77", "Seine-et-Marne (77)"), zone("oise-60", "Oise (60)"), { label: "Toutes les zones", href: "/pages/intervention", icon: "fa-solid fa-arrow-right" }],
      },
    ],
    feature: { art: "carte", title: "Près de chez vous", text: "Paris et toute l'Île-de-France. Retrouvez votre ville pour voir les quartiers couverts et les questions locales.", cta: { label: "Voir toutes les zones", href: "/pages/intervention" } },
  },
  {
    id: "pourqui",
    label: "Pour qui ?",
    icon: "fa-solid fa-users",
    match: [],
    groups: [
      {
        title: "Particuliers",
        items: [
          { label: "Porte claquée ou clé perdue", href: "/services/ouverture-porte", icon: "fa-solid fa-door-open" },
          { label: "Sécuriser mon appartement", href: "/services/porte-palliere", desc: "Porte palière, blindage", icon: "fa-solid fa-lock" },
          { label: "Après un cambriolage", href: "/services/apres-effraction", icon: "fa-solid fa-triangle-exclamation" },
        ],
      },
      {
        title: "Professionnels",
        items: [
          { label: "Syndics et copropriétés", href: "/pages/coproprietes", desc: "Plaquette PDF et partenariat", icon: "fa-regular fa-building", badge: "nouveau" },
          { label: "Agences immobilières", href: "/services/agences-immobilieres", desc: "Changements de locataires", icon: "fa-solid fa-home" },
          { label: "Commerces et locaux", href: "/services/rideaux-metalliques", desc: "Rideaux, grilles, accès", icon: "fa-solid fa-store" },
        ],
      },
    ],
    feature: { art: "immeuble", title: "Un interlocuteur unique", text: "Dépannage, clés, badges, travaux : pour votre logement, votre immeuble ou votre local.", cta: { label: "Partenariat syndics", href: "/pages/coproprietes" } },
  },
  {
    id: "ressources",
    label: "Ressources",
    icon: "fa-regular fa-newspaper",
    match: ["blog", "faq", "galerie"],
    groups: [
      {
        title: "Comprendre",
        items: [
          { label: "Blog et conseils", href: "/pages/blog", desc: "Guides et retours d'expérience", icon: "fa-regular fa-newspaper" },
          { label: "Questions fréquentes", href: "/pages/faq", desc: "Réponses rapides", icon: "fa-regular fa-circle-question" },
          { label: "Lexique technique", href: "/pages/lexique", desc: "A2P, cylindre, multipoints…", icon: "fa-solid fa-lightbulb", badge: "nouveau" },
        ],
      },
      {
        title: "Voir et choisir",
        items: [
          { label: "Galerie de réalisations", href: "/pages/galerie", icon: "fa-regular fa-images" },
          { label: "Marques de serrures", href: "/pages/marques", desc: "Vachette, Picard, Fichet, ABUS…", icon: "fa-solid fa-key" },
          { label: "Plan du site", href: "/pages/plan-du-site", icon: "fa-solid fa-arrow-right" },
        ],
      },
    ],
    feature: { art: "livre", title: "Trouvez la réponse", text: "Un doute sur votre serrure, votre assurance ou un terme de devis ? Tout est expliqué simplement.", cta: { label: "Ouvrir la FAQ", href: "/pages/faq" } },
  },
  {
    id: "entreprise",
    label: "L'entreprise",
    icon: "fa-solid fa-certificate",
    match: ["entreprise"],
    groups: [
      {
        title: "Confiance",
        items: [
          { label: "Avis clients", href: "/pages/avis-clients", desc: "Notes Google vérifiables", icon: "fa-solid fa-star" },
          { label: "Certifications et assurances", href: "/pages/certifications-assurances", desc: "RC, décennale, A2P", icon: "fa-solid fa-certificate" },
          { label: "Pourquoi nous choisir", href: "/#why-us", icon: "fa-solid fa-users" },
        ],
      },
      {
        title: "Nous connaître",
        items: [
          { label: "Notre entreprise", href: "/pages/entreprise", desc: "Père et fils, savoir-faire", icon: "fa-regular fa-building" },
          { label: "Nous contacter", href: "/pages/contact", desc: "Téléphone, WhatsApp, formulaire", icon: "fa-regular fa-comment" },
        ],
      },
    ],
    feature: { art: "bouclier", title: "Transparence", text: "Ce que couvre notre assurance, ce que nous ne revendiquons pas : tout est expliqué.", cta: { label: "Nous contacter", href: "/pages/contact" } },
  },
];

export const navCta = { label: company.telephone, href: `tel:${company.telephoneLien}` };
export const navWhatsapp = company.whatsapp;
