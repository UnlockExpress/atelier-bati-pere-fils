/**
 * PAGES LOCALES « DOUBLE DE CLÉ » (/double-de-cle/<slug>).
 * Contenu limité à des éléments vérifiables (adresse de l'atelier, transports, prix de pricing.ts).
 * AJOUTER une ville : copier un bloc, slug unique, rédiger des textes propres à la ville.
 */
export interface DoubleCleVille {
  slug: string;
  name: string; // « Montreuil »
  lieu: string; // « à Montreuil »
  cp: string;
  zoneSlug: string; // page /zones/<slug> associée
  intro: string;
  contexte: string[]; // paragraphes propres à la ville
  transports: string;
  cas: { titre: string; texte: string }[]; // cas fréquents locaux
  faq: { q: string; a: string }[];
  voisines: { slug: string; name: string }[];
}

export const doubleCleVilles: DoubleCleVille[] = [
  {
    slug: "montreuil",
    name: "Montreuil",
    lieu: "à Montreuil",
    cp: "93100",
    zoneSlug: "montreuil",
    intro:
      "Besoin d'un double de clé à Montreuil (93100) ? Notre atelier reproduit clés plates, clés à gorge, clés à points, badges d'immeuble et télécommandes, avec un prix annoncé avant la copie.",
    contexte: [
      "Montreuil compte de nombreux immeubles collectifs anciens et récents, des ateliers et des maisons avec cour. Les besoins vont donc de la simple clé plate au badge d'immeuble ou à la clé brevetée d'une serrure multipoints.",
      "Notre atelier se trouve à Neuilly-sur-Marne, dans le même département (Seine-Saint-Denis) : vous apportez votre clé d'origine, nous la reproduisons sur place. Pour une copie de badge ou de clé brevetée, apportez les justificatifs demandés (carte de propriété, document du syndic ou du bailleur selon le cas).",
    ],
    transports:
      "Montreuil est desservie par la ligne 9 du métro (stations Croix de Chavaux, Mairie de Montreuil…), ce qui facilite un aller-retour rapide si vous venez avec votre clé.",
    cas: [
      { titre: "Résidents d'un immeuble", texte: "Double de clé de boîte aux lettres, de porte de hall ou de cave, et copie de badge pour chaque membre du foyer." },
      { titre: "Professionnels et ateliers", texte: "Clés supplémentaires pour une équipe, un local ou un rideau métallique ; nous pouvons aussi organiser un cylindre à clé unique." },
      { titre: "Locations", texte: "Doubles à remettre au locataire ou à l'agence ; en cas de perte totale, nous vous orientons vers une ouverture ou un changement de cylindre." },
    ],
    faq: [
      { q: "Peut-on faire un double de clé à Montreuil sans venir à l'atelier ?", a: "La reproduction se fait en atelier à Neuilly-sur-Marne : il faut apporter la clé d'origine. Si vous avez perdu toutes vos clés, appelez-nous : une intervention de serrurerie est alors nécessaire." },
      { q: "Faites-vous les clés brevetées ?", a: "Oui, selon la carte de propriété et l'autorisation du fabricant. Le prix « à partir de » est indiqué dans le tableau ci-dessus." },
    ],
    voisines: [{ slug: "noisy-le-grand", name: "Noisy-le-Grand" }, { slug: "neuilly-sur-marne", name: "Neuilly-sur-Marne" }],
  },
  {
    slug: "neuilly-sur-marne",
    name: "Neuilly-sur-Marne",
    lieu: "à Neuilly-sur-Marne",
    cp: "93330",
    zoneSlug: "neuilly-sur-marne",
    intro:
      "Notre atelier de reproduction de clés est situé à Neuilly-sur-Marne (93330) : double de clé en quelques minutes selon le modèle, badges d'immeuble, télécommandes de portail et clés de voiture.",
    contexte: [
      "C'est ici que nous accueillons les clients : vous venez avec votre clé d'origine, et nous vous annonçons le prix avant de lancer la copie. Les modèles courants sont reproduits sur place ; certains modèles (clés brevetées, clés de voiture) demandent une vérification ou une commande.",
      "L'adresse exacte de l'atelier et les horaires d'accueil figurent sur notre page contact : appelez avant de vous déplacer pour une clé spéciale, afin de vérifier que nous avons le blanc correspondant.",
    ],
    transports:
      "Pour venir, consultez l'itinéraire sur notre page contact ; la commune est limitrophe de Noisy-le-Grand, Gagny et Neuilly-Plaisance.",
    cas: [
      { titre: "Clé du quotidien", texte: "Clés plates et clés à gorge : le cas le plus courant, avec un prix « à partir de » affiché." },
      { titre: "Badges et télécommandes", texte: "Badge d'immeuble, télécommande de portail ou de garage : apportez l'original et, si besoin, un justificatif." },
      { titre: "Clé de voiture", texte: "Clé avec transpondeur ou télécommande : le modèle du véhicule et la carte grise sont demandés." },
    ],
    faq: [
      { q: "Faut-il prendre rendez-vous pour un double de clé à Neuilly-sur-Marne ?", a: "Pour une clé standard, non. Pour une clé brevetée, un badge ou une clé de voiture, un appel préalable évite un déplacement inutile." },
      { q: "Combien de temps dure une copie ?", a: "Quelques minutes pour une clé plate ou à gorge. Les modèles spéciaux demandent plus de temps ; le délai est annoncé avec le prix." },
    ],
    voisines: [{ slug: "noisy-le-grand", name: "Noisy-le-Grand" }, { slug: "montreuil", name: "Montreuil" }],
  },
  {
    slug: "noisy-le-grand",
    name: "Noisy-le-Grand",
    lieu: "à Noisy-le-Grand",
    cp: "93160",
    zoneSlug: "noisy-le-grand",
    intro:
      "Double de clé à Noisy-le-Grand (93160) : notre atelier, voisin à Neuilly-sur-Marne, reproduit clés, badges d'immeuble et télécommandes avec un prix annoncé avant la copie.",
    contexte: [
      "Noisy-le-Grand est limitrophe de Neuilly-sur-Marne : de nombreux habitants et salariés du secteur passent à l'atelier pour une copie rapide, au retour du travail ou pendant la pause déjeuner.",
      "Les résidences collectives du secteur utilisent souvent des badges ou des clés à points : pensez à vous munir du justificatif du syndic ou du bailleur si l'on vous le demande, afin que la copie soit autorisée.",
    ],
    transports:
      "Noisy-le-Grand est desservie par le RER A (Noisy-le-Grand–Mont d'Est, Noisy-Champs), utile pour joindre la zone de l'atelier.",
    cas: [
      { titre: "Résidences collectives", texte: "Badge d'immeuble, clé de hall ou de local à vélos, avec justificatif si la clé est protégée." },
      { titre: "Pavillons", texte: "Doubles de clés de portail, de portillon et de porte d'entrée, télécommande de portail comprise." },
      { titre: "Bureaux", texte: "Clés supplémentaires pour une équipe ou un nouveau salarié." },
    ],
    faq: [
      { q: "Intervenez-vous à Noisy-le-Grand si j'ai perdu toutes mes clés ?", a: "Oui : une ouverture de porte ou un changement de cylindre est possible sur place, puis nous reproduisons les doubles en atelier. Appelez-nous pour le délai." },
      { q: "Peut-on copier un badge d'immeuble ?", a: "Oui, pour la plupart des badges courants. Nous pouvons demander un justificatif de résidence ou l'accord du syndic." },
    ],
    voisines: [{ slug: "neuilly-sur-marne", name: "Neuilly-sur-Marne" }, { slug: "montreuil", name: "Montreuil" }],
  },
];
export const getDoubleCle = (slug: string) => doubleCleVilles.find((v) => v.slug === slug);
export const doubleClePath = (slug: string) => `/double-de-cle/${slug}`;
