/**
 * SIMULATEUR DE PRIX (/pages/simulateur).
 * Les montants viennent EXCLUSIVEMENT de pricing.ts (aucun prix écrit ici).
 * Ajouter une situation = ajouter un bloc dans `situations` avec un `price` (id de priceGrid) ou des `options`.
 */
import { priceGrid, nightRange, reproductionPrices, nightSurchargePercent, dayHours } from "./pricing";

export interface SimOption { label: string; price?: string; fixedFrom?: number }
export interface SimSituation {
  id: string;
  icon: string;
  label: string;
  hint: string;
  price?: string;
  question?: string;
  options?: SimOption[];
  /** pas de choix jour / nuit (reproduction en atelier) */
  noTime?: boolean;
}

export const situations: SimSituation[] = [
  { id: "porte-claquee", icon: "🚪", label: "Porte claquée", hint: "La porte s'est refermée, je suis dehors", price: "porte-claquee" },
  { id: "serrure-bloquee", icon: "🔑", label: "Serrure bloquée ou clé cassée", hint: "La clé ne tourne plus ou est cassée dans la serrure", question: "Quel type de porte ?",
    options: [{ label: "Porte standard", price: "serrure-bloquee" }, { label: "Porte blindée", price: "serrure-bloquee-blindee" }] },
  { id: "cles-perdues", icon: "🧩", label: "Clés perdues ou volées", hint: "Je veux changer le cylindre", question: "Quel niveau de sécurité ?",
    options: [{ label: "Cylindre standard", price: "cylindre-standard" }, { label: "Cylindre haute sécurité A2P", price: "cylindre-a2p" }] },
  { id: "effraction", icon: "🛡️", label: "Après un cambriolage", hint: "Sécuriser la porte tout de suite", price: "fermeture-provisoire" },
  { id: "serrure-neuve", icon: "🔒", label: "Nouvelle serrure multipoints", hint: "Fournie et posée", question: "Combien de points de fermeture ?",
    options: [{ label: "3 points", price: "multipoints-3" }, { label: "5 points", price: "multipoints-5" }] },
  { id: "vitrage", icon: "🪟", label: "Vitre cassée", hint: "Remplacement du vitrage", question: "Quel vitrage ?",
    options: [{ label: "Simple vitrage", price: "simple-vitrage" }, { label: "Double vitrage", price: "double-vitrage" }, { label: "Vitrage de sécurité / feuilleté", price: "vitrage-securite" }] },
  { id: "renfort", icon: "💪", label: "Renforcer ma porte", hint: "Anti-effraction", question: "Quelle solution ?",
    options: [{ label: "Cornières anti-pince", price: "cornieres" }, { label: "Pack sécurité complet", price: "pack-securite" }] },
  { id: "reparation", icon: "🔧", label: "Serrure qui force", hint: "À réparer avant la panne", price: "reparation-serrure" },
  { id: "double-cle", icon: "🗝️", label: "Double de clé ou de badge", hint: "Reproduction en atelier", noTime: true, question: "Que faut-il reproduire ?",
    options: reproductionPrices.map((r) => ({ label: r.label, fixedFrom: r.from })) },
];

/** Données envoyées au navigateur : prix jour et nuit déjà calculés. */
export function simulatorData() {
  const prices: Record<string, { label: string; day: [number, number]; night: [number, number] }> = {};
  for (const r of priceGrid) prices[r.id] = { label: r.label, day: r.day, night: nightRange(r) };
  return { situations, prices, surcharge: nightSurchargePercent, dayHours };
}
