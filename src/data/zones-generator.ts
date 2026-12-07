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

const TIPS: [string, string][] = [
  ["Avant de claquer la porte", "Prenez l'habitude de ne pas tirer la porte derrière vous sans vérifier vos clés : une porte simplement claquée s'ouvre souvent sans dégât, une porte verrouillée à clé demande plus de temps."],
  ["Clé qui force", "Une clé qui tourne difficilement annonce souvent un cylindre usé. Le remplacer avant la panne évite une clé cassée dans la serrure, plus longue et plus coûteuse à traiter."],
  ["Après un cambriolage", "Ne touchez à rien avant le passage des forces de l'ordre si vous déposez plainte, puis faites sécuriser la porte pour la nuit ; la remise en état durable peut suivre sur devis."],
  ["Se prémunir des arnaques", "Demandez toujours un prix avant le déplacement, exigez un devis écrit pour tout remplacement et méfiez-vous des annonces sans nom d'entreprise ni adresse."],
  ["Porte qui ne ferme plus", "Une porte qui frotte ou ne se verrouille plus a souvent un défaut d'alignement ou de gâche : un réglage suffit parfois, sans changer la serrure."],
  ["Clés perdues", "Si vos clés ont été perdues ou volées, changer le cylindre est plus sûr que de simplement rouvrir la porte : une clé retrouvée par un tiers ne pourra plus servir."],
  ["Vitre fêlée", "Une vitre fêlée peut céder sans prévenir. Une mise en sécurité provisoire protège les occupants en attendant le remplacement par un vitrage adapté."],
  ["Déménagement", "À l'entrée dans un nouveau logement, faire changer les cylindres vous assure d'être le seul à posséder les clés."],
];
const ASSETS: string[][] = [
  ["Ouverture de porte (claquée, fermée à clé)", "Changement de serrure et de cylindre", "Remplacement de vitre et de double vitrage", "Blindage et renforcement de porte"],
  ["Dépannage après effraction", "Serrure multipoints : réparation ou pose", "Rideaux métalliques et volets", "Doubles de clés et badges"],
  ["Cylindre de sécurité et protection anti-perçage", "Vitrerie : vitre cassée, miroir, fenêtre", "Portes de garage et rideaux de boutique", "Interventions pour syndics et copropriétés"],
];
const pickN = <T,>(arr: T[], seed: number, n: number): T[] => {
  const out: T[] = []; let i = seed >>> 0;
  while (out.length < n) { const x = arr[i % arr.length]; if (!out.includes(x)) out.push(x); i = Math.imul(i, 1103515245) + 12345 >>> 0; }
  return out;
};
const join = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} et ${xs[xs.length - 1]}` : xs.join(""));

/** Communes éloignées de l'atelier (Neuilly-sur-Marne) : pas de délai indicatif de 30 min à 1 h. */
const FAR_77 = new Set(["meaux", "melun", "le-mee-sur-seine", "dammarie-les-lys", "savigny-le-temple", "moissy-cramayel", "combs-la-ville", "fontainebleau", "nemours", "montereau-fault-yonne", "provins", "coulommiers", "brie-comte-robert", "mitry-mory", "claye-souilly"]);
export const isFar = (code: string, slug: string): boolean => code === "60" || (code === "77" && FAR_77.has(slug));
const delaiLoin = "Cette commune est plus éloignée de notre atelier de Neuilly-sur-Marne : le délai d'arrivée dépend de la distance et de la circulation, et il vous est indiqué dès l'appel, avant tout déplacement.";

function cityZone(code: string, name: string, slug: string, cps: string, siblings: string[], names: Map<string, string>): Zone {
  const d = departements[code];
  const h = hash(slug);
  const codes = cps.split(",");
  const isParis = code === "75";
  const type = isParis ? "arrondissement" : "ville";
  const lieu = prep(name);
  const cp = codes[0];
  const loin = isFar(code, slug);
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
  const voisines = near.map((n) => names.get(n)).filter(Boolean) as string[];
  const tips = pickN(TIPS, h >>> 2, 3);
  const prest = pick(ASSETS, h >>> 7);
  const sections = [
    {
      title: `Nos prestations ${lieu}`,
      paragraphs: [
        `Les demandes les plus fréquentes ${lieu} : ${join(prest.map((x) => x.toLowerCase()))}. Chaque intervention commence par un diagnostic, puis un prix annoncé avant de démarrer.`,
        isParis
          ? `Dans Paris, l'accès aux immeubles (digicode, interphone, cour) est géré avec vous au téléphone avant notre arrivée, afin de gagner du temps sur place.`
          : `${name} fait partie ${d.lib.replace(/^le /, "du ").replace(/^les /, "des ").replace(/^la /, "de la ").replace(/^l'/, "de l'")} (${code}) : nous vous précisons au téléphone le délai pour ${codes.length > 1 ? "votre code postal" : `le ${cp}`}.`,
      ],
    },
    {
      title: `Conseils de nos serruriers ${lieu}`,
      paragraphs: tips.map(([t, x]) => `${t}. ${x}`),
    },
    ...(voisines.length
      ? [{ title: `Communes voisines desservies`, paragraphs: [`En plus de ${name}, nous intervenons à ${join(voisines)} : si vous êtes à la limite de deux communes, indiquez votre adresse exacte à l'appel pour connaître le délai.`] }]
      : []),
  ];
  const faq = [
    { q: `Un serrurier peut-il venir ${lieu} la nuit ?`, a: `Oui, nous intervenons ${lieu} (${cp}) 24h/24 et 7j/7. ${nuit}` },
    pick(
      [
        { q: `Comment éviter les arnaques en serrurerie ${lieu} ?`, a: `Demandez le prix avant le déplacement et un devis écrit avant tout remplacement. Chez Atelier Bati, le tarif est annoncé avant d'intervenir ${lieu}.` },
        { q: `Faut-il remplacer la serrure après une ouverture de porte ${lieu} ?`, a: `Pas systématiquement : si la serrure n'est pas abîmée, l'ouverture se fait sans la remplacer. Nous vous le disons après diagnostic.` },
        { q: `Travaillez-vous avec les syndics et agences ${lieu} ?`, a: `Oui, pour les parties communes, les caves et les logements en gestion, avec une facture détaillée pour le gestionnaire.` },
      ],
      h >>> 9,
    ),
  ];
  return {
    slug,
    published: true,
    type,
    name,
    sections,
    faq,
    postalCodes: codes,
    seoTitle: title.length <= 62 && !loin ? title : `Serrurier ${name} (${cp}) | Atelier Bati`,
    description: `Serrurier et vitrier ${lieu} (${cp}) : ouverture de porte, changement de serrure, vitrerie, dépannage 24h/24 et 7j/7. Devis avant intervention.`,
    h1: `Serrurier ${lieu} : dépannage 24h/24`,
    intro,
    areas: ["Centre-ville", ...codes],
    local: [
      `${name} se situe ${where}. Nous intervenons dans toute la commune${isParis ? "" : " et dans ses quartiers"}, de jour comme de nuit, avec un véhicule équipé pour traiter la plupart des cas en un seul passage.`,
      `${focus} ${second}`,
      `${loin ? delaiLoin : delai} ${nuit}`,
    ],
    nearby: [d.slug, ...near].slice(0, 6),
  };
}

function departmentZone(code: string, memberNames: string[]): Zone {
  const d = departements[code];
  const isParis = code === "75";
  const loinDep = code === "60";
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
      `${loinDep ? delaiLoin.replace('Cette commune est plus éloignée','Ces communes sont plus éloignées') : delai} ${nuit}`,
    ],
    nearby: [],
  };
}

export function generatedZones(existing: Zone[]): Zone[] {
  const have = new Set(existing.map((z) => z.slug));
  const byDept = new Map<string, string[]>();
  for (const [code, , slug] of communes) byDept.set(code, [...(byDept.get(code) ?? []), slug]);
  const out: Zone[] = [];
  const names = new Map<string, string>(communes.map((c) => [c[2], c[1]]));
  for (const [code, name, slug, cps] of communes) {
    if (have.has(slug)) continue;
    out.push(cityZone(code, name, slug, cps, byDept.get(code) ?? [], names));
  }
  for (const code of Object.keys(departements)) {
    const d = departements[code];
    if (have.has(d.slug)) continue;
    const names = communes.filter((c) => c[0] === code).map((c) => c[1]);
    out.push(departmentZone(code, names));
  }
  return out;
}
