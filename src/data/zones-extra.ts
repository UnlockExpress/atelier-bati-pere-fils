/**
 * PAGES ZONE (suite) : arrondissements de Paris, villes de Seine-Saint-Denis (93) et du Val-de-Marne (94).
 * Mêmes règles que zones.ts : chaque page a un texte local propre (quartiers, type d'habitat, repères).
 * Ne pas y mettre d'interventions précises « réalisées » que l'on ne pourrait pas justifier.
 */
import type { Zone } from "./zones";

const delai =
  "En urgence, le délai d'arrivée est généralement de 30 minutes à 1 heure ; il est précisé lors de l'appel selon la localisation, la circulation et le nombre de demandes en cours.";

const nuit =
  "Une majoration s'applique la nuit, le week-end et les jours fériés ; elle est annoncée avant le déplacement.";

export const extraZones: Zone[] = [
  // ───────────── Paris ─────────────
  {
    slug: "paris-8",
    published: true,
    type: "arrondissement",
    name: "Paris 8e",
    postalCodes: ["75008"],
    seoTitle: "Serrurier Paris 8e (75008) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Paris 8e : ouverture de porte, changement de serrure, sécurisation de bureaux et d'appartements, dépannage 24h/24 près des Champs-Élysées.",
    h1: "Serrurier à Paris 8e : dépannage 24h/24",
    intro:
      "Atelier Bati intervient dans le 8e arrondissement pour les appartements, les bureaux et les commerces : porte claquée, clé cassée, serrure bloquée, sécurisation après effraction.",
    areas: ["Champs-Élysées", "Madeleine", "Europe", "Faubourg-du-Roule", "Parc Monceau"],
    local: [
      "Le 8e mêle immeubles haussmanniens, bureaux, boutiques et hôtels particuliers, entre la Madeleine, le quartier de l'Europe et les Champs-Élysées. Les portes d'entrée y sont souvent anciennes et lourdes : nous privilégions une ouverture sans casse et, au besoin, un cylindre de meilleure qualité plutôt qu'un remplacement complet.",
      `Les locaux professionnels et commerces du quartier nous appellent aussi pour des rideaux, des grilles ou des portes vitrées. ${nuit} ${delai}`,
    ],
    nearby: ["paris-17", "paris-16"],
  },
  {
    slug: "paris-16",
    published: true,
    type: "arrondissement",
    name: "Paris 16e",
    postalCodes: ["75016"],
    seoTitle: "Serrurier Paris 16e (75016) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Paris 16e : ouverture de porte, changement de serrure, porte blindée, dépannage 24h/24 à Auteuil, Passy, La Muette et Chaillot.",
    h1: "Serrurier à Paris 16e : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne le 16e arrondissement de jour comme de nuit : ouverture de porte, serrure bloquée, changement de cylindre, blindage et sécurisation après effraction.",
    areas: ["Auteuil", "Passy", "La Muette", "Chaillot", "Porte-Dauphine"],
    local: [
      "Le 16e s'étend d'Auteuil et de Passy jusqu'à Chaillot et à la porte Dauphine, avec de grands immeubles de pierre, des résidences des années 1930 et de nombreuses copropriétés. Beaucoup de portes palières y sont anciennes : nous les sécurisons sans en changer l'aspect extérieur lorsque le règlement de copropriété l'impose.",
      `Pour les syndics et agences du quartier, nous proposons un interlocuteur unique et un compte rendu après chaque intervention. ${delai}`,
    ],
    nearby: ["paris-15", "paris-8", "paris-17"],
  },
  {
    slug: "paris-20",
    published: true,
    type: "arrondissement",
    name: "Paris 20e",
    postalCodes: ["75020"],
    seoTitle: "Serrurier Paris 20e (75020) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Paris 20e : ouverture de porte, serrure, vitrerie, dépannage 24h/24 à Belleville, Ménilmontant, Gambetta, Père-Lachaise et Charonne.",
    h1: "Serrurier à Paris 20e : dépannage 24h/24",
    intro:
      "Atelier Bati intervient dans tout le 20e arrondissement, de Belleville à Charonne : porte claquée, clé perdue, serrure bloquée, vitre brisée, sécurisation après effraction.",
    areas: ["Belleville", "Saint-Fargeau", "Père-Lachaise", "Charonne", "Ménilmontant", "Gambetta"],
    local: [
      "Le 20e est un arrondissement de petits immeubles, de cours intérieures, d'anciens ateliers et de logements en copropriété. Les portes y sont de natures très variées (bois, métal, vitrées) : nous adaptons le matériel à chaque porte plutôt que de poser une solution unique.",
      `Les commerces de quartier font aussi appel à nous pour la vitrerie et les rideaux métalliques. ${delai}`,
    ],
    nearby: ["paris-17", "montreuil", "pantin"],
  },

  // ───────────── Seine-Saint-Denis ─────────────
  {
    slug: "montreuil",
    published: true,
    type: "ville",
    name: "Montreuil",
    postalCodes: ["93100"],
    seoTitle: "Serrurier Montreuil (93100) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Montreuil (93100), siège social d'Atelier Bati : ouverture de porte, serrure, vitrerie, volets roulants, dépannage 24h/24 et 7j/7.",
    h1: "Serrurier à Montreuil (93100) : dépannage 24h/24",
    intro:
      "Le siège social d'Atelier Bati est à Montreuil. Nous dépannons les Montreuillois de jour comme de nuit : ouverture de porte, serrure bloquée, changement de cylindre, vitrerie et sécurisation.",
    areas: ["Bas-Montreuil", "Croix-de-Chavaux", "Mairie de Montreuil", "Villiers-Barbusse", "La Boissière", "Murs à pêches"],
    local: [
      "Montreuil associe d'anciens ateliers transformés en lofts, des immeubles collectifs près de la Croix-de-Chavaux et de nombreux pavillons vers la Boissière et les Murs à pêches. Les besoins varient : portes d'immeuble et palières d'un côté, portails, portes de garage et volets de l'autre.",
      `Nous intervenons pour les particuliers, les copropriétés et les commerces de la ville. ${delai}`,
    ],
    nearby: ["paris-20", "bondy", "rosny-sous-bois", "pantin"],
  },
  {
    slug: "bobigny",
    published: true,
    type: "ville",
    name: "Bobigny",
    postalCodes: ["93000"],
    seoTitle: "Serrurier Bobigny (93000) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Bobigny (93000) : ouverture de porte, changement de serrure, sécurisation de copropriétés, dépannage 24h/24 et 7j/7, devis avant intervention.",
    h1: "Serrurier à Bobigny (93000) : dépannage 24h/24",
    intro:
      "Atelier Bati intervient à Bobigny pour les particuliers, les copropriétés et les professionnels : ouverture de porte, serrure bloquée, changement de cylindre et vitrerie d'urgence.",
    areas: ["Centre-ville", "Hôtel de ville", "Abreuvoir", "Pablo-Picasso", "Cité de l'Étoile"],
    local: [
      "Bobigny, préfecture de la Seine-Saint-Denis, compte de nombreux immeubles collectifs et des résidences gérées par des syndics et des bailleurs, à proximité de l'hôpital Avicenne et du tramway T1. Nous accompagnons ces gestionnaires pour les serrures de parties communes, les portes de halls et les remplacements de cylindres.",
      `Pour les logements, nous proposons un devis annoncé avant toute intervention. ${delai}`,
    ],
    nearby: ["drancy", "bondy", "pantin", "seine-saint-denis-93"],
  },
  {
    slug: "saint-denis",
    published: true,
    type: "ville",
    name: "Saint-Denis",
    postalCodes: ["93200"],
    seoTitle: "Serrurier Saint-Denis (93200) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Saint-Denis (93200) : ouverture de porte, serrure, vitrerie, sécurisation de locaux, dépannage 24h/24 et 7j/7 de la Plaine à la Basilique.",
    h1: "Serrurier à Saint-Denis (93200) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne à Saint-Denis, du centre-ville historique à la Plaine Saint-Denis : portes d'appartements, halls d'immeuble, locaux professionnels et commerces.",
    areas: ["Centre-ville", "Basilique", "Plaine Saint-Denis", "Pleyel", "Stade de France", "Franc-Moisin"],
    local: [
      "Saint-Denis réunit un centre ancien autour de la Basilique, de grands ensembles et un secteur d'activité en pleine mutation à la Plaine, avec bureaux, entrepôts et commerces. Les besoins vont de la porte palière au rideau métallique ou à la grille d'un local professionnel.",
      `Nous intervenons aussi pour les syndics et agences du secteur, avec un compte rendu après chaque intervention. ${delai}`,
    ],
    nearby: ["aubervilliers", "pantin", "seine-saint-denis-93"],
  },
  {
    slug: "noisy-le-grand",
    published: true,
    type: "ville",
    name: "Noisy-le-Grand",
    postalCodes: ["93160"],
    seoTitle: "Serrurier Noisy-le-Grand (93160) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Noisy-le-Grand (93160) : ouverture de porte, serrure, blindage, vitrerie, dépannage 24h/24 et 7j/7 au Mont d'Est et au Champy.",
    h1: "Serrurier à Noisy-le-Grand (93160) : dépannage 24h/24",
    intro:
      "Voisin de notre local de Neuilly-sur-Marne, Noisy-le-Grand est dans notre zone d'intervention habituelle : ouverture de porte, serrure bloquée, changement de cylindre, vitrerie.",
    areas: ["Mont d'Est", "Champy", "Hauts-Bâtons", "Bois Saint-Martin", "Pavé Neuf", "Centre-ville"],
    local: [
      "Noisy-le-Grand se partage entre grandes résidences collectives (le Champy, le Mont d'Est), quartiers pavillonnaires et secteurs de bureaux et d'enseignement autour de la gare RER A. Nous intervenons pour les portes palières, les halls, les portails et les portes de garage.",
      `Syndics et agences y trouvent un interlocuteur unique pour les urgences comme pour les travaux programmés. ${delai}`,
    ],
    nearby: ["neuilly-sur-marne", "rosny-sous-bois", "champigny-sur-marne"],
  },
  {
    slug: "bondy",
    published: true,
    type: "ville",
    name: "Bondy",
    postalCodes: ["93140"],
    seoTitle: "Serrurier Bondy (93140) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Bondy (93140) : ouverture de porte, changement de serrure, volets roulants, vitrerie, dépannage 24h/24 et 7j/7 près du canal de l'Ourcq.",
    h1: "Serrurier à Bondy (93140) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne les habitants et les professionnels de Bondy : porte claquée, clé cassée, serrure bloquée, vitre brisée, volet roulant bloqué.",
    areas: ["Bondy-Nord", "Bondy-Sud", "Centre-ville", "Mare à la Veuve", "Canal de l'Ourcq", "Gare de Bondy"],
    local: [
      "Bondy est une ville de pavillons et de petits immeubles, traversée par le canal de l'Ourcq et desservie par le RER E. Les maisons individuelles y représentent une part importante des demandes : portes d'entrée, portes de garage, portails et volets roulants s'ajoutent aux serrures classiques.",
      `Pour les copropriétés, nous proposons des interventions d'urgence et programmées. ${delai}`,
    ],
    nearby: ["bobigny", "pantin", "rosny-sous-bois", "montreuil"],
  },
  {
    slug: "pantin",
    published: true,
    type: "ville",
    name: "Pantin",
    postalCodes: ["93500"],
    seoTitle: "Serrurier Pantin (93500) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Pantin (93500) : ouverture de porte, serrure, vitrerie, rideaux métalliques, dépannage 24h/24 et 7j/7 aux Quatre-Chemins et le long du canal.",
    h1: "Serrurier à Pantin (93500) : dépannage 24h/24",
    intro:
      "Aux portes de Paris, Pantin est desservie par notre équipe de jour comme de nuit : portes d'appartement, immeubles, ateliers reconvertis, commerces.",
    areas: ["Quatre-Chemins", "Église de Pantin", "Hoche", "Canal de l'Ourcq", "Courtillières"],
    local: [
      "Pantin juxtapose des immeubles anciens, des lofts installés dans d'anciens ateliers, des programmes récents au bord du canal de l'Ourcq et de grands ensembles aux Courtillières. Les portes, serrures et fermetures y sont très hétérogènes, ce qui exige un diagnostic avant de choisir le matériel.",
      `Commerces et locaux professionnels nous appellent aussi pour les rideaux métalliques et la vitrerie. ${delai}`,
    ],
    nearby: ["paris-20", "bobigny", "aubervilliers", "montreuil"],
  },
  {
    slug: "drancy",
    published: true,
    type: "ville",
    name: "Drancy",
    postalCodes: ["93700"],
    seoTitle: "Serrurier Drancy (93700) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Drancy (93700) : ouverture de porte, changement de serrure, vitrerie, sécurisation, dépannage 24h/24 et 7j/7, devis avant intervention.",
    h1: "Serrurier à Drancy (93700) : dépannage 24h/24",
    intro:
      "Atelier Bati intervient à Drancy pour les particuliers, les copropriétés et les commerces : ouverture de porte, serrure bloquée, changement de cylindre, vitrerie d'urgence.",
    areas: ["Centre-ville", "La Muette", "Avenir", "Gare de Drancy"],
    local: [
      "Drancy mêle des pavillons, des résidences collectives et des commerces de proximité autour du centre-ville. Les demandes concernent souvent des portes d'entrée de maisons, des portes palières et des portes de garage ou de cave.",
      `Nous annonçons le prix avant de commencer et signalons tout travail supplémentaire avant exécution. ${delai}`,
    ],
    nearby: ["bobigny", "bondy", "aubervilliers"],
  },
  {
    slug: "rosny-sous-bois",
    published: true,
    type: "ville",
    name: "Rosny-sous-Bois",
    postalCodes: ["93110"],
    seoTitle: "Serrurier Rosny-sous-Bois (93110) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Rosny-sous-Bois (93110) : ouverture de porte, serrure, vitrerie, volets roulants, dépannage 24h/24 et 7j/7 près de Rosny 2 et du RER E.",
    h1: "Serrurier à Rosny-sous-Bois (93110) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne à Rosny-sous-Bois, en lien direct avec Neuilly-sur-Marne et Noisy-le-Grand : portes, serrures, vitrage, volets roulants.",
    areas: ["Centre-ville", "Boissière", "Marnaudes", "Gare Rosny-Bois-Perrier", "Quartier Rosny 2"],
    local: [
      "Rosny-sous-Bois compte un centre commercial majeur (Rosny 2), un secteur de bureaux autour du RER E et de nombreux quartiers pavillonnaires. Commerçants, copropriétés et propriétaires de maisons nous sollicitent pour des serrures, des vitrages et des fermetures.",
      `Nous sommes à quelques communes de notre local de Neuilly-sur-Marne, ce qui nous permet d'intervenir rapidement dans l'Est francilien. ${delai}`,
    ],
    nearby: ["noisy-le-grand", "montreuil", "bondy"],
  },
  {
    slug: "aubervilliers",
    published: true,
    type: "ville",
    name: "Aubervilliers",
    postalCodes: ["93300"],
    seoTitle: "Serrurier Aubervilliers (93300) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Aubervilliers (93300) : ouverture de porte, serrure, rideaux métalliques, vitrerie, dépannage 24h/24 et 7j/7 aux Quatre-Chemins.",
    h1: "Serrurier à Aubervilliers (93300) : dépannage 24h/24",
    intro:
      "À deux pas du 19e arrondissement, Aubervilliers est une ville de logements collectifs, de commerces et d'entrepôts où nous dépannons de jour comme de nuit.",
    areas: ["Quatre-Chemins", "Villette-Quatre-Chemins", "Fort d'Aubervilliers", "Landy", "Canal Saint-Denis"],
    local: [
      "Aubervilliers est bordée par le canal Saint-Denis, avec un tissu d'entreprises, d'entrepôts et de commerces en plus de ses immeubles d'habitation. Rideaux métalliques, portes de locaux et grilles y sont aussi fréquents que les serrures de logement.",
      `Syndics et agences peuvent nous confier urgences et travaux programmés. ${delai}`,
    ],
    nearby: ["saint-denis", "pantin", "drancy"],
  },

  // ───────────── Val-de-Marne ─────────────
  {
    slug: "vincennes",
    published: true,
    type: "ville",
    name: "Vincennes",
    postalCodes: ["94300"],
    seoTitle: "Serrurier Vincennes (94300) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Vincennes (94300) : ouverture de porte, changement de serrure, porte blindée, dépannage 24h/24 et 7j/7 près du château et du bois.",
    h1: "Serrurier à Vincennes (94300) : dépannage 24h/24",
    intro:
      "Aux portes de Paris, Vincennes est desservie par notre équipe : appartements, maisons, commerces de l'avenue de Paris et du centre-ville.",
    areas: ["Centre-ville", "Château de Vincennes", "Avenue de Paris", "Bois de Vincennes", "Gare RER A"],
    local: [
      "Vincennes est une ville dense, aux immeubles de pierre et de brique, aux rues commerçantes et aux petites copropriétés, voisine du bois et du château. Beaucoup de portes y sont anciennes : nous réparons ou renforçons plutôt que de remplacer lorsque c'est pertinent.",
      `Nous accompagnons aussi les commerçants du centre-ville pour leurs vitrines et rideaux. ${delai}`,
    ],
    nearby: ["fontenay-sous-bois", "montreuil", "paris-20", "saint-maur-des-fosses"],
  },
  {
    slug: "creteil",
    published: true,
    type: "ville",
    name: "Créteil",
    postalCodes: ["94000"],
    seoTitle: "Serrurier Créteil (94000) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Créteil (94000) : ouverture de porte, changement de serrure, vitrerie, sécurisation de copropriétés, dépannage 24h/24 et 7j/7.",
    h1: "Serrurier à Créteil (94000) : dépannage 24h/24",
    intro:
      "Préfecture du Val-de-Marne, Créteil est une ville de résidences, de bureaux et de commerces où nous intervenons pour les particuliers comme pour les gestionnaires.",
    areas: ["Créteil Soleil", "Mont-Mesly", "Pointe du Lac", "Échat", "Village", "Hôpital Henri-Mondor"],
    local: [
      "Créteil compte de grandes résidences collectives à Mont-Mesly et à l'Échat, des quartiers pavillonnaires au Village et un pôle de bureaux autour de la Préfecture et de Créteil Soleil. Les demandes vont de la serrure de logement aux accès communs gérés par des syndics.",
      `Pour les copropriétés, nous proposons un interlocuteur unique et un compte rendu d'intervention. ${delai}`,
    ],
    nearby: ["maisons-alfort", "saint-maur-des-fosses", "val-de-marne-94"],
  },
  {
    slug: "saint-maur-des-fosses",
    published: true,
    type: "ville",
    name: "Saint-Maur-des-Fossés",
    postalCodes: ["94100"],
    seoTitle: "Serrurier Saint-Maur-des-Fossés (94100) | Atelier Bati",
    description:
      "Serrurier et vitrier à Saint-Maur-des-Fossés (94100) : ouverture de porte, serrure, portail, vitrerie, dépannage 24h/24 et 7j/7 à Adamville, La Varenne et Le Parc.",
    h1: "Serrurier à Saint-Maur-des-Fossés (94100) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne Saint-Maur-des-Fossés, ville de pavillons et de petites résidences dans une boucle de la Marne : porte claquée, serrure, vitrerie, portail.",
    areas: ["Adamville", "La Varenne-Saint-Hilaire", "Le Parc", "Le Vieux Saint-Maur", "Champignol", "Saint-Maur Créteil"],
    local: [
      "Saint-Maur-des-Fossés est très largement résidentielle : maisons individuelles, résidences de taille modeste et bords de Marne. La demande porte donc souvent sur les portes d'entrée de maisons, les portails, les portes de garage, les serrures de fenêtres et les volets.",
      `Nous annonçons le prix avant d'intervenir. ${delai}`,
    ],
    nearby: ["creteil", "champigny-sur-marne", "vincennes", "maisons-alfort"],
  },
  {
    slug: "champigny-sur-marne",
    published: true,
    type: "ville",
    name: "Champigny-sur-Marne",
    postalCodes: ["94500"],
    seoTitle: "Serrurier Champigny-sur-Marne (94500) | Atelier Bati",
    description:
      "Serrurier et vitrier à Champigny-sur-Marne (94500) : ouverture de porte, serrure, vitrerie, volets roulants, dépannage 24h/24 et 7j/7 près des bords de Marne.",
    h1: "Serrurier à Champigny-sur-Marne (94500) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne à Champigny-sur-Marne, voisine de Noisy-le-Grand : porte claquée, serrure bloquée, vitrerie, sécurisation.",
    areas: ["Centre-ville", "Coeuilly", "Bois-l'Abbé", "Mordacs", "Les Boullereaux", "Bords de Marne"],
    local: [
      "Champigny-sur-Marne alterne résidences collectives (Bois-l'Abbé, Mordacs), quartiers pavillonnaires et secteurs en bord de Marne. Nous intervenons sur les portes palières comme sur les portes de maisons, les portails et les volets roulants.",
      `Notre local de Neuilly-sur-Marne nous place à proximité de la ville. ${delai}`,
    ],
    nearby: ["noisy-le-grand", "saint-maur-des-fosses", "creteil"],
  },
  {
    slug: "fontenay-sous-bois",
    published: true,
    type: "ville",
    name: "Fontenay-sous-Bois",
    postalCodes: ["94120"],
    seoTitle: "Serrurier Fontenay-sous-Bois (94120) | Atelier Bati",
    description:
      "Serrurier et vitrier à Fontenay-sous-Bois (94120) : ouverture de porte, serrure, vitrerie, dépannage 24h/24 et 7j/7 au centre-ville et au Val-de-Fontenay.",
    h1: "Serrurier à Fontenay-sous-Bois (94120) : dépannage 24h/24",
    intro:
      "Voisine de Vincennes et de Montreuil, Fontenay-sous-Bois est desservie jour et nuit par Atelier Bati : logements, copropriétés, commerces.",
    areas: ["Centre-ville", "Val-de-Fontenay", "Les Larris", "Bois de Vincennes"],
    local: [
      "Fontenay-sous-Bois associe un centre ancien, des quartiers pavillonnaires et un pôle d'affaires autour du Val-de-Fontenay (RER A et E). Nous intervenons pour des portes d'immeuble, des maisons, des locaux d'entreprise et des commerces.",
      `Les gestionnaires peuvent nous confier urgences et travaux programmés. ${delai}`,
    ],
    nearby: ["vincennes", "montreuil", "rosny-sous-bois"],
  },
  {
    slug: "vitry-sur-seine",
    published: true,
    type: "ville",
    name: "Vitry-sur-Seine",
    postalCodes: ["94400"],
    seoTitle: "Serrurier Vitry-sur-Seine (94400) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Vitry-sur-Seine (94400) : ouverture de porte, serrure, rideaux métalliques, vitrerie, dépannage 24h/24 et 7j/7, devis avant intervention.",
    h1: "Serrurier à Vitry-sur-Seine (94400) : dépannage 24h/24",
    intro:
      "Atelier Bati intervient à Vitry-sur-Seine pour les logements, copropriétés, commerces et locaux d'activité : ouverture de porte, serrure, vitrerie, fermetures.",
    areas: ["Centre-ville", "Les Ardoines", "Port-à-l'Anglais", "Gare de Vitry"],
    local: [
      "Vitry-sur-Seine réunit des quartiers d'habitation, des zones d'activité et des berges de Seine en pleine transformation. Les besoins vont de la serrure d'appartement aux rideaux métalliques et portes de locaux professionnels.",
      `Syndics et agences peuvent nous confier leurs urgences. ${delai}`,
    ],
    nearby: ["ivry-sur-seine", "maisons-alfort", "val-de-marne-94"],
  },
  {
    slug: "ivry-sur-seine",
    published: true,
    type: "ville",
    name: "Ivry-sur-Seine",
    postalCodes: ["94200"],
    seoTitle: "Serrurier Ivry-sur-Seine (94200) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Ivry-sur-Seine (94200) : ouverture de porte, serrure, vitrerie, dépannage 24h/24 et 7j/7 à Ivry-Port, Ivry-Centre et Petit-Ivry.",
    h1: "Serrurier à Ivry-sur-Seine (94200) : dépannage 24h/24",
    intro:
      "Voisine du 13e arrondissement, Ivry-sur-Seine est desservie de jour comme de nuit : immeubles, commerces, locaux d'activité, appartements.",
    areas: ["Ivry-Port", "Ivry-Centre", "Petit-Ivry", "Mairie d'Ivry", "Ivry Confluences"],
    local: [
      "Ivry-sur-Seine alterne anciens quartiers ouvriers, résidences collectives et nouveaux programmes le long de la Seine (Ivry Confluences). Les portes y sont de générations très différentes : le diagnostic précède toujours le choix du matériel.",
      `Pour les commerces et locaux professionnels, nous intervenons aussi sur les portes vitrées et rideaux. ${delai}`,
    ],
    nearby: ["vitry-sur-seine", "maisons-alfort", "val-de-marne-94"],
  },
  {
    slug: "maisons-alfort",
    published: true,
    type: "ville",
    name: "Maisons-Alfort",
    postalCodes: ["94700"],
    seoTitle: "Serrurier Maisons-Alfort (94700) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier à Maisons-Alfort (94700) : ouverture de porte, serrure, vitrerie, dépannage 24h/24 et 7j/7 à Alfort, au Vert-de-Maisons et aux Juilliottes.",
    h1: "Serrurier à Maisons-Alfort (94700) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne Maisons-Alfort, entre Créteil et Charenton : porte claquée, serrure bloquée, changement de cylindre, vitrerie.",
    areas: ["Alfort", "Vert-de-Maisons", "Les Juilliottes", "Centre-ville", "Mairie"],
    local: [
      "Maisons-Alfort est une ville de petits immeubles et de pavillons, connue pour l'École nationale vétérinaire d'Alfort et pour ses bords de Marne. Les portes y sont très variées, des immeubles collectifs aux maisons anciennes.",
      `Pour les syndics et agences, nous proposons des interventions d'urgence et programmées. ${delai}`,
    ],
    nearby: ["creteil", "ivry-sur-seine", "vitry-sur-seine", "saint-maur-des-fosses"],
  },
  {
    slug: "val-de-marne-94",
    published: true,
    type: "departement",
    name: "Val-de-Marne (94)",
    postalCodes: ["94"],
    seoTitle: "Serrurier Val-de-Marne (94) 24h/24 | Atelier Bati",
    description:
      "Serrurier et vitrier dans le Val-de-Marne (94) : Créteil, Vincennes, Saint-Maur, Champigny, Ivry, Vitry… dépannage 24h/24 et 7j/7, devis avant intervention.",
    h1: "Serrurier dans le Val-de-Marne (94) : dépannage 24h/24",
    intro:
      "Atelier Bati dépanne dans tout le Val-de-Marne, du bois de Vincennes aux bords de Marne et à la Seine : ouverture de porte, serrure, vitrerie et sécurisation.",
    areas: ["Créteil", "Vincennes", "Saint-Maur-des-Fossés", "Champigny-sur-Marne", "Fontenay-sous-Bois", "Maisons-Alfort", "Ivry-sur-Seine", "Vitry-sur-Seine", "Alfortville", "Charenton-le-Pont", "Nogent-sur-Marne"],
    local: [
      `Le Val-de-Marne est voisin de la Seine-Saint-Denis, où se trouve notre local de Neuilly-sur-Marne. Nous couvrons l'ensemble du département, des pavillons des bords de Marne aux copropriétés de Créteil ou d'Ivry. ${delai}`,
      "Pour les syndics et agences immobilières, nous proposons un interlocuteur technique unique, des interventions d'urgence et des travaux programmés sur rendez-vous.",
    ],
    nearby: ["creteil", "vincennes", "ivry-sur-seine"],
  },
];
