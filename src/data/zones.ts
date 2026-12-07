/**
 * PAGES ZONE (une page par zone d'intervention : /zones/<slug>).
 * AJOUTER : copier un bloc, `slug` unique.
 * RÈGLE QUALITÉ : une zone n'est publiée que si `intro` ET `local` sont renseignés avec du contenu
 * réellement propre à la zone (quartiers, accès, interventions réalisées…). Sinon `published: false`.
 * Les avis affichés sur la page sont ceux de reviews.ts portant le même `zone`.
 */
import { extraZones } from "./zones-extra";
import { premiumZones as premiumBase } from "./zones-premium";
import { premiumZones7760 } from "./zones-premium-77-60";
const premiumZones = [...premiumBase, ...premiumZones7760];
import { generatedZones } from "./zones-generator";

export type ZoneType = "arrondissement" | "ville" | "departement";

export interface Zone {
  slug: string;
  published: boolean;
  type: ZoneType;
  name: string;
  /** Codes postaux couverts */
  postalCodes: string[];
  seoTitle: string;
  description: string;
  h1: string;
  intro: string;
  /** Quartiers / communes citées sur la page */
  areas: string[];
  /** Paragraphes propres à la zone (texte brut) */
  local: string[];
  /** slugs de zones voisines */
  nearby: string[];
  /** Pages « villes à fort potentiel » : sections rédigées (titre H2 + paragraphes) */
  sections?: { title: string; paragraphs: string[] }[];
  /** Questions spécifiques à la ville (s'ajoutent à la FAQ standard et au JSON-LD) */
  faq?: { q: string; a: string }[];
}

const delai =
  "En urgence, le délai d'arrivée est généralement de 30 minutes à 1 heure ; il est précisé lors de l'appel selon la localisation, la circulation et le nombre de demandes en cours.";

const baseZones: Zone[] = [
  {
    slug: "paris-15",
    published: true,
    type: "arrondissement",
    name: "Paris 15e",
    postalCodes: ["75015"],
    seoTitle: "Serrurier Paris 15e (75015) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Paris 15e : ouverture de porte, changement de serrure, blindage, dépannage 24h/24 et 7j/7 à Grenelle, Javel, Necker et Saint-Lambert.",
    h1: "Serrurier à Paris 15e : dépannage 24h/24",
    intro:
      "Atelier Bati intervient dans tout le 15e arrondissement pour vos urgences de serrurerie et de vitrerie : porte claquée, clé cassée, serrure bloquée, après effraction.",
    areas: ["Grenelle", "Javel", "Necker", "Saint-Lambert"],
    local: [
      `Nous intervenons dans les quatre quartiers du 15e arrondissement : Grenelle, Javel, Necker et Saint-Lambert. Le 15e est un arrondissement très résidentiel, avec de nombreux immeubles en copropriété : nous accompagnons aussi les syndics et agences pour les accès aux parties communes, les badges et les portes d'immeuble. ${delai}`,
      "Un dimanche, une porte claquée ou une clé égarée n'attendent pas : le service d'urgence fonctionne 24h/24 et 7j/7, jours fériés compris, avec une majoration pour la nuit, le week-end et les jours fériés annoncée avant le déplacement.",
    ],
    nearby: ["paris-17", "paris-16", "paris-8"],
  },
  {
    slug: "paris-17",
    published: true,
    type: "arrondissement",
    name: "Paris 17e",
    postalCodes: ["75017"],
    seoTitle: "Serrurier Paris 17e (75017) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Paris 17e : ouverture de porte, changement de serrure, porte blindée, dépannage 24h/24 aux Ternes, Batignolles, Épinettes et Monceau.",
    h1: "Serrurier à Paris 17e : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne les habitants et les professionnels du 17e arrondissement, de jour comme de nuit : ouverture de porte, serrure bloquée, changement de cylindre, sécurisation après effraction.",
    areas: ["Ternes", "Plaine de Monceau", "Batignolles", "Épinettes"],
    local: [
      `Le 17e arrondissement compte quatre quartiers : Ternes, Plaine de Monceau, Batignolles et Épinettes. Nous intervenons dans chacun d'eux, y compris tard le soir. ${delai}`,
      "Dans les immeubles anciens comme dans les résidences plus récentes, nous privilégions la réparation lorsque c'est techniquement pertinent, et le remplacement du cylindre ou de la serrure lorsque le matériel est trop usé ou ne garantit plus la sécurité.",
    ],
    nearby: ["paris-8", "paris-15", "paris-16", "seine-saint-denis-93"],
  },
  {
    slug: "neuilly-sur-marne",
    published: true,
    type: "ville",
    name: "Neuilly-sur-Marne",
    postalCodes: ["93330"],
    seoTitle: "Serrurier Neuilly-sur-Marne (93330) | Atelier Bati",
    description:
      "Serrurier et vitrier à Neuilly-sur-Marne, où se trouve notre local : ouverture de porte, changement de serrure, vitrerie, dépannage 24h/24 et 7j/7.",
    h1: "Serrurier à Neuilly-sur-Marne (93330)",
    intro:
      "Notre local commercial et bureau est au 20 rue Gambetta à Neuilly-sur-Marne. Cette proximité nous sert de point d'ancrage pour intervenir rapidement dans l'Est francilien, tout en gardant la capacité de nous déplacer dans toute l'Île-de-France.",
    areas: ["Neuilly-sur-Marne", "Neuilly-Plaisance", "Noisy-le-Grand", "Gournay-sur-Marne", "Villemomble"],
    local: [
      `Notre local est à Neuilly-sur-Marne : nous connaissons bien les communes voisines de l'Est parisien. ${delai}`,
      "Nous intervenons pour les particuliers, les copropriétés et les commerces : serrures, cylindres, vitrerie, volets roulants et sécurisation après effraction.",
    ],
    nearby: ["noisy-le-grand", "rosny-sous-bois", "seine-saint-denis-93"],
  },
  {
    slug: "seine-saint-denis-93",
    published: true,
    type: "departement",
    name: "Seine-Saint-Denis (93)",
    postalCodes: ["93"],
    seoTitle: "Serrurier Seine-Saint-Denis (93) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier en Seine-Saint-Denis (93) : Saint-Denis, Montreuil, Bobigny, Noisy-le-Grand… dépannage 24h/24 et 7j/7, devis avant intervention.",
    h1: "Serrurier en Seine-Saint-Denis (93) : dépannage 24h/24",
    intro:
      "Depuis son local de Neuilly-sur-Marne, Atelier Bati dépanne dans toute la Seine-Saint-Denis : ouverture de porte, changement de serrure, vitrerie et sécurisation après effraction.",
    areas: ["Saint-Denis", "Montreuil", "Bobigny", "Pantin", "Aubervilliers", "Bondy", "Drancy", "Noisy-le-Grand", "Neuilly-sur-Marne", "Livry-Gargan", "Rosny-sous-Bois"],
    local: [
      `La Seine-Saint-Denis est le département de notre local de Neuilly-sur-Marne et de notre siège social de Montreuil. ${delai}`,
      "Pour les syndics et agences immobilières, nous proposons un interlocuteur technique unique, des interventions d'urgence et des interventions programmées sur rendez-vous.",
    ],
    nearby: ["neuilly-sur-marne", "montreuil", "bobigny", "saint-denis", "val-de-marne-94"],
  },
];

const base: Zone[] = [...baseZones, ...extraZones];
// Villes à fort potentiel : version approfondie (zones-premium.ts). Même slug = remplace la fiche existante ;
// pour une fiche existante, seuls les champs fournis écrasent les anciens.
const premiumBySlug = new Map(premiumZones.map((z) => [z.slug, z]));
const written: Zone[] = [
  ...base.map((z) => (premiumBySlug.has(z.slug) ? { ...z, ...premiumBySlug.get(z.slug)! } : z)),
  ...(premiumZones.filter((z) => !base.some((b) => b.slug === z.slug)) as Zone[]),
];
/** Pages rédigées à la main + pages générées pour toutes les autres communes (zones-communes.ts). */
export const zones: Zone[] = [...written, ...generatedZones(written)];
