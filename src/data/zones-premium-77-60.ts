/**
 * VILLES APPROFONDIES de Seine-et-Marne (77) et de l'Oise (60).
 * Même règle que zones-premium.ts : uniquement des repères vérifiables (monuments, gares, cours d'eau, quartiers),
 * jamais d'intervention « réalisée » inventée ni de délai ferme. Ces communes sont plus éloignées de l'atelier
 * de Neuilly-sur-Marne que la petite couronne : le délai est donné à l'appel.
 */
import type { Zone } from "./zones";

const delaiProche =
  "En urgence, le délai d'arrivée est généralement de 30 minutes à 1 heure ; il est précisé lors de l'appel selon la localisation, la circulation et le nombre de demandes en cours.";
const delaiLoin =
  "Cette commune est plus éloignée de notre atelier de Neuilly-sur-Marne : le délai d'arrivée dépend de la distance et de la circulation, et il vous est indiqué dès l'appel, avant tout déplacement.";
const devis = "Le prix est annoncé avant chaque intervention, et une facture détaillée est remise sur place.";

interface V {
  slug: string;
  name: string;
  cp: string;
  dep: "77" | "60";
  loin?: boolean;
  intro: string;
  areas: string[];
  contexte: string;
  usages: string;
  section: { title: string; paragraphs: string[] };
  faq: { q: string; a: string }[];
  nearby: string[];
}

const lieu = (n: string) => `à ${n}`;
const depSlug = { "77": "seine-et-marne-77", "60": "oise-60" } as const;
const depNom = { "77": "Seine-et-Marne", "60": "Oise" } as const;

const ville = (v: V): Partial<Zone> & { slug: string } => ({
  slug: v.slug,
  published: true,
  type: "ville",
  name: v.name,
  postalCodes: [v.cp],
  seoTitle: `Serrurier ${v.name} (${v.cp}) | Atelier Bati`,
  description: `Serrurier et vitrier ${lieu(v.name)} (${v.cp}) : ouverture de porte, serrure, vitrerie, dépannage en ${depNom[v.dep]}. Prix annoncé avant.`,
  h1: `Serrurier ${lieu(v.name)} (${v.cp}) : dépannage et travaux`,
  intro: v.intro,
  areas: v.areas,
  local: [v.contexte, v.usages, `Syndics, bailleurs, agences et commerçants disposent d'un interlocuteur unique pour les urgences comme pour les travaux programmés. ${v.loin ? delaiLoin : delaiProche} ${devis}`],
  sections: [v.section],
  faq: v.faq,
  nearby: [...v.nearby, depSlug[v.dep]].slice(0, 6),
});

export const premiumZones7760: (Partial<Zone> & { slug: string })[] = [
  ville({
    slug: "chelles", name: "Chelles", cp: "77500", dep: "77",
    intro: "Atelier Bati intervient à Chelles, sur les bords de la Marne : porte claquée, clé cassée, serrure bloquée, vitre brisée, sécurisation après effraction.",
    areas: ["Centre-ville", "Quartier de la gare (Chelles-Gournay)", "Les Coudreaux", "Canal de Chelles", "Bords de Marne"],
    contexte: "Chelles est l'une des plus grandes communes de Seine-et-Marne, voisine de Gournay-sur-Marne, Vaires-sur-Marne et Brou-sur-Chantereine. La gare de Chelles-Gournay (RER E, Transilien P) la place à quelques minutes de Paris-Est : beaucoup d'habitants prennent le train tôt le matin, ce qui rend les portes claquées et les clés oubliées fréquentes.",
    usages: "On y trouve des immeubles collectifs près du centre, de nombreux pavillons et des petits commerces. Nous traitons les portes palières, les portes de pavillon, les portails, les caves et les boîtes aux lettres, avec ouverture sans casse chaque fois que la serrure le permet.",
    section: { title: "Entre Marne et canal : sécuriser un pavillon", paragraphs: ["Dans les quartiers pavillonnaires, les points faibles sont souvent la porte d'entrée, la porte-fenêtre arrière et le garage. Nous proposons cylindre de sécurité, cornières anti-pince ou serrure multipoints, avec un devis remis avant les travaux."] },
    faq: [{ q: "Intervenez-vous près de la gare de Chelles-Gournay ?", a: "Oui, dans toute la commune (77500). Indiquez votre adresse exacte lors de l'appel pour obtenir un délai indicatif." }],
    nearby: ["vaires-sur-marne", "pontault-combault", "lagny-sur-marne", "champs-sur-marne"],
  }),
  ville({
    slug: "meaux", name: "Meaux", cp: "77100", dep: "77", loin: true,
    intro: "Atelier Bati se déplace à Meaux, sous-préfecture de Seine-et-Marne : ouverture de porte, serrure, vitrerie et sécurisation, pour particuliers, commerces et copropriétés.",
    areas: ["Centre historique", "Quartier de la cathédrale", "Beauval", "Pierre-Collinet", "Saint-Faron", "Bords de Marne"],
    contexte: "Meaux s'étend de part et d'autre de la Marne autour de la cathédrale Saint-Étienne. La ville est desservie par la gare de Meaux (Transilien P) et connue pour le Brie de Meaux. Le centre ancien aligne des immeubles de caractère aux portes parfois anciennes, tandis que Beauval et Pierre-Collinet comptent davantage d'habitat collectif.",
    usages: "Nos interventions vont de l'ouverture d'une porte ancienne sans abîmer la menuiserie au remplacement d'un cylindre dans une résidence, en passant par les rideaux métalliques des commerces du centre et les portails de pavillons.",
    section: { title: "Portes anciennes du centre historique", paragraphs: ["Dans les bâtiments anciens, nous privilégions la réparation et l'ouverture fine pour préserver les portes d'origine. Si un renforcement est utile (cornières, serrure encastrée, cylindre de sécurité), il est chiffré avant d'être posé."] },
    faq: [{ q: "Combien de temps pour venir à Meaux ?", a: "Meaux est plus éloignée de notre atelier de Neuilly-sur-Marne que les communes de petite couronne : le délai dépend de la distance et de la circulation, et il vous est précisé lors de l'appel." }],
    nearby: ["claye-souilly", "mitry-mory", "chelles", "lagny-sur-marne"],
  }),
  ville({
    slug: "melun", name: "Melun", cp: "77000", dep: "77", loin: true,
    intro: "Atelier Bati intervient à Melun, préfecture de Seine-et-Marne : serrurerie d'urgence, vitrerie, blindage et travaux planifiés sur devis.",
    areas: ["Centre-ville", "Île Saint-Étienne", "Almont", "Les Mézereaux", "Quartier de la gare", "Bords de Seine"],
    contexte: "Melun est la préfecture du département et s'étire sur les deux rives de la Seine, avec l'Île Saint-Étienne au cœur du centre ancien. La gare de Melun (RER D, Transilien R) dessert la ville ; des administrations, des commerces et des quartiers d'habitation comme Almont ou les Mézereaux coexistent à proximité.",
    usages: "Nous intervenons pour les particuliers (portes palières, pavillons), les professionnels du centre (vitrines, rideaux métalliques, portes de bureaux) et les syndics (halls, caves, boîtes aux lettres).",
    section: { title: "Administrations, commerces et copropriétés", paragraphs: ["Pour les locaux professionnels, nous proposons serrures de sécurité, rideaux métalliques et vitrerie ; pour les copropriétés, des interventions avec facture détaillée pour le syndic. Les travaux planifiés sont réalisés sur devis."] },
    faq: [{ q: "Intervenez-vous à Melun la nuit et le week-end ?", a: "Oui, sur appel. Une majoration s'applique la nuit, le week-end et les jours fériés ; elle est annoncée avant le déplacement, avec le délai d'arrivée." }],
    nearby: ["le-mee-sur-seine", "dammarie-les-lys", "savigny-le-temple", "combs-la-ville"],
  }),
  ville({
    slug: "pontault-combault", name: "Pontault-Combault", cp: "77340", dep: "77",
    intro: "Atelier Bati intervient à Pontault-Combault : dépannage de serrure, ouverture de porte, vitrerie et remplacement de cylindre pour logements et commerces.",
    areas: ["Pontault", "Combault", "Centre-ville", "Zones d'activité", "Abords de la forêt"],
    contexte: "Pontault-Combault est née de la réunion de deux communes. Elle est desservie par la gare de Pontault-Combault (RER E) et voisine de Roissy-en-Brie, Émerainville et Ozoir-la-Ferrière. Le tissu urbain mêle lotissements pavillonnaires, résidences collectives et zones d'activité.",
    usages: "Les demandes viennent surtout de portes de pavillons, de portails et de garages, ainsi que de commerces et d'entrepôts des zones d'activité (rideaux métalliques, portes de service, serrures de sécurité).",
    section: { title: "Lotissements, garages et zones d'activité", paragraphs: ["Pour les pavillons, nous traitons porte d'entrée, porte de garage et portail. Pour les entreprises, nous sécurisons les accès (serrures, rideaux métalliques, vitrerie) avec un devis écrit préalable."] },
    faq: [{ q: "Dépannez-vous les garages et portails à Pontault-Combault ?", a: "Oui : serrure de garage, rideau métallique, portail et portillon. Précisez le modèle et l'adresse lors de l'appel." }],
    nearby: ["roissy-en-brie", "emerainville", "ozoir-la-ferriere", "chelles", "torcy"],
  }),
  ville({
    slug: "lagny-sur-marne", name: "Lagny-sur-Marne", cp: "77400", dep: "77",
    intro: "Atelier Bati intervient à Lagny-sur-Marne : ouverture de porte, serrures, vitrerie et sécurisation pour particuliers, commerçants et copropriétés.",
    areas: ["Centre historique", "Quartier de la gare (Lagny–Thorigny)", "Bords de Marne", "Abbaye"],
    contexte: "Lagny-sur-Marne est une ville ancienne bâtie sur la Marne, avec son centre historique et l'ancienne abbaye. La gare de Lagny–Thorigny (Transilien P) la relie à Paris-Est, et la ville est proche de Marne-la-Vallée et du Val d'Europe.",
    usages: "Dans le centre, les portes anciennes et les commerces de rue demandent des ouvertures soigneuses et des vitrines bien protégées ; dans les quartiers plus récents, nous intervenons sur les serrures multipoints et les portes palières.",
    section: { title: "Commerces de centre-ville et vitrines", paragraphs: ["Les commerçants du centre font appel à nous pour les serrures de boutique, les rideaux métalliques et le remplacement de vitrines après une casse. La mise en sécurité provisoire est possible le jour même, le remplacement est chiffré avant d'être posé."] },
    faq: [{ q: "Remplacez-vous une vitrine cassée à Lagny-sur-Marne ?", a: "Oui : mise en sécurité immédiate, puis remplacement du vitrage sur devis. Précisez les dimensions approximatives lors de l'appel." }],
    nearby: ["chelles", "torcy", "bussy-saint-georges", "claye-souilly"],
  }),
  ville({
    slug: "champs-sur-marne", name: "Champs-sur-Marne", cp: "77420", dep: "77",
    intro: "Atelier Bati intervient à Champs-sur-Marne : serrurerie d'urgence, vitrerie et sécurisation de logements, résidences étudiantes et locaux professionnels.",
    areas: ["Centre-ville", "Bois de Grâce", "Cité Descartes", "Quartier du RER Noisy–Champs", "Parc du château"],
    contexte: "Champs-sur-Marne est connue pour son château et pour la Cité Descartes, pôle d'enseignement et de recherche de Marne-la-Vallée (Université Gustave-Eiffel). La gare de Noisy–Champs (RER A) en fait un carrefour de déplacements ; la commune est voisine de Noisy-le-Grand, Torcy et Noisiel.",
    usages: "Entre logements étudiants, immeubles collectifs et pavillons, les demandes sont variées : clés perdues, portes claquées, remplacement de cylindre en début de bail, sécurisation de bureaux et de laboratoires.",
    section: { title: "Logements étudiants et résidences", paragraphs: ["Pour les résidents et les gestionnaires, nous proposons des ouvertures de porte de jour comme de nuit, avec contrôle d'identité avant l'ouverture, et le remplacement du cylindre quand les clés ont été perdues."] },
    faq: [{ q: "Faut-il justifier de son identité pour une ouverture à Champs-sur-Marne ?", a: "Oui : par sécurité, une pièce d'identité et un justificatif de domicile peuvent vous être demandés avant l'ouverture." }],
    nearby: ["noisiel", "lognes", "torcy", "noisy-le-grand", "emerainville"],
  }),
  ville({
    slug: "beauvais", name: "Beauvais", cp: "60000", dep: "60", loin: true,
    intro: "Atelier Bati intervient à Beauvais, préfecture de l'Oise : serrurerie d'urgence, vitrerie, blindage et travaux planifiés sur devis.",
    areas: ["Centre-ville", "Quartier de la cathédrale", "Saint-Jean", "Argentine", "Notre-Dame-du-Thil", "Saint-Lucien", "Voisinlieu"],
    contexte: "Beauvais est la préfecture de l'Oise. Sa cathédrale Saint-Pierre domine un centre reconstruit après 1940, entouré de quartiers d'habitat collectif (Argentine, Saint-Jean) et de secteurs pavillonnaires. L'aéroport de Paris-Beauvais et la gare de Beauvais complètent le tableau.",
    usages: "Les demandes portent sur les portes d'appartement, les pavillons, les commerces du centre et les locaux d'activité : ouverture de porte, remplacement de cylindre, blindage, rideaux métalliques et vitrerie.",
    section: { title: "Une ville éloignée de l'atelier : comment ça se passe", paragraphs: ["Beauvais est à distance de notre atelier de Neuilly-sur-Marne. Nous vous indiquons le délai dès l'appel et le prix avant tout déplacement, pour que vous puissiez décider en connaissance de cause. Les travaux programmés (blindage, vitrage) sont planifiés sur devis."] },
    faq: [{ q: "Pouvez-vous venir à Beauvais en urgence ?", a: "Oui, sur appel. Le délai dépend de la distance et de la circulation et vous est annoncé avant le déplacement, avec le prix." }],
    nearby: ["clermont-oise", "mouy", "creil", "chambly"],
  }),
  ville({
    slug: "compiegne", name: "Compiègne", cp: "60200", dep: "60", loin: true,
    intro: "Atelier Bati intervient à Compiègne : ouverture de porte, serrurerie, vitrerie et sécurisation pour particuliers, commerçants et copropriétés.",
    areas: ["Centre historique", "Royallieu", "Clos des Roses", "Bords de l'Oise", "Quartier de la gare"],
    contexte: "Compiègne se situe au bord de l'Oise, près de sa forêt et de son château. La ville accueille l'Université de technologie de Compiègne, ce qui génère une forte demande de logements étudiants, et la gare de Compiègne la relie à Paris-Nord.",
    usages: "Nous traitons les portes anciennes du centre sans les abîmer, les serrures de logements étudiants et de résidences, les portes de commerces et les pavillons des quartiers périphériques.",
    section: { title: "Étudiants, centre ancien et pavillons", paragraphs: ["Pour les logements étudiants, nous intervenons sur les clés perdues et les portes claquées, avec vérification d'identité. Pour les immeubles anciens, nous privilégions l'ouverture fine pour préserver les huisseries."] },
    faq: [{ q: "Intervenez-vous à Margny-lès-Compiègne et Venette ?", a: "Nous desservons Compiègne et ses environs immédiats ; précisez l'adresse exacte lors de l'appel pour obtenir un délai indicatif." }],
    nearby: ["margny-les-compiegne", "pont-sainte-maxence", "noyon", "crepy-en-valois"],
  }),
  ville({
    slug: "creil", name: "Creil", cp: "60100", dep: "60", loin: true,
    intro: "Atelier Bati intervient à Creil : serrurerie d'urgence, vitrerie, remplacement de cylindre et sécurisation de logements et de locaux professionnels.",
    areas: ["Centre-ville", "Plateau Rouher", "Quartier de la gare", "Bords de l'Oise"],
    contexte: "Creil se trouve sur l'Oise, au cœur de l'agglomération creilloise avec Nogent-sur-Oise, Montataire et Villers-Saint-Paul. Sa gare, importante nœud ferroviaire, dessert Paris-Nord et la Picardie.",
    usages: "L'habitat collectif, les pavillons et les commerces de proximité se côtoient. Nous intervenons sur les portes d'appartement, les halls, les caves et les locaux professionnels.",
    section: { title: "Agglomération creilloise : un seul interlocuteur", paragraphs: ["Pour les syndics, bailleurs et agences, nous centralisons les demandes de plusieurs communes voisines avec une facture détaillée par intervention."] },
    faq: [{ q: "Desservez-vous Nogent-sur-Oise et Montataire depuis Creil ?", a: "Oui : ces communes ont leur propre page. Le délai est précisé à l'appel selon l'adresse." }],
    nearby: ["nogent-sur-oise", "montataire", "villers-saint-paul", "verneuil-en-halatte", "senlis"],
  }),
  ville({
    slug: "senlis", name: "Senlis", cp: "60300", dep: "60", loin: true,
    intro: "Atelier Bati intervient à Senlis : ouverture de porte ancienne, serrures de sécurité, vitrerie et sécurisation de maisons de caractère.",
    areas: ["Vieille ville", "Quartier de la cathédrale", "Faubourgs", "Abords de la forêt d'Halatte"],
    contexte: "Senlis est une ville historique de l'Oise, connue pour sa cathédrale Notre-Dame, son centre médiéval et la forêt d'Halatte voisine. Les maisons anciennes aux portes massives y côtoient des pavillons et de petites résidences.",
    usages: "Les portes anciennes demandent une ouverture soigneuse et des serrures adaptées à la menuiserie d'origine ; nous proposons aussi des renforts discrets (cylindre de sécurité, cornières) pour sécuriser sans dénaturer.",
    section: { title: "Sécuriser sans dénaturer une porte ancienne", paragraphs: ["Pour les maisons de caractère, nous choisissons des solutions compatibles avec la porte existante : serrure encastrée, cylindre protégé, protections discrètes. Le devis détaille chaque option."] },
    faq: [{ q: "Pouvez-vous ouvrir une vieille porte sans la casser à Senlis ?", a: "Dans la plupart des cas, oui : nous privilégions l'ouverture fine. Si la serrure doit être remplacée, le devis est remis avant." }],
    nearby: ["chantilly", "creil", "gouvieux", "lamorlaye", "crepy-en-valois"],
  }),
  ville({
    slug: "chantilly", name: "Chantilly", cp: "60500", dep: "60", loin: true,
    intro: "Atelier Bati intervient à Chantilly : serrurerie, vitrerie et sécurisation de maisons, résidences et locaux professionnels.",
    areas: ["Centre-ville", "Quartier du château", "Hippodrome", "Quartier de la gare (Chantilly-Gouvieux)"],
    contexte: "Chantilly est connue pour son château, ses écuries et son hippodrome. La gare de Chantilly-Gouvieux (RER D) la relie à Paris-Nord. La commune jouxte Gouvieux et Lamorlaye, et la forêt de Chantilly entoure l'ensemble.",
    usages: "On y rencontre de grandes maisons, des résidences et des commerces touristiques. Nos interventions : ouverture de porte, cylindre de sécurité, serrure multipoints, portails et vitrerie.",
    section: { title: "Grandes maisons et portails", paragraphs: ["Pour les propriétés avec portail et clôture, nous intervenons sur les serrures de portail, les portillons et les portes d'entrée, avec des solutions de sécurité adaptées à la maison."] },
    faq: [{ q: "Intervenez-vous à Gouvieux et Lamorlaye ?", a: "Oui, ces communes voisines sont desservies. Le délai est précisé à l'appel." }],
    nearby: ["gouvieux", "lamorlaye", "senlis", "creil"],
  }),
];
