/**
 * Génère une page zone complète pour chaque commune/arrondissement de zones-communes.ts
 * qui n'a pas de page rédigée à la main. Seuls des faits vérifiables sont utilisés
 * (nom, département, codes postaux, prestations, délais, tarifs) ; aucun détail local inventé.
 * Les phrases varient d'une page à l'autre pour éviter les textes identiques.
 */
import type { Zone } from "./zones";
import { communes, departements } from "./zones-communes";
import { delais } from "./delais";

const hash = (s: string): number => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const pick = <T,>(arr: T[], seed: number): T => arr[(seed >>> 0) % arr.length];

/** « à Paris 3e », « au Blanc-Mesnil », « aux Lilas ». */
export const prep = (name: string): string =>
  /^Le /.test(name) ? `au ${name.slice(3)}` : /^Les /.test(name) ? `aux ${name.slice(4)}` : `à ${name}`;
/** « de Paris », « du Blanc-Mesnil », « d'Antony ». */
export const de = (name: string): string =>
  /^Le /.test(name) ? `du ${name.slice(3)}` : /^Les /.test(name) ? `des ${name.slice(4)}` : /^[AEIOUYÀÂÉÈÊÎÔÛ]/i.test(name) ? `d'${name}` : `de ${name}`;

const nuit = "Une majoration s'applique la nuit, le week-end et les jours fériés ; elle est annoncée avant le déplacement.";
const delai = `En urgence, le délai d'arrivée est généralement de ${delais.arriveeUrgence} ; il est précisé lors de l'appel selon la localisation, la circulation et le nombre de demandes en cours.`;

function cityZone(code: string, name: string, slug: string, cps: string, siblings: string[]): Zone {
  const d = departements[code];
  const h = hash(slug);
  const codes = cps.split(",");
  const isParis = code === "75";
  const type = isParis ? "arrondissement" : "ville";
  const lieu = prep(name);
  const cp = codes[0];
  const where = isParis ? `dans Paris (${d.nom}), ${name.replace("Paris ", "arrondissement ")}` : `dans ${d.lib} (${code})`;
  const intro = pick(
    [
      `Atelier Bati intervient ${lieu} (${codes.join(", ")}) pour vos urgences de serrurerie et de vitrerie : porte claquée, clé cassée, serrure bloquée, vitre brisée.`,
      `Besoin d'un serrurier ${lieu} ? Atelier Bati se déplace ${lieu} (${codes.join(", ")}) jour et nuit pour ouvrir une porte, changer une serrure ou sécuriser un accès.`,
      `Porte bloquée, clé perdue ou effraction ${lieu} (${codes.join(", ")}) : notre équipe de serruriers-vitriers intervient 24h/24 et 7j/7, avec un prix annoncé avant le début des travaux.`,
      `Serrurerie, vitrerie et métallerie ${lieu} (${codes.join(", ")}) : dépannage d'urgence à toute heure et travaux planifiés sur devis, pour particuliers, commerces et copropriétés.`,
    ],
    h,
  );
  const focus = pick(
    [
      "Porte claquée ou fermée à clé : nous privilégions l'ouverture sans casse quand la serrure le permet, pour que la porte reste utilisable. Si la serrure est endommagée, le remplacement est chiffré avant d'être réalisé.",
      "Clé cassée dans la serrure, cylindre grippé, porte qui ne ferme plus : nous diagnostiquons sur place, réparons quand c'est possible et ne remplaçons la serrure que lorsque c'est nécessaire.",
      "Après une tentative d'effraction, nous sécurisons d'abord l'accès (fermeture provisoire si besoin), puis proposons une remise en état durable et, si vous le souhaitez, un renforcement de la porte.",
      "Pour les copropriétés, syndics et agences, nous intervenons sur les portes d'entrée, les parties communes, les boîtes aux lettres et les serrures de caves, avec facture détaillée pour votre gestionnaire.",
    ],
    h >>> 3,
  );
  const second = pick(
    [
      "Nous intervenons chez les particuliers comme dans les commerces : boutiques, bureaux, garages et locaux professionnels, pour la serrurerie, la vitrerie et les rideaux métalliques.",
      "Particuliers, commerçants, entreprises et syndics : chaque demande reçoit un devis annoncé avant l'intervention, sans frais cachés.",
      "Selon la situation, nous proposons la réparation, le remplacement ou le renforcement : serrure multipoints, cylindre de sécurité, cornières anti-pince, blindage de porte.",
    ],
    h >>> 5,
  );
  const nearby = siblings.filter((s) => s !== slug);
  const start = h % Math.max(nearby.length, 1);
  const near = [...nearby.slice(start), ...nearby.slice(0, start)].slice(0, 5);
  const title = `Serrurier ${name} (${cp}) 24h/24 | Atelier Bati`;
  return {
    slug,
    published: true,
    type,
    name,
    postalCodes: codes,
    seoTitle: title.length <= 62 ? title : `Serrurier ${name} (${cp}) | Atelier Bati`,
    description: `Serrurier et vitrier ${lieu} (${cp}) : ouverture de porte, changement de serrure, vitrerie, dépannage 24h/24 et 7j/7. Devis avant intervention.`,
    h1: `Serrurier ${lieu} : dépannage 24h/24`,
    intro,
    areas: ["Centre-ville", ...codes],
    local: [
      `${name} se situe ${where}. Nous intervenons dans toute la commune${isParis ? "" : " et dans ses quartiers"}, de jour comme de nuit, avec un véhicule équipé pour traiter la plupart des cas en un seul passage.`,
      `${focus} ${second}`,
      `${delai} ${nuit}`,
    ],
    nearby: [d.slug, ...near].slice(0, 6),
  };
}

function departmentZone(code: string, memberNames: string[]): Zone {
  const d = departements[code];
  const isParis = code === "75";
  const intro = isParis
    ? "Atelier Bati intervient dans les 20 arrondissements de Paris, 24h/24 et 7j/7 : ouverture de porte, serrure, vitrerie, blindage, métallerie."
    : `Atelier Bati intervient dans toutes les communes ${isParis ? "" : d.lib.startsWith("l'") ? "de " + d.lib : "de " + d.lib.replace(/^les /, "").replace(/^le /, "").replace(/^la /, "")}${""} (${code}) : serrurerie, vitrerie et métallerie, jour et nuit.`;
  return {
    slug: d.slug,
    published: true,
    type: "departement",
    name: isParis ? "Paris" : d.nom,
    postalCodes: [code],
    seoTitle: isParis ? "Serrurier Paris (75) 24h/24 | Atelier Bati" : `Serrurier ${d.nom} (${code}) 24h/24 | Atelier Bati`,
    description: isParis
      ? "Serrurier et vitrier dans les 20 arrondissements de Paris : ouverture de porte, serrure, vitrerie, dépannage 24h/24 et 7j/7. Prix annoncé avant."
      : `Serrurier et vitrier ${d.lib === d.nom ? "" : "dans " + d.lib} (${code}) : ouverture de porte, serrure, vitrerie, dépannage 24h/24. Retrouvez toutes les communes desservies.`.replace("  ", " "),
    h1: isParis ? "Serrurier à Paris : dépannage 24h/24" : `Serrurier dans ${d.lib} (${code}) : dépannage 24h/24`,
    intro,
    areas: memberNames,
    local: [
      isParis
        ? "Notre équipe se déplace dans tous les arrondissements de Paris, du 1er au 20e, pour les particuliers, les commerces, les syndics et les agences."
        : `Notre équipe se déplace dans toutes les communes ${d.lib.startsWith("l'") ? "de " : "de "}${d.lib.replace(/^(les|le|la) /, "")} listées ci-dessous, pour les particuliers, les commerces, les syndics et les agences.`,
      `${delai} ${nuit}`,
    ],
    nearby: [],
  };
}

export function generatedZones(existing: Zone[]): Zone[] {
  const have = new Set(existing.map((z) => z.slug));
  const byDept = new Map<string, string[]>();
  for (const [code, , slug] of communes) byDept.set(code, [...(byDept.get(code) ?? []), slug]);
  const out: Zone[] = [];
  for (const [code, name, slug, cps] of communes) {
    if (have.has(slug)) continue;
    out.push(cityZone(code, name, slug, cps, byDept.get(code) ?? []));
  }
  for (const code of Object.keys(departements)) {
    const d = departements[code];
    if (have.has(d.slug)) continue;
    const names = communes.filter((c) => c[0] === code).map((c) => c[1]);
    out.push(departmentZone(code, names));
  }
  return out;
}
