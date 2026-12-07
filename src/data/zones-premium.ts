/**
 * VILLES À FORT POTENTIEL : fiches rédigées en profondeur (SEO local).
 *
 * - Même slug qu'une fiche existante → ses champs remplacent l'ancienne fiche.
 * - Nouveau slug (déjà listé dans zones-communes.ts) → remplace la fiche générée automatiquement.
 * - Règle éditoriale : uniquement des repères locaux vérifiables (quartiers, gares, habitat, axes).
 *   Jamais d'intervention « réalisée » inventée, jamais de promesse de délai ferme.
 * - Pour ajouter une ville : copier un bloc, changer le slug (il doit exister dans zones-communes.ts
 *   ou zones-extra.ts), le nom, les codes postaux et les textes. Voir docs/GUIDE.md.
 * - `faq` s'ajoute à la FAQ standard (affichée + JSON-LD FAQPage) ; `sections` ajoute des blocs H2.
 */
import type { Zone } from "./zones";

const delai =
  "En urgence, le délai d'arrivée est généralement de 30 minutes à 1 heure ; il est précisé lors de l'appel selon la localisation, la circulation et le nombre de demandes en cours.";
const devis = "Le prix est annoncé avant chaque intervention, et une facture détaillée est remise sur place.";

type Premium = Partial<Zone> & { slug: string };

export const premiumZones: Premium[] = [
  // ───────────── Hauts-de-Seine (92) ─────────────
  {
    slug: "boulogne-billancourt",
    published: true,
    type: "ville",
    name: "Boulogne-Billancourt",
    postalCodes: ["92100"],
    seoTitle: "Serrurier Boulogne-Billancourt (92100) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Boulogne-Billancourt (92100) : ouverture de porte, serrure, blindage, vitrerie, dépannage 24h/24 à Billancourt, Parchamp et Point-du-Jour.",
    h1: "Serrurier à Boulogne-Billancourt (92100) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne à Boulogne-Billancourt, du Trapèze à Parchamp en passant par le Point-du-Jour : porte claquée, clé cassée, serrure bloquée, vitre brisée, sécurisation après effraction.",
    areas: ["Billancourt", "Parchamp", "Point-du-Jour", "Silly-Gallieni", "Marcel Sembat", "Île Seguin", "Les Princes"],
    local: [
      "Boulogne-Billancourt est la plus peuplée des communes des Hauts-de-Seine. On y trouve des immeubles des années 1930 près de la mairie, des résidences récentes dans le secteur du Trapèze et de l'Île Seguin, des appartements familiaux à Parchamp et des maisons de ville du côté des Princes, en lisière du bois de Boulogne.",
      "Cette diversité d'habitat se retrouve dans nos interventions : portes palières anciennes à ouvrir sans casse, serrures multipoints à entretenir dans les immeubles récents, portes d'entrée de maisons à renforcer.",
      `Nous accompagnons aussi les syndics, les agences et les professionnels de la ville (bureaux, commerces de la rue de Billancourt et de l'avenue Jean-Baptiste-Clément). ${delai}`,
    ],
    sections: [
      {
        title: "Serrurerie et sécurité des logements à Boulogne-Billancourt",
        paragraphs: [
          "Dans les immeubles anciens, la porte palière est souvent d'origine : une serrure simple, un bois fatigué, parfois un bâti déformé. Avant toute décision, nous examinons la porte et nous vous proposons la solution la plus sobre : ouverture sans dégâts, remplacement du cylindre, ou renforcement par cornières et serrure multipoints si le niveau de protection le justifie.",
          "Dans les résidences récentes, les demandes concernent plutôt les cylindres à clé protégée, les badges et les portes de parties communes. Nous travaillons avec les gestionnaires pour harmoniser les clés et garder un historique des interventions.",
        ],
      },
      {
        title: "Vitrerie et fermeture d'urgence",
        paragraphs: [
          "Après un bris de vitre ou une tentative d'effraction, nous sécurisons d'abord l'ouverture (fermeture provisoire), puis nous reprenons le vitrage définitif : simple, double ou feuilleté selon le besoin. Les vitrages feuilletés sont à privilégier au rez-de-chaussée et sur les accès faciles.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous dans tout Boulogne-Billancourt, y compris près du bois de Boulogne ?",
        a: "Oui, dans toute la commune (92100) : Billancourt, Parchamp, Point-du-Jour, Silly-Gallieni, Marcel Sembat et les Princes. Précisez l'adresse lors de l'appel pour obtenir un délai indicatif.",
      },
      {
        q: "Pouvez-vous ouvrir une porte blindée sans la détériorer à Boulogne-Billancourt ?",
        a: `Dans la plupart des cas, oui : nous privilégions l'ouverture fine et nous ne remplaçons la serrure que si c'est nécessaire. ${devis}`,
      },
    ],
    nearby: ["paris-16", "paris-15", "issy-les-moulineaux", "neuilly-sur-seine", "hauts-de-seine-92"],
  },
  {
    slug: "nanterre",
    published: true,
    type: "ville",
    name: "Nanterre",
    postalCodes: ["92000"],
    seoTitle: "Serrurier Nanterre (92000) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Nanterre (92000) : ouverture de porte, serrure, vitrerie, sécurisation de locaux, dépannage 24h/24 près de La Défense et de l'université.",
    h1: "Serrurier à Nanterre (92000) : dépannage 24h/24",
    intro:
      "Atelier Bati intervient à Nanterre, préfecture des Hauts-de-Seine : appartements, pavillons, résidences étudiantes, locaux d'activité et commerces.",
    areas: ["Nanterre-Ville", "Nanterre-Préfecture", "Nanterre-Université", "Parc André-Malraux", "Mont-Valérien", "Les Groues", "Pablo-Picasso"],
    local: [
      "Nanterre s'étend de La Défense à la Seine. La ville compte un centre ancien, des quartiers pavillonnaires, de grands ensembles et des programmes neufs autour du quartier des Groues et de la gare de Nanterre-La Folie. L'université Paris Nanterre et ses résidences génèrent une demande régulière de dépannages (clés perdues, serrures bloquées).",
      "Nous intervenons pour les portes d'appartement, les halls, les portails de pavillons, les portes de garage et les locaux professionnels. Pour les zones d'activité, nous traitons aussi les rideaux métalliques et les portes de service.",
      `Syndics, bailleurs et agences disposent d'un interlocuteur unique pour les urgences comme pour les travaux programmés. ${delai}`,
    ],
    sections: [
      {
        title: "Pavillons, immeubles et locaux d'activité",
        paragraphs: [
          "Dans les quartiers pavillonnaires, les besoins portent sur les portes d'entrée, les serrures de portail et de garage. Dans les immeubles, ils concernent les portes palières et les accès de parties communes. Pour les entreprises, nous sécurisons les portes de bureaux, les serrures de locaux techniques et les rideaux métalliques.",
        ],
      },
    ],
    faq: [
      {
        q: "Dépannez-vous les logements étudiants à Nanterre ?",
        a: "Oui : ouverture de porte, serrure bloquée ou clé perdue, de jour comme de nuit. Une pièce d'identité et un justificatif de domicile peuvent vous être demandés avant l'ouverture, pour votre sécurité.",
      },
      {
        q: "Intervenez-vous dans les zones d'activité de Nanterre ?",
        a: `Oui, pour les portes de bureaux, entrepôts et rideaux métalliques. ${devis}`,
      },
    ],
    nearby: ["rueil-malmaison", "courbevoie", "colombes", "hauts-de-seine-92"],
  },
  {
    slug: "neuilly-sur-seine",
    published: true,
    type: "ville",
    name: "Neuilly-sur-Seine",
    postalCodes: ["92200"],
    seoTitle: "Serrurier Neuilly-sur-Seine (92200) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Neuilly-sur-Seine (92200) : ouverture de porte, serrure haute sécurité, blindage, vitrerie, dépannage 24h/24 aux Sablons et à Saint-James.",
    h1: "Serrurier à Neuilly-sur-Seine (92200) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne à Neuilly-sur-Seine, de l'avenue Charles-de-Gaulle aux Sablons : portes d'appartements, hôtels particuliers, bureaux et commerces.",
    areas: ["Sablons", "Saint-James", "Bagatelle", "Île de la Jatte", "Avenue Charles-de-Gaulle", "Pont de Neuilly"],
    local: [
      "Neuilly-sur-Seine, contiguë à Paris et au bois de Boulogne, réunit des immeubles bourgeois, des hôtels particuliers et des résidences calmes autour de Saint-James et de Bagatelle. Les attentes y portent surtout sur la discrétion, le soin apporté aux portes et la qualité des équipements.",
      "Nous privilégions l'ouverture sans dégâts et, quand un remplacement s'impose, des cylindres haute sécurité à clé protégée (type A2P) ou des serrures multipoints adaptées à la porte existante.",
      `Nous travaillons avec les syndics, les gestionnaires de biens et les professionnels du secteur. ${delai}`,
    ],
    sections: [
      {
        title: "Sécurité renforcée pour appartements et hôtels particuliers",
        paragraphs: [
          "Un audit de sécurité de la porte d'entrée (serrure, cylindre, gâche, bâti, cornières anti-pince) permet de décider ce qui doit réellement être changé. Nous recommandons un cylindre haute sécurité et un renfort de bâti avant d'envisager une porte blindée complète, souvent plus coûteuse que nécessaire.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous discrètement dans les immeubles de standing de Neuilly-sur-Seine ?",
        a: "Oui : intervention propre, sans dégâts quand c'est possible, et sans signalétique inutile. Nous échangeons avec le syndic ou le gardien si l'accès l'exige.",
      },
      {
        q: "Quel type de serrure conseillez-vous à Neuilly-sur-Seine ?",
        a: "Un cylindre haute sécurité à clé protégée et, selon la porte, une serrure multipoints. Nous vous proposons la solution la plus adaptée après examen de la porte, avec devis préalable.",
      },
    ],
    nearby: ["paris-16", "paris-17", "levallois-perret", "courbevoie", "boulogne-billancourt"],
  },
  {
    slug: "levallois-perret",
    published: true,
    type: "ville",
    name: "Levallois-Perret",
    postalCodes: ["92300"],
    seoTitle: "Serrurier Levallois-Perret (92300) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Levallois-Perret (92300) : ouverture de porte, serrure, vitrerie, dépannage 24h/24 près de Paris, de la Seine et de l'île de la Jatte.",
    h1: "Serrurier à Levallois-Perret (92300) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne à Levallois-Perret, ville dense limitrophe de Paris : appartements, immeubles récents, bureaux et commerces.",
    areas: ["Centre-ville", "Anatole France", "Gabriel Péri", "Louise Michel", "Île de la Jatte", "Front de Seine"],
    local: [
      "Levallois-Perret est l'une des communes les plus denses de France, avec une forte proportion d'appartements et de bureaux. Les portes palières, les halls et les caves sont au cœur des demandes, avec un fort besoin de réactivité.",
      "Les immeubles récents sont équipés de serrures multipoints et de cylindres sécurisés que nous savons ouvrir et entretenir ; les immeubles plus anciens appellent plutôt des ouvertures fines et des cylindres de remplacement.",
      `Pour les commerces et bureaux, nous intervenons aussi sur les rideaux métalliques, les vitrines et les portes vitrées. ${delai}`,
    ],
    faq: [
      {
        q: "Pouvez-vous intervenir sur une porte d'immeuble récent à Levallois-Perret ?",
        a: "Oui : serrures multipoints, cylindres sécurisés et portes de parties communes, avec l'accord du syndic ou du gestionnaire si nécessaire.",
      },
    ],
    nearby: ["paris-17", "neuilly-sur-seine", "courbevoie", "clichy"],
  },
  {
    slug: "courbevoie",
    published: true,
    type: "ville",
    name: "Courbevoie",
    postalCodes: ["92400"],
    seoTitle: "Serrurier Courbevoie (92400) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Courbevoie (92400) : ouverture de porte, serrure, vitrerie, bureaux de La Défense, dépannage 24h/24 et 7j/7.",
    h1: "Serrurier à Courbevoie (92400) : dépannage 24h/24",
    intro:
      "Atelier Bati intervient à Courbevoie, de La Défense à Bécon : appartements, résidences, bureaux et commerces.",
    areas: ["La Défense", "Bécon", "Faubourg de l'Arche", "Charras", "Les Fauvelles", "Les Renardières"],
    local: [
      "Courbevoie couvre une partie du quartier d'affaires de La Défense et des quartiers résidentiels comme Bécon, Charras et les Fauvelles. Les demandes mêlent portes d'appartements, portes de bureaux, accès de parkings et vitrines.",
      "Nous intervenons aussi pour les entreprises : serrures de salles techniques, portes vitrées, rideaux métalliques de locaux commerciaux, avec une facture détaillée utilisable en comptabilité.",
      delai,
    ],
    faq: [
      {
        q: "Dépannez-vous des bureaux à Courbevoie et à La Défense ?",
        a: "Oui, pour les portes de bureaux, les portes vitrées et les serrures de locaux techniques. Pour les tours et les accès sécurisés, un échange préalable avec le gestionnaire du site peut être nécessaire.",
      },
    ],
    nearby: ["nanterre", "neuilly-sur-seine", "levallois-perret", "colombes", "asnieres-sur-seine"],
  },
  {
    slug: "issy-les-moulineaux",
    published: true,
    type: "ville",
    name: "Issy-les-Moulineaux",
    postalCodes: ["92130"],
    seoTitle: "Serrurier Issy-les-Moulineaux (92130) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Issy-les-Moulineaux (92130) : ouverture de porte, serrure, vitrerie, dépannage 24h/24 près du Fort, de Corentin Celton et du Val de Seine.",
    h1: "Serrurier à Issy-les-Moulineaux (92130) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne à Issy-les-Moulineaux, au sud-ouest de Paris : appartements, résidences récentes, bureaux et commerces.",
    areas: ["Centre-ville", "Corentin Celton", "Fort d'Issy", "Val de Seine", "Les Épinettes", "Île Saint-Germain"],
    local: [
      "Issy-les-Moulineaux mêle un centre-ville ancien, des programmes récents près du Fort et du Val de Seine, et un tissu d'entreprises important. Nous intervenons sur les portes d'appartements, les halls, les caves et les locaux professionnels.",
      "Les résidences récentes sont équipées de serrures multipoints et de systèmes d'accès modernes ; les immeubles plus anciens appellent plutôt des ouvertures sans casse et des remplacements de cylindres.",
      delai,
    ],
    faq: [
      {
        q: "Intervenez-vous dans les résidences récentes d'Issy-les-Moulineaux ?",
        a: "Oui : serrures multipoints, cylindres haute sécurité, portes de parkings et de caves, avec facture détaillée pour le syndic ou l'assurance.",
      },
    ],
    nearby: ["paris-15", "boulogne-billancourt", "vanves", "hauts-de-seine-92"],
  },
  {
    slug: "asnieres-sur-seine",
    published: true,
    type: "ville",
    name: "Asnières-sur-Seine",
    postalCodes: ["92600"],
    seoTitle: "Serrurier Asnières-sur-Seine (92600) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Asnières-sur-Seine (92600) : ouverture de porte, serrure, vitrerie, volets, dépannage 24h/24 aux Courtilles, Grésillons et bords de Seine.",
    h1: "Serrurier à Asnières-sur-Seine (92600) : dépannage 24h/24",
    intro:
      "Atelier Bati intervient à Asnières-sur-Seine : appartements, pavillons, copropriétés et commerces, des bords de Seine aux Courtilles.",
    areas: ["Les Courtilles", "Les Grésillons", "Voltaire", "Bords de Seine", "Les Agnettes", "Centre-ville"],
    local: [
      "Asnières-sur-Seine alterne des quartiers d'immeubles collectifs (les Courtilles, les Grésillons) et des rues pavillonnaires proches de la Seine. Les portes d'entrée de maisons, les portails et les volets roulants s'ajoutent aux serrures d'appartements.",
      "Nous accompagnons les copropriétés et les bailleurs pour les portes d'immeubles et les parties communes, et les commerces pour leurs vitrines et rideaux métalliques.",
      delai,
    ],
    faq: [
      {
        q: "Réparez-vous aussi les volets roulants et portails à Asnières-sur-Seine ?",
        a: "Oui, déblocage et réparation de volets roulants, serrures de portail et de garage. Un devis est annoncé avant l'intervention.",
      },
    ],
    nearby: ["colombes", "courbevoie", "clichy", "gennevilliers", "hauts-de-seine-92"],
  },
  {
    slug: "colombes",
    published: true,
    type: "ville",
    name: "Colombes",
    postalCodes: ["92700"],
    seoTitle: "Serrurier Colombes (92700) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Colombes (92700) : ouverture de porte, serrure, vitrerie, dépannage 24h/24 au Petit-Colombes, aux Fossés-Jean et aux Grèves.",
    h1: "Serrurier à Colombes (92700) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne à Colombes : appartements, pavillons, copropriétés et commerces, du Petit-Colombes aux Grèves.",
    areas: ["Petit-Colombes", "Fossés-Jean", "Les Grèves", "Les Vallées", "Agent-Sarre", "Centre-ville"],
    local: [
      "Colombes combine pavillons, petits immeubles et résidences collectives. Les portes d'entrée, les portails et les portes de garage tiennent une place importante, à côté des portes palières.",
      "Nous intervenons pour les particuliers, les syndics et les commerçants de la ville, avec un devis annoncé avant toute intervention.",
      delai,
    ],
    faq: [
      {
        q: "Intervenez-vous sur les pavillons de Colombes ?",
        a: "Oui : porte d'entrée, serrure de portail, porte de garage, volets roulants et vitrerie.",
      },
    ],
    nearby: ["asnieres-sur-seine", "courbevoie", "nanterre", "argenteuil"],
  },
  {
    slug: "rueil-malmaison",
    published: true,
    type: "ville",
    name: "Rueil-Malmaison",
    postalCodes: ["92500"],
    seoTitle: "Serrurier Rueil-Malmaison (92500) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Rueil-Malmaison (92500) : ouverture de porte, serrure, blindage, vitrerie, dépannage 24h/24 pour maisons, résidences et entreprises.",
    h1: "Serrurier à Rueil-Malmaison (92500) : dépannage 24h/24",
    intro:
      "Atelier Bati intervient à Rueil-Malmaison : maisons, résidences, copropriétés et entreprises, du centre à Rueil-sur-Seine.",
    areas: ["Centre-ville", "Plateau", "Rueil-sur-Seine", "Buzenval", "Gallieni", "La Malmaison"],
    local: [
      "Rueil-Malmaison compte beaucoup de maisons individuelles et de résidences à taille humaine, ainsi qu'un pôle d'entreprises. Portes d'entrée, portails, portes de garage et serrures de sécurité sont des demandes fréquentes.",
      "Pour les maisons, nous proposons un diagnostic de sécurité (porte, serrure, fenêtres et accès secondaires) avant d'envisager un renforcement ou un blindage.",
      delai,
    ],
    faq: [
      {
        q: "Proposez-vous un diagnostic de sécurité pour les maisons de Rueil-Malmaison ?",
        a: "Oui : examen de la porte d'entrée, des accès secondaires et des fenêtres, puis recommandations chiffrées par devis, sans engagement.",
      },
    ],
    nearby: ["nanterre", "courbevoie", "hauts-de-seine-92", "yvelines-78"],
  },
  // ───────────── Yvelines (78) / Val-d'Oise (95) ─────────────
  {
    slug: "versailles",
    published: true,
    type: "ville",
    name: "Versailles",
    postalCodes: ["78000"],
    seoTitle: "Serrurier Versailles (78000) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Versailles (78000) : ouverture de porte, serrure, blindage, vitrerie, dépannage 24h/24 à Notre-Dame, Saint-Louis et Montreuil.",
    h1: "Serrurier à Versailles (78000) : dépannage 24h/24",
    intro:
      "Atelier Bati intervient à Versailles : appartements anciens, hôtels particuliers, maisons et commerces des quartiers Notre-Dame, Saint-Louis et Montreuil.",
    areas: ["Notre-Dame", "Saint-Louis", "Montreuil", "Porchefontaine", "Chantiers", "Jussieu"],
    local: [
      "Versailles est une ville de patrimoine : appartements dans des immeubles anciens, hôtels particuliers, maisons de ville et pavillons selon les quartiers. Les portes y sont souvent anciennes, parfois d'un grand intérêt architectural : nous privilégions l'ouverture sans dégâts et la réparation plutôt que le remplacement systématique.",
      "Quand un renforcement s'impose, nous recherchons des solutions discrètes (cylindre haute sécurité, renfort de bâti, serrure multipoints adaptée) qui respectent l'aspect de la porte.",
      `Nous accompagnons aussi les commerçants du centre et les copropriétés. ${delai} Versailles étant plus éloignée de notre base, le délai peut y être plus long : il vous est annoncé honnêtement à l'appel.`,
    ],
    sections: [
      {
        title: "Portes anciennes et patrimoine : réparer avant de remplacer",
        paragraphs: [
          "Sur une porte ancienne, la serrure d'origine peut souvent être remise en état ou complétée par un cylindre moderne. Cela préserve l'esthétique de la porte, limite la dépense et améliore la sécurité. Si le remplacement est inévitable, nous vous présentons des options sobres.",
        ],
      },
    ],
    faq: [
      {
        q: "Le délai est-il le même à Versailles qu'à Paris ?",
        a: "Pas toujours. Le délai dépend de la distance, de la circulation et de la charge du moment. Il est annoncé à l'appel, avant le déplacement.",
      },
      {
        q: "Pouvez-vous ouvrir une porte ancienne sans l'abîmer à Versailles ?",
        a: `Oui dans la grande majorité des cas, et nous évitons de remplacer ce qui peut être réparé. ${devis}`,
      },
    ],
    nearby: ["yvelines-78", "rueil-malmaison", "boulogne-billancourt"],
  },
  {
    slug: "argenteuil",
    published: true,
    type: "ville",
    name: "Argenteuil",
    postalCodes: ["95100"],
    seoTitle: "Serrurier Argenteuil (95100) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Argenteuil (95100) : ouverture de porte, serrure, vitrerie, volets roulants, dépannage 24h/24 au Val Notre-Dame, Orgemont et aux Coteaux.",
    h1: "Serrurier à Argenteuil (95100) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne à Argenteuil, première commune du Val-d'Oise par sa population : appartements, pavillons, copropriétés et commerces.",
    areas: ["Val Notre-Dame", "Orgemont", "Les Coteaux", "Val d'Argent", "Joliot-Curie", "Centre-ville"],
    local: [
      "Argenteuil réunit un centre dense autour de la gare, de grandes résidences collectives et de vastes secteurs pavillonnaires, vers Orgemont et les Coteaux. Les portes palières, les halls, les portails, les portes de garage et les volets roulants sont des demandes courantes.",
      "Nous intervenons pour les particuliers, les bailleurs, les syndics et les commerçants, avec un devis annoncé avant le début de l'intervention.",
      delai,
    ],
    faq: [
      {
        q: "Dépannez-vous les copropriétés et les bailleurs à Argenteuil ?",
        a: "Oui : portes d'immeubles, halls, caves, cylindres à passe et remplacement de serrures de parties communes, avec compte rendu écrit.",
      },
    ],
    nearby: ["colombes", "asnieres-sur-seine", "cergy", "val-d-oise-95"],
  },
  {
    slug: "cergy",
    published: true,
    type: "ville",
    name: "Cergy",
    postalCodes: ["95000", "95800"],
    seoTitle: "Serrurier Cergy (95000 / 95800) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Cergy (95000, 95800) : ouverture de porte, serrure, vitrerie, dépannage 24h/24 à Cergy-Préfecture, Saint-Christophe et Cergy-le-Haut.",
    h1: "Serrurier à Cergy (95000 / 95800) : dépannage 24h/24",
    intro:
      "Atelier Bati intervient à Cergy, ville nouvelle du Val-d'Oise : appartements, maisons, résidences étudiantes, bureaux et commerces.",
    areas: ["Cergy-Préfecture", "Cergy-Saint-Christophe", "Cergy-le-Haut", "Le Port", "Axe majeur", "Les Hauts-de-Cergy"],
    local: [
      "Cergy est une ville nouvelle structurée par l'Axe majeur, entre résidences collectives, quartiers de maisons et pôles universitaires et d'entreprises. Elle accueille une population jeune et mobile, d'où des demandes fréquentes de remplacement de cylindre après un déménagement ou une perte de clés.",
      "Nous intervenons sur les portes d'appartements, les maisons, les locaux d'activité et les commerces, avec un devis avant intervention.",
      `${delai} Cergy étant plus éloignée de notre base, le délai peut y être plus long : il vous est annoncé honnêtement à l'appel.`,
    ],
    faq: [
      {
        q: "Faut-il changer le cylindre après un déménagement à Cergy ?",
        a: "C'est recommandé : vous ne savez pas combien de clés existent de l'ancien occupant. Le remplacement du cylindre est rapide et économique.",
      },
    ],
    nearby: ["argenteuil", "val-d-oise-95"],
  },
  // ───────────── Seine-Saint-Denis (93) / Val-de-Marne (94) : fiches existantes approfondies ─────────────
  {
    slug: "montreuil",
    sections: [
      {
        title: "Notre siège social est à Montreuil",
        paragraphs: [
          "Atelier Bati Père & Fils est installé à Montreuil : nous connaissons les rues, les immeubles anciens et les ateliers reconvertis de la ville. Cette proximité nous permet d'intervenir rapidement, de jour comme de nuit, avec un délai annoncé à l'appel.",
          "Entre le Bas-Montreuil, la Croix-de-Chavaux et les quartiers pavillonnaires, nous adaptons la solution : ouverture sans dégâts, cylindre haute sécurité, renfort de porte, vitrerie ou volet roulant.",
        ],
      },
    ],
    faq: [
      {
        q: "Atelier Bati est-il vraiment basé à Montreuil ?",
        a: "Oui, notre siège social est à Montreuil ; notre local d'accueil se situe à Neuilly-sur-Marne. Les coordonnées complètes figurent sur la page Contact.",
      },
    ],
  },
  {
    slug: "creteil",
    sections: [
      {
        title: "Préfecture du Val-de-Marne : particuliers, bailleurs et entreprises",
        paragraphs: [
          "Créteil mêle quartiers d'immeubles (Mont-Mesly, le Palais, l'Échat), secteurs pavillonnaires et pôles d'activité autour de l'hôpital Henri-Mondor et de l'université. Nous traitons les portes palières, les halls, les caves, les portails et les locaux professionnels.",
        ],
      },
    ],
    faq: [
      {
        q: "Intervenez-vous près du lac de Créteil et à Mont-Mesly ?",
        a: "Oui, dans toute la commune (94000). Donnez l'adresse précise lors de l'appel pour obtenir un délai indicatif.",
      },
    ],
  },
  {
    slug: "saint-denis",
    sections: [
      {
        title: "Basilique, Plaine et Stade de France : des besoins variés",
        paragraphs: [
          "Du centre ancien autour de la Basilique aux bureaux de la Plaine Saint-Denis, nous intervenons sur les portes d'appartements, les halls, les commerces et les locaux d'activité. Les rideaux métalliques et les vitrines sont des demandes fréquentes.",
        ],
      },
    ],
    faq: [
      {
        q: "Dépannez-vous les commerces et bureaux de la Plaine Saint-Denis ?",
        a: "Oui : serrures, portes vitrées, rideaux métalliques et vitrerie, avec facture détaillée.",
      },
    ],
  },
];
