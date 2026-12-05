/**
 * ASSISTANT DE CHAT (scénarios). Pas d'IA : parcours écrits à l'avance, donc aucune promesse inventée.
 * Les prix et délais viennent de pricing.ts / delais.ts (jamais écrits en dur ici).
 * MODIFIER   : éditer le texte d'un nœud. AJOUTER : créer un nœud et le relier depuis `options`.
 * Un nœud avec `end` termine le parcours et propose : appeler / WhatsApp / être rappelé (ou lien).
 *   urgent: true  → « Appeler » en premier ;  false → « Être rappelé » / devis en premier.
 * `mots` : mots-clés du champ de saisie libre → nœud.
 */
import { delais } from "./delais";
import { company } from "./company";
import { fromTTC, fromPrice, euro, nightSurchargePercent, reproductionPrices } from "./pricing";

export interface ChatOption { label: string; next: string }
export interface ChatNode {
  text: string;
  options?: ChatOption[];
  end?: boolean;
  urgent?: boolean;
  /** Résumé envoyé avec la demande (WhatsApp / rappel) */
  summary?: string;
  /** Lien conseillé (page du site) */
  link?: { label: string; href: string };
  /** Mini-liste prix + image (reproduction de clés) */
  items?: { label: string; price: string; image: string }[];
}

const ap = (id: string): string => fromTTC(id).replace(/^À/, "à");
const night = `Majoration de ${nightSurchargePercent} % la nuit, le week-end et les jours fériés.`;
const annonce = "Le prix exact vous est annoncé avant toute intervention.";

export const chatNodes: Record<string, ChatNode> = {
  start: {
    text: "Bonjour 👋 Je vais vous aider à trouver la bonne solution. Quelle est votre situation ?",
    options: [
      { label: "🚪 Porte claquée / fermée", next: "porte" },
      { label: "🔑 Serrure bloquée / clé cassée", next: "serrure" },
      { label: "🪟 Vitre cassée", next: "vitre" },
      { label: "🔒 Après un cambriolage", next: "effraction" },
      { label: "🗝️ Double de clé, badge, télécommande", next: "cles" },
      { label: "🏢 Copropriété / syndic", next: "syndic" },
      { label: "💶 Devis ou tarifs", next: "tarifs" },
    ],
  },
  porte: {
    text: "Votre porte est-elle seulement claquée (clé non tournée), fermée à clé, ou blindée ?",
    options: [
      { label: "Claquée (clé non tournée)", next: "porte-claquee" },
      { label: "Fermée à clé / clé perdue", next: "porte-cle" },
      { label: "Porte blindée", next: "porte-blindee" },
    ],
  },
  "porte-claquee": {
    text: `Une porte claquée s'ouvre en général sans dommage. Ouverture ${ap("porte-claquee")} en journée. ${night} ${annonce}`,
    end: true, urgent: true, summary: "Porte claquée",
  },
  "porte-cle": {
    text: `Porte fermée à clé : l'ouverture est un peu plus longue, mais reste possible sans casse dans la plupart des cas. ${ap("porte-claquee")}, selon la serrure. ${night} ${annonce}`,
    end: true, urgent: true, summary: "Porte fermée à clé / clé perdue",
  },
  "porte-blindee": {
    text: `Pour une porte blindée, l'intervention demande plus de soin. Serrure bloquée ${ap("serrure-bloquee-blindee")}. ${night} ${annonce}`,
    end: true, urgent: true, summary: "Porte blindée bloquée ou fermée",
  },
  serrure: {
    text: "Que se passe-t-il exactement ?",
    options: [
      { label: "Clé cassée dans la serrure", next: "serrure-cassee" },
      { label: "La clé force / la serrure bloque", next: "serrure-force" },
      { label: "Je veux changer la serrure ou le cylindre", next: "cylindre" },
    ],
  },
  "serrure-cassee": {
    text: `On extrait la clé et on vérifie le cylindre ; le remplacer évite que le problème revienne. Serrure bloquée ${ap("serrure-bloquee")}. ${night} ${annonce}`,
    end: true, urgent: true, summary: "Clé cassée dans la serrure",
  },
  "serrure-force": {
    text: `Ne forcez pas : vous risquez de casser la clé ou le mécanisme. Dépannage ${ap("serrure-bloquee")}. ${night} ${annonce}`,
    end: true, urgent: true, summary: "Serrure qui force ou bloque",
  },
  cylindre: {
    text: `Changement de cylindre standard ${ap("cylindre-standard")}, cylindre haute sécurité A2P ${ap("cylindre-a2p")}. ${annonce}`,
    end: true, urgent: false, summary: "Changement de serrure ou de cylindre",
    link: { label: "Voir le remplacement de cylindre", href: "/services/remplacement-cylindre" },
  },
  vitre: {
    text: "Votre logement ou local est-il resté ouvert à cause de la vitre ?",
    options: [
      { label: "Oui, il faut le sécuriser vite", next: "vitre-urgence" },
      { label: "Non, remplacement à planifier", next: "vitre-plan" },
    ],
  },
  "vitre-urgence": {
    text: `On sécurise d'abord (fermeture provisoire si besoin), puis on remplace le vitrage. Fermeture provisoire ${ap("fermeture-provisoire")} ; simple vitrage ${ap("simple-vitrage")}. ${night} ${annonce}`,
    end: true, urgent: true, summary: "Vitre cassée, à sécuriser en urgence",
  },
  "vitre-plan": {
    text: `Simple vitrage ${ap("simple-vitrage")}, double vitrage ${ap("double-vitrage")}. Un devis précis dépend des dimensions. ${annonce}`,
    end: true, urgent: false, summary: "Remplacement de vitrage (non urgent)",
    link: { label: "Demander un devis", href: "/pages/devis" },
  },
  effraction: {
    text: `Après un cambriolage, on met la porte ou la fenêtre en sécurité tout de suite. Fermeture provisoire ${ap("fermeture-provisoire")}. Gardez la facture pour votre assurance, et ne touchez pas aux traces avant le dépôt de plainte. ${night} ${annonce}`,
    end: true, urgent: true, summary: "Après effraction",
    link: { label: "Intervention après effraction", href: "/services/apres-effraction" },
  },
  cles: {
    text: "Reproduction en atelier, tarifs à partir de :",
    items: reproductionPrices.map((p) => ({ label: p.label, price: `dès ${euro(p.from)}`, image: p.image })),
    options: [{ label: "Demander une reproduction", next: "cles-end" }],
  },
  "cles-end": {
    text: "Apportez votre clé ou votre badge à l'atelier, ou envoyez-nous une photo par WhatsApp : nous vous disons si la copie est possible. Une clé brevetée demande la carte propriétaire.",
    end: true, urgent: false, summary: "Reproduction de clé, badge ou télécommande",
    link: { label: "Détails et tarifs", href: "/services/reproduction-cles" },
  },
  syndic: {
    text: "Nous travaillons avec des syndics, gestionnaires et conseils syndicaux : dépannage 24h/24, cylindres, badges, vitrerie. Vous pouvez télécharger notre plaquette et demander un partenariat.",
    end: true, urgent: false, summary: "Syndic / copropriété",
    link: { label: "Plaquette et partenariat", href: "/pages/coproprietes" },
  },
  tarifs: {
    text: "Sur quel sujet voulez-vous un prix ?",
    options: [
      { label: "Ouverture de porte", next: "porte-claquee" },
      { label: "Changement de serrure / cylindre", next: "cylindre" },
      { label: "Vitrage", next: "vitre-plan" },
      { label: "Clés et badges", next: "cles" },
      { label: "Voir tous les tarifs", next: "tarifs-tous" },
    ],
  },
  "tarifs-tous": {
    text: `Tous nos prix « à partir de » sont sur la page Tarifs. À titre d'exemple, une ouverture de porte démarre à ${euro(fromPrice("porte-claquee"))} TTC en journée. Pour un devis écrit, réponse sous ${delais.reponseDevis}.`,
    end: true, urgent: false, summary: "Demande de devis / tarifs",
    link: { label: "Voir les tarifs", href: "/pages/tarifs" },
  },
  inconnu: {
    text: "Je n'ai pas bien compris. Choisissez une situation ci-dessous, ou décrivez-la-nous directement : un humain vous répond.",
    options: [
      { label: "🚪 Porte claquée / fermée", next: "porte" },
      { label: "🔑 Serrure bloquée / clé cassée", next: "serrure" },
      { label: "🪟 Vitre cassée", next: "vitre" },
      { label: "Parler à quelqu'un", next: "humain" },
    ],
  },
  humain: {
    text: "Pas de problème : un humain vous répond.",
    end: true, urgent: true, summary: "Demande de contact",
  },
};

/** Mots-clés du champ libre (sans accents, minuscules) → nœud. */
export const chatKeywords: { mots: string[]; next: string }[] = [
  { mots: ["claque", "claquee", "enferme", "dehors", "porte fermee", "ouvrir"], next: "porte" },
  { mots: ["cle cassee", "casse dans", "bloque", "bloquee", "serrure", "force"], next: "serrure" },
  { mots: ["cylindre", "changer la serrure", "changement"], next: "cylindre" },
  { mots: ["vitre", "vitrage", "fenetre", "verre"], next: "vitre" },
  { mots: ["cambriol", "effraction", "vol "], next: "effraction" },
  { mots: ["double", "copie", "badge", "telecommande", "reproduction"], next: "cles" },
  { mots: ["syndic", "copropriete", "immeuble", "gestionnaire"], next: "syndic" },
  { mots: ["prix", "tarif", "combien", "devis", "cout"], next: "tarifs" },
  { mots: ["urgence", "urgent", "humain", "appeler", "rappel"], next: "humain" },
];

export const chatConfig = {
  nom: company.nom,
  tel: company.telephone,
  telLien: company.telephoneLien,
  whatsapp: company.whatsapp,
  rappelInfo: `Nous vous rappelons dès que possible. En urgence, l'appel reste le plus rapide.`,
};
