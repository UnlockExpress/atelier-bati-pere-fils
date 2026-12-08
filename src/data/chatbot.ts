/**
 * ASSISTANT DE CHAT : base de connaissances (aucune IA : réponses écrites, donc aucune promesse inventée).
 * Prix et délais viennent de pricing.ts / delais.ts. Les données sont servies en JSON (/chatbot-data.json, chargé à l'ouverture).
 *
 * MODIFIER un texte : éditer `say` du nœud (une chaîne = 1 bulle, un tableau = plusieurs bulles).
 * AJOUTER un sujet  : créer un nœud, le relier depuis `options` d'un autre nœud, et (pour la saisie libre) ajouter une ligne dans `chatIntents`.
 * Types de nœuds :
 *   options → boutons de réponse ;  links → liens vers des pages ;  items → mini-liste prix + image ;
 *   end → propose Appeler / WhatsApp / Être rappelé (urgent: true = « Appeler » en premier) ;
 *   ask: "zone" → le prochain message saisi est une commune / un code postal.
 */
import { delais } from "./delais";
import { company } from "./company";
import { fromTTC, fromPrice, euro, nightSurchargePercent, dayHours, reproductionPrices, extraFromPrices, paiement } from "./pricing";

export interface ChatOption { label: string; next: string }
export interface ChatLink { label: string; href: string }
export interface ChatNode {
  say: string | string[];
  options?: ChatOption[];
  links?: ChatLink[];
  end?: boolean;
  urgent?: boolean;
  summary?: string;
  ask?: "zone";
  items?: { label: string; price: string; image: string }[];
}

const ap = (id: string): string => fromTTC(id).replace(/^À/, "à");
const night = `Majoration de ${nightSurchargePercent} % la nuit (hors ${dayHours}), le week-end et les jours fériés.`;
const annonce = "Le prix exact vous est annoncé avant toute intervention.";
const ligne = `Appelez le ${company.telephone} : réponse 24h/24 et 7j/7.`;
const MENU: ChatOption = { label: "↺ Menu principal", next: "start" };

export const chatNodes: Record<string, ChatNode> = {
  /* ───────── Menu ───────── */
  start: {
    say: ["Bonjour 👋 Je suis l'assistant automatique d'Atelier Bati. Je peux répondre à vos questions, vous guider sur le site ou vous mettre en relation avec un humain.", "Que cherchez-vous ?"],
    options: [
      { label: "🚨 J'ai un problème urgent", next: "urgence" },
      { label: "💶 Prix et devis", next: "prix" },
      { label: "🔑 Clés, badges, télécommandes", next: "cles" },
      { label: "🛡️ Sécuriser mon logement", next: "securiser" },
      { label: "🏢 Copropriété, agence, commerce", next: "pro" },
      { label: "📍 Zones, délais, horaires", next: "zones" },
      { label: "🧭 Trouver une page du site", next: "navsite" },
      { label: "✅ Confiance, assurance, arnaques", next: "confiance" },
      { label: "🛠️ Un souci avec le site", next: "soucisite" },
    ],
  },

  /* ───────── Urgence ───────── */
  urgence: {
    say: "Quelle est votre situation ?",
    options: [
      { label: "🚪 Porte claquée / fermée", next: "porte" },
      { label: "🔑 Serrure bloquée / clé cassée", next: "serrure" },
      { label: "🪟 Vitre cassée", next: "vitre" },
      { label: "🔒 Après un cambriolage", next: "effraction" },
      { label: "🏪 Rideau ou volet bloqué", next: "rideau-volet" },
      { label: "⚠️ Quelqu'un est enfermé", next: "danger" },
      MENU,
    ],
  },
  danger: {
    say: ["Si une personne est en danger (enfant, malaise, fumée, gaz), appelez d'abord les secours : le 112 ou le 18.", `Ensuite, appelez-nous pour l'ouverture : ${company.telephone}. Plus la situation est précise, plus vite nous partons.`],
    end: true, urgent: true, summary: "Personne enfermée (urgence)",
  },
  porte: {
    say: "Votre porte est-elle seulement claquée (clé non tournée), fermée à clé, ou blindée ?",
    options: [
      { label: "Claquée (clé non tournée)", next: "porte-claquee" },
      { label: "Fermée à clé / clé perdue", next: "porte-cle" },
      { label: "Porte blindée", next: "porte-blindee" },
    ],
  },
  "porte-claquee": {
    say: [`Une porte claquée s'ouvre en général sans dommage. Ouverture ${ap("porte-claquee")} en journée.`, `${night} ${annonce}`],
    links: [{ label: "Ouverture de porte", href: "/services/ouverture-porte" }],
    end: true, urgent: true, summary: "Porte claquée",
  },
  "porte-cle": {
    say: [`Porte fermée à clé : l'ouverture est un peu plus longue, mais reste possible sans casse dans la plupart des cas. ${ap("porte-claquee")}, selon la serrure.`, `${night} ${annonce}`],
    links: [{ label: "Ouverture de porte", href: "/services/ouverture-porte" }],
    end: true, urgent: true, summary: "Porte fermée à clé / clé perdue",
  },
  "porte-blindee": {
    say: [`Une porte blindée demande plus de soin. Serrure bloquée (porte blindée) ${ap("serrure-bloquee-blindee")}.`, `${night} ${annonce}`],
    end: true, urgent: true, summary: "Porte blindée bloquée ou fermée",
  },
  serrure: {
    say: "Que se passe-t-il exactement ?",
    options: [
      { label: "Clé cassée dans la serrure", next: "serrure-cassee" },
      { label: "La clé force / la serrure bloque", next: "serrure-force" },
      { label: "Je veux changer la serrure ou le cylindre", next: "cylindre" },
    ],
  },
  "serrure-cassee": {
    say: ["On extrait la clé et on vérifie le cylindre ; le remplacer évite que le problème revienne.", `Serrure bloquée ${ap("serrure-bloquee")}. ${night} ${annonce}`],
    links: [{ label: "Serrure bloquée et clé cassée", href: "/services/serrure-bloquee-cle-cassee" }],
    end: true, urgent: true, summary: "Clé cassée dans la serrure",
  },
  "serrure-force": {
    say: ["Ne forcez pas : vous risquez de casser la clé ou le mécanisme. Un peu de lubrifiant sec (graphite) peut parfois aider, mais mieux vaut ne pas insister.", `Dépannage ${ap("serrure-bloquee")}. ${night} ${annonce}`],
    links: [{ label: "Serrure bloquée et clé cassée", href: "/services/serrure-bloquee-cle-cassee" }],
    end: true, urgent: true, summary: "Serrure qui force ou bloque",
  },
  cylindre: {
    say: [`Changement de cylindre standard ${ap("cylindre-standard")}, cylindre haute sécurité A2P ${ap("cylindre-a2p")}.`, `Pour une serrure complète : multipoints 3 points ${ap("multipoints-3")}. ${annonce}`],
    links: [{ label: "Remplacement de cylindre", href: "/services/remplacement-cylindre" }, { label: "Changement de serrure", href: "/services/changement-serrure" }],
    end: true, urgent: false, summary: "Changement de serrure ou de cylindre",
  },
  vitre: {
    say: "Votre logement ou local est-il resté ouvert à cause de la vitre ?",
    options: [
      { label: "Oui, il faut le sécuriser vite", next: "vitre-urgence" },
      { label: "Non, remplacement à planifier", next: "vitre-plan" },
    ],
  },
  "vitre-urgence": {
    say: ["On sécurise d'abord (fermeture provisoire si besoin), puis on remplace le vitrage. Attention aux éclats : ne marchez pas pieds nus et tenez les enfants à l'écart.", `Fermeture provisoire ${ap("fermeture-provisoire")} ; simple vitrage ${ap("simple-vitrage")}. ${night} ${annonce}`],
    links: [{ label: "Vitrerie d'urgence", href: "/services/vitrerie-urgence" }],
    end: true, urgent: true, summary: "Vitre cassée, à sécuriser en urgence",
  },
  "vitre-plan": {
    say: [`Simple vitrage ${ap("simple-vitrage")}, double vitrage ${ap("double-vitrage")}, vitrage de sécurité ${ap("vitrage-securite")}.`, `Un devis précis dépend des dimensions (une photo avec une mesure aide beaucoup). ${annonce}`],
    links: [{ label: "Demander un devis", href: "/pages/devis" }],
    end: true, urgent: false, summary: "Remplacement de vitrage (non urgent)",
  },
  effraction: {
    say: ["Après un cambriolage : ne touchez à rien avant le dépôt de plainte, sauf pour sécuriser. Nous mettons la porte ou la fenêtre en sécurité tout de suite.", `Fermeture provisoire ${ap("fermeture-provisoire")}. Gardez la facture pour votre assurance. ${night}`],
    links: [{ label: "Intervention après effraction", href: "/services/apres-effraction" }],
    end: true, urgent: true, summary: "Après effraction",
  },
  "rideau-volet": {
    say: [`Rideaux métalliques, grilles et volets roulants bloqués : nous dépannons commerces et particuliers. Volets roulants ${euro(extraFromPrices["volets-roulants"])} ou plus selon la panne.`, annonce],
    links: [{ label: "Rideaux et grilles", href: "/services/rideaux-metalliques" }, { label: "Volets roulants", href: "/services/volets-roulants" }],
    end: true, urgent: true, summary: "Rideau métallique ou volet roulant bloqué",
  },

  /* ───────── Prix ───────── */
  prix: {
    say: "Sur quel sujet voulez-vous un prix ?",
    links: [{ label: "Simulateur de prix (3 questions)", href: "/pages/simulateur" }],
    options: [
      { label: "Ouverture de porte", next: "porte-claquee" },
      { label: "Serrure ou cylindre", next: "cylindre" },
      { label: "Blindage, multipoints, A2P", next: "prix-securite" },
      { label: "Vitrage", next: "vitre-plan" },
      { label: "Clés, badges, télécommandes", next: "cles" },
      { label: "Nuit, week-end, jours fériés", next: "prix-nuit" },
      { label: "Comment le prix est fixé", next: "prix-fixe" },
      { label: "Moyens de paiement", next: "paiement" },
      { label: "Devis gratuit", next: "devis" },
      MENU,
    ],
  },
  "prix-securite": {
    say: [`Serrure multipoints 3 points ${ap("multipoints-3")}, 5 points ${ap("multipoints-5")} (fournie et posée). Cornières anti-pince ${ap("cornieres")}. Pack sécurité complet ${ap("pack-securite")}.`, `Blindage de porte (installation) : à partir de ${euro(extraFromPrices["blindage-installation"])}. ${annonce}`],
    links: [{ label: "Blindage de porte", href: "/services/blindage-porte" }, { label: "Serrure multipoints", href: "/services/serrure-multipoints" }, { label: "Tous les tarifs", href: "/pages/tarifs" }],
    end: true, urgent: false, summary: "Prix blindage / multipoints / sécurité",
  },
  "prix-nuit": {
    say: [`Tarif de jour : de ${dayHours}. En dehors (nuit), le week-end et les jours fériés : majoration de ${nightSurchargePercent} %.`, "La majoration vous est indiquée avant intervention, comme le prix total."],
    links: [{ label: "Grille des tarifs", href: "/pages/tarifs" }],
    options: [{ label: "Appeler pour une urgence", next: "humain" }, { label: "Autres tarifs", next: "prix" }],
  },
  paiement: {
    say: [`Vous pouvez régler par ${paiement.long}, une fois l'intervention terminée et validée.`, paiement.acompte, "Une facture détaillée vous est remise. Les paiements en espèces restent plafonnés par la loi : pour un montant élevé, privilégiez la carte ou le virement."],
    links: [{ label: "Conditions de paiement (CGV)", href: "/pages/cgv#paiement" }, { label: "Grille des tarifs", href: "/pages/tarifs" }],
    options: [{ label: "Comment le prix est fixé", next: "prix-fixe" }, { label: "Demander un devis", next: "devis" }, MENU],
  },
  "prix-fixe": {
    say: ["1. Vous décrivez la situation (par téléphone ou WhatsApp, une photo aide).", "2. Nous vous annonçons le prix avant de partir ou avant de commencer.", "3. Tout supplément (matériel, difficulté imprévue) est signalé avant exécution : vous décidez.", `Les prix de la page Tarifs sont des repères « à partir de » ; le montant exact dépend de la serrure et du lieu.`],
    links: [{ label: "Grille des tarifs", href: "/pages/tarifs" }, { label: "Éviter les arnaques", href: "/articles/guide-anti-arnaque-serrurerie-2026" }],
    options: [{ label: "Demander un devis", next: "devis" }, MENU],
  },
  devis: {
    say: [`Le devis est gratuit. Remplissez le formulaire : réponse sous ${delais.reponseDevis} en général. Pour une urgence, l'appel reste le plus rapide.`, "Joignez si possible une photo de la serrure, de la porte ou de la vitre avec une mesure."],
    links: [{ label: "Devis gratuit", href: "/pages/devis" }],
    end: true, urgent: false, summary: "Demande de devis",
  },
  "tarifs-tous": {
    say: `Tous nos prix « à partir de » sont sur la page Tarifs. Exemple : une ouverture de porte démarre à ${euro(fromPrice("porte-claquee"))} TTC en journée.`,
    links: [{ label: "Voir les tarifs", href: "/pages/tarifs" }],
    end: true, urgent: false, summary: "Question sur les tarifs",
  },

  /* ───────── Clés ───────── */
  cles: {
    say: "Reproduction en atelier, tarifs à partir de :",
    items: reproductionPrices.map((p) => ({ label: p.label, price: `dès ${euro(p.from)}`, image: p.image })),
    options: [
      { label: "J'ai perdu ma clé", next: "cle-perdue" },
      { label: "Clé brevetée / carte propriétaire", next: "cle-brevetee" },
      { label: "Clé de voiture", next: "cle-voiture" },
      { label: "Badge d'immeuble", next: "cle-badge" },
      { label: "Télécommande portail", next: "cle-telecommande" },
      MENU,
    ],
  },
  "cle-perdue": {
    say: ["Clé perdue : si elle peut être trouvée par quelqu'un qui connaît votre adresse, le plus sûr est de changer le cylindre.", `Changement de cylindre standard ${ap("cylindre-standard")}. Pour un double d'une clé qu'il vous reste, voir la reproduction.`],
    links: [{ label: "Remplacement de cylindre", href: "/services/remplacement-cylindre" }, { label: "Reproduction de clés", href: "/services/reproduction-cles" }],
    end: true, urgent: false, summary: "Clé perdue : changement de cylindre",
  },
  "cle-brevetee": {
    say: ["Une clé brevetée est protégée : la copie demande la carte propriétaire (ou une commande auprès du fabricant). Sans carte, nous vous disons ce qui est possible.", `Clés brevetées à partir de ${euro(reproductionPrices.find((p) => p.id === "cle-brevetee")!.from)}.`],
    links: [{ label: "Reproduction de clés", href: "/services/reproduction-cles" }],
    end: true, urgent: false, summary: "Clé brevetée",
  },
  "cle-voiture": {
    say: [`Clé de voiture avec transpondeur à partir de ${euro(reproductionPrices.find((p) => p.id === "cle-voiture-transpondeur")!.from)} ; avec télécommande à partir de ${euro(reproductionPrices.find((p) => p.id === "cle-voiture-telecommande")!.from)}.`, "Indiquez la marque, le modèle et l'année : certaines clés demandent une programmation sur le véhicule."],
    links: [{ label: "Reproduction de clés", href: "/services/reproduction-cles" }],
    end: true, urgent: false, summary: "Clé de voiture",
  },
  "cle-badge": {
    say: [`Badge d'immeuble copié en atelier à partir de ${euro(reproductionPrices.find((p) => p.id === "badge")!.from)}. Selon le système (Vigik, autre), certains badges demandent l'accord du syndic.`, "Pour plusieurs badges ou un contrôle d'accès complet : voir la page dédiée."],
    links: [{ label: "Contrôle d'accès et badges", href: "/services/controle-acces-badges" }, { label: "Reproduction de clés", href: "/services/reproduction-cles" }],
    end: true, urgent: false, summary: "Badge d'immeuble",
  },
  "cle-telecommande": {
    say: `Télécommande de portail à partir de ${euro(reproductionPrices.find((p) => p.id === "telecommande-portail")!.from)}. Apportez l'original ou envoyez une photo (marque, modèle) pour confirmer la compatibilité.`,
    links: [{ label: "Reproduction de clés", href: "/services/reproduction-cles" }],
    end: true, urgent: false, summary: "Télécommande de portail",
  },

  /* ───────── Sécuriser ───────── */
  securiser: {
    say: "Que voulez-vous améliorer ?",
    options: [
      { label: "Ma porte d'entrée (blindage)", next: "securiser-porte" },
      { label: "Serrure multipoints", next: "prix-securite" },
      { label: "C'est quoi l'A2P ?", next: "a2p" },
      { label: "Mon assurance l'exige", next: "a2p" },
      { label: "Protéger contre le pied-de-biche", next: "anti-pince" },
      MENU,
    ],
  },
  "securiser-porte": {
    say: ["Deux options : blinder votre porte existante (plus économique) ou la remplacer par une porte blindée (plus résistante). Une visite permet de choisir.", `Blindage (installation) à partir de ${euro(extraFromPrices["blindage-installation"])}.`],
    links: [{ label: "Blindage de porte", href: "/services/blindage-porte" }, { label: "Porte palière", href: "/services/porte-palliere" }],
    end: true, urgent: false, summary: "Sécurisation de porte d'entrée",
  },
  a2p: {
    say: ["A2P est une certification de résistance à l'effraction pour les cylindres, serrures et blindages : 1 étoile (environ 5 min), 2 étoiles (environ 10 min), 3 étoiles (environ 15 min).", `Beaucoup d'assureurs demandent du A2P : vérifiez votre contrat. Cylindre A2P ${ap("cylindre-a2p")}. Nous vous remettons une facture détaillée avec les références.`],
    links: [{ label: "Certifications et assurances", href: "/pages/certifications-assurances" }, { label: "Lexique", href: "/pages/lexique#t-a2p-certification" }],
    end: true, urgent: false, summary: "Produit certifié A2P",
  },
  "anti-pince": {
    say: `Les cornières anti-pince protègent le chant de la porte contre l'écartement au pied-de-biche. Prix ${ap("cornieres")}, souvent associées à un cylindre de sécurité.`,
    links: [{ label: "Cornières anti-pince", href: "/services/cornieres-anti-pince" }],
    end: true, urgent: false, summary: "Cornières anti-pince",
  },

  /* ───────── Pros ───────── */
  pro: {
    say: "Vous êtes…",
    options: [
      { label: "Syndic ou conseil syndical", next: "syndic" },
      { label: "Agence immobilière", next: "agence" },
      { label: "Commerçant / local pro", next: "commerce" },
      { label: "Organigramme de clés", next: "organigramme" },
      MENU,
    ],
  },
  syndic: {
    say: ["Nous travaillons avec des syndics, gestionnaires et conseils syndicaux : dépannage 24h/24, cylindres, badges, vitrerie, devis pour assemblée générale.", "Vous pouvez télécharger notre plaquette PDF et envoyer une demande de partenariat."],
    links: [{ label: "Plaquette et partenariat", href: "/pages/coproprietes" }, { label: "Syndics et copropriétés", href: "/services/syndics-copropriete" }],
    end: true, urgent: false, summary: "Syndic / copropriété",
  },
  agence: {
    say: "Changement de locataire, serrures à remplacer, clés à dupliquer, dépannages : nous intervenons pour les agences et gestionnaires.",
    links: [{ label: "Agences immobilières", href: "/services/agences-immobilieres" }],
    end: true, urgent: false, summary: "Agence immobilière",
  },
  commerce: {
    say: "Rideaux métalliques, grilles, serrures de local, vitrines : dépannage et pose. Dites-nous si votre commerce est actuellement ouvert à tous vents, c'est une urgence.",
    links: [{ label: "Rideaux et grilles", href: "/services/rideaux-metalliques" }, { label: "Métallerie", href: "/services/metallerie-soudure" }],
    end: true, urgent: false, summary: "Commerce / local professionnel",
  },
  organigramme: {
    say: "Un organigramme de clés permet qu'une clé « passe-partout » ouvre plusieurs portes, alors que chaque clé particulière n'ouvre que la sienne. Très utile en copropriété et en entreprise.",
    links: [{ label: "Lexique : organigramme", href: "/pages/lexique#t-organigramme-de-cles" }, { label: "Syndics et copropriétés", href: "/pages/coproprietes" }],
    end: true, urgent: false, summary: "Organigramme de clés",
  },

  /* ───────── Zones, délais, horaires ───────── */
  zones: {
    say: "Que voulez-vous savoir ?",
    options: [
      { label: "Intervenez-vous dans ma ville ?", next: "zone-ask" },
      { label: "Délai d'arrivée", next: "delai" },
      { label: "Horaires", next: "horaires" },
      { label: "Départements couverts", next: "departements" },
      MENU,
    ],
  },
  "zone-ask": { say: "Tapez le nom de votre commune ou votre code postal (ex. « Montreuil », « Paris 15 », « 93100 »).", ask: "zone" },
  delai: {
    say: [`En urgence, l'arrivée est généralement de ${delais.arriveeUrgence}, selon le secteur, la circulation et le nombre de demandes en cours.`, `${delais.mentionEstimatif}`],
    options: [{ label: "Vérifier ma ville", next: "zone-ask" }, { label: "Appeler maintenant", next: "humain" }],
  },
  horaires: {
    say: "Nous sommes joignables 24h/24 et 7j/7, jours fériés compris, pour les urgences. Pour un devis, un rendez-vous ou une question, le formulaire est traité sous " + delais.reponseDevis + ".",
    links: [{ label: "Nous contacter", href: "/pages/contact" }],
    options: [{ label: "Appeler maintenant", next: "humain" }, MENU],
  },
  departements: {
    say: "Paris (75), Hauts-de-Seine (92), Seine-Saint-Denis (93), Val-de-Marne (94), Yvelines (78) et Val-d'Oise (95).",
    links: [{ label: "Toutes les zones", href: "/pages/intervention" }],
    options: [{ label: "Vérifier ma ville", next: "zone-ask" }, MENU],
  },

  /* ───────── Navigation dans le site ───────── */
  navsite: {
    say: "Quelle page cherchez-vous ?",
    options: [
      { label: "Tarifs", next: "nav-tarifs" }, { label: "Devis", next: "nav-devis" }, { label: "Avis clients", next: "nav-avis" },
      { label: "Services", next: "nav-services" }, { label: "Zones d'intervention", next: "nav-zones" }, { label: "Contact", next: "nav-contact" },
      { label: "Blog / FAQ / Lexique", next: "nav-ressources" }, { label: "Galerie", next: "nav-galerie" }, { label: "Marques", next: "nav-marques" },
      { label: "Plaquette syndics", next: "nav-plaquette" }, { label: "Mentions légales / CGV", next: "nav-legal" }, { label: "Plan du site", next: "nav-plan" },
      MENU,
    ],
  },
  "nav-tarifs": { say: "Les tarifs sont dans le menu « Tarifs et devis » → Grille des tarifs.", links: [{ label: "Ouvrir les tarifs", href: "/pages/tarifs" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-devis": { say: "Le formulaire de devis est dans « Tarifs et devis » → Devis gratuit.", links: [{ label: "Ouvrir le devis", href: "/pages/devis" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-avis": { say: "Les avis clients (notes Google) sont dans « L'entreprise » → Avis clients.", links: [{ label: "Voir les avis", href: "/pages/avis-clients" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-services": { say: "Tous nos services sont regroupés dans le menu « Services » : urgence, sécurisation, clés et métallerie.", links: [{ label: "Tous les services", href: "/pages/services" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-zones": { say: "Les villes et départements couverts sont dans le menu « Zones ». Je peux aussi vérifier votre commune ici.", links: [{ label: "Zones d'intervention", href: "/pages/intervention" }], options: [{ label: "Vérifier ma ville", next: "zone-ask" }, MENU] },
  "nav-contact": { say: "La page Contact (téléphone, WhatsApp, e-mail, formulaire) est dans « L'entreprise » → Nous contacter.", links: [{ label: "Page contact", href: "/pages/contact" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-ressources": { say: "Blog, questions fréquentes et lexique technique sont dans le menu « Ressources ».", links: [{ label: "Blog", href: "/pages/blog" }, { label: "FAQ", href: "/pages/faq" }, { label: "Lexique", href: "/pages/lexique" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-galerie": { say: "La galerie de réalisations est dans « Ressources » → Galerie.", links: [{ label: "Galerie", href: "/pages/galerie" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-marques": { say: "Les marques (Vachette, Picard, Fichet, ABUS…) sont dans « Ressources » → Marques de serrures.", links: [{ label: "Marques", href: "/pages/marques" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-plaquette": { say: "La plaquette PDF pour syndics se télécharge sur la page Syndics et copropriétés, avec le formulaire de partenariat.", links: [{ label: "Plaquette et partenariat", href: "/pages/coproprietes#plaquette" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-legal": { say: "Mentions légales, CGV et confidentialité sont en bas de chaque page (pied de page).", links: [{ label: "Mentions légales", href: "/pages/mention" }, { label: "CGV", href: "/pages/cgv" }, { label: "Confidentialité", href: "/pages/confidentialite" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },
  "nav-plan": { say: "Le plan du site liste toutes les pages, services, zones, marques et articles.", links: [{ label: "Plan du site", href: "/pages/plan-du-site" }], options: [{ label: "Voir une autre page", next: "navsite" }, MENU] },

  /* ───────── Confiance ───────── */
  confiance: {
    say: "Sur quel point voulez-vous être rassuré ?",
    options: [
      { label: "Assurance et certifications", next: "assurance" },
      { label: "Éviter les arnaques", next: "arnaque" },
      { label: "Avis des clients", next: "nav-avis" },
      { label: "Garantie", next: "garantie" },
      { label: "Qui êtes-vous ?", next: "qui" },
      MENU,
    ],
  },
  assurance: {
    say: ["Nous sommes assurés en responsabilité civile professionnelle et décennale ; l'attestation est transmise sur demande.", "Nous ne revendiquons aucun agrément fabricant : nous posons leurs produits (A2P disponibles)."],
    links: [{ label: "Certifications et assurances", href: "/pages/certifications-assurances" }],
    options: [{ label: "Demander une attestation", next: "humain" }, MENU],
  },
  arnaque: {
    say: ["Les bons réflexes : prix annoncé avant l'intervention, devis ou facture détaillés, pas de supplément non expliqué, entreprise identifiable (SIREN, adresse).", "Méfiez-vous d'un prix « à partir de 29 € » qui explose sur place."],
    links: [{ label: "Guide anti-arnaque", href: "/articles/guide-anti-arnaque-serrurerie-2026" }, { label: "Combien coûte un serrurier ?", href: "/articles/combien-coute-serrurier" }],
    options: [MENU],
  },
  garantie: {
    say: "Les garanties sont précisées sur votre devis et dans nos conditions générales de vente. Conservez votre facture.",
    links: [{ label: "CGV", href: "/pages/cgv" }, { label: "Certifications et assurances", href: "/pages/certifications-assurances" }],
    options: [MENU],
  },
  qui: {
    say: `${company.nom} est une entreprise de serrurerie, vitrerie et métallerie en Île-de-France, avec un atelier pour la reproduction de clés et de badges.`,
    links: [{ label: "Notre entreprise", href: "/pages/entreprise" }, { label: "Nous contacter", href: "/pages/contact" }],
    options: [MENU],
  },

  /* ───────── Soucis avec le site ───────── */
  soucisite: {
    say: "Quel souci rencontrez-vous ?",
    options: [
      { label: "Le formulaire ne part pas", next: "site-formulaire" },
      { label: "Je n'ai pas eu de réponse", next: "site-reponse" },
      { label: "La fenêtre d'annonce me gêne", next: "site-annonce" },
      { label: "Cookies et confidentialité", next: "site-cookies" },
      { label: "Le bouton « Appeler » ne marche pas", next: "site-appel" },
      { label: "Page ou images qui ne s'affichent pas", next: "site-affichage" },
      { label: "Page introuvable / lien cassé", next: "site-lien" },
      MENU,
    ],
  },
  "site-formulaire": {
    say: ["Vérifiez que tous les champs marqués d'une étoile sont remplis, que le numéro de téléphone est valide et la case de consentement cochée.", "Si l'envoi échoue : désactivez un bloqueur de publicités ou de contenus pour ce site, puis réessayez.", "En dernier recours, écrivez-nous sur WhatsApp ou appelez-nous : la demande sera prise directement."],
    end: true, urgent: false, summary: "Souci : formulaire du site",
  },
  "site-reponse": {
    say: [`Les demandes de devis reçoivent une réponse sous ${delais.reponseDevis} en général. Vérifiez aussi vos courriers indésirables (spam).`, "Si votre demande est urgente ou si vous n'avez rien reçu, appelez-nous ou laissez votre numéro ici : nous vous rappelons."],
    end: true, urgent: false, summary: "Souci : pas de réponse à ma demande",
  },
  "site-annonce": {
    say: "La fenêtre d'annonce se ferme avec la croix, la touche Échap ou un clic en dehors. Elle ne s'affiche en principe qu'une fois par visite. Si elle revient, rechargez la page ou dites-nous sur quelle page.",
    options: [{ label: "Signaler un problème", next: "humain" }, MENU],
  },
  "site-cookies": {
    say: "Vous pouvez modifier votre choix à tout moment avec le lien « Cookies » en bas de chaque page. Ce site n'utilise aucun cookie publicitaire sans votre accord ; l'assistant, lui, ne dépose aucun cookie.",
    links: [{ label: "Politique de confidentialité", href: "/pages/confidentialite" }],
    options: [MENU],
  },
  "site-appel": {
    say: [`Sur ordinateur, un lien « Appeler » ne compose pas toujours le numéro. Composez ${company.telephone} depuis votre téléphone, ou utilisez WhatsApp.`, "Sur mobile, vérifiez que l'application Téléphone est autorisée à s'ouvrir depuis votre navigateur."],
    end: true, urgent: true, summary: "Souci : bouton appeler",
  },
  "site-affichage": {
    say: ["Rechargez la page (Ctrl+F5 sur ordinateur) pour vider le cache. Essayez aussi un autre navigateur à jour.", "Si le problème persiste, indiquez la page et votre appareil : nous corrigerons."],
    end: true, urgent: false, summary: "Souci : affichage du site",
  },
  "site-lien": {
    say: "Les anciennes adresses du site sont redirigées, mais si une page est introuvable, cherchez-la dans le plan du site ou décrivez ce que vous cherchez ici, je trouverai la bonne page.",
    links: [{ label: "Plan du site", href: "/pages/plan-du-site" }],
    options: [{ label: "Trouver une page", next: "navsite" }, MENU],
  },

  /* ───────── Divers ───────── */
  inconnu: {
    say: "Je n'ai pas bien compris. Choisissez un sujet ci-dessous, ou parlez directement à quelqu'un.",
    options: [
      { label: "🚨 Urgence", next: "urgence" }, { label: "💶 Prix et devis", next: "prix" }, { label: "🧭 Trouver une page", next: "navsite" },
      { label: "Parler à quelqu'un", next: "humain" }, MENU,
    ],
  },
  humain: {
    say: "Pas de problème : un humain vous répond. " + ligne,
    end: true, urgent: true, summary: "Demande de contact",
  },
  merci: { say: ["Avec plaisir 🙂", "Autre chose ?"], options: [MENU, { label: "Non, c'est tout", next: "fin" }] },
  fin: { say: "Merci de votre visite. N'hésitez pas à revenir si besoin.", options: [MENU] },
};

/**
 * Saisie libre : chaque ligne = un sujet. `mots` : débuts de mots (sans accents, minuscules) ;
 * une expression de plusieurs mots compte double. `w` : poids du sujet (par défaut 1).
 */
export const chatIntents: { mots: string[]; next: string; w?: number }[] = [
  { mots: ["claque", "porte claquee", "enferme dehors", "jai laisse mes cles", "oublie mes cles", "ouvrir ma porte", "ouverture de porte", "ouvrir porte"], next: "porte-claquee", w: 1.5 },
  { mots: ["perdu mes cles", "perdu ma cle", "cle perdue", "cles volees", "vol de cle"], next: "cle-perdue", w: 2 },
  { mots: ["porte fermee a cle", "ferme a cle", "porte verrouillee"], next: "porte-cle", w: 1.5 },
  { mots: ["porte blindee", "blindee bloquee"], next: "porte-blindee" },
  { mots: ["cle cassee", "cassee dans", "cle bloquee", "cle coincee"], next: "serrure-cassee", w: 2 },
  { mots: ["serrure bloquee", "bloque", "serrure force", "grippe", "coince", "ne tourne pas", "tourne plus"], next: "serrure-force" },
  { mots: ["cylindre", "barillet", "changer la serrure", "changer serrure", "changement de serrure", "remplacer la serrure"], next: "cylindre", w: 1.5 },
  { mots: ["vitre", "vitrage", "verre", "carreau", "baie vitree", "fenetre cassee", "vitrier"], next: "vitre" },
  { mots: ["double vitrage", "remplacer vitre", "remplacement vitrage"], next: "vitre-plan", w: 1.5 },
  { mots: ["cambriol", "effraction", "voleur", "tentative de vol", "porte forcee", "on ma vole"], next: "effraction", w: 2 },
  { mots: ["rideau metallique", "rideau", "grille", "volet", "volet roulant", "store"], next: "rideau-volet" },
  { mots: ["quelqu un est enferme", "enfant enferme", "bebe enferme", "personne enfermee", "enferme a l interieur", "malaise", "pompier", "danger", "gaz"], next: "danger", w: 2 },
  { mots: ["prix", "tarif", "combien", "cout", "coute", "cher", "budget"], next: "prix" },
  { mots: ["nuit", "week end", "weekend", "ferie", "dimanche", "majoration"], next: "prix-nuit", w: 1.2 },
  { mots: ["paiement", "payer", "paye", "reglement", "regler", "carte bancaire", "carte bleue", "cb", "espece", "especes", "virement", "cheque", "acompte", "facture"], next: "paiement", w: 1.6 },
  { mots: ["comment est fixe", "supplement", "mauvaise surprise", "prix annonce"], next: "prix-fixe", w: 1.2 },
  { mots: ["devis", "estimation", "rendez vous", "rdv"], next: "devis", w: 1.3 },
  { mots: ["multipoint", "blindage", "renforcer ma porte", "porte palliere", "securiser"], next: "securiser-porte" },
  { mots: ["a2p", "assureur exige", "assurance exige", "etoile"], next: "a2p", w: 1.5 },
  { mots: ["pince", "pied de biche", "corniere", "anti pince"], next: "anti-pince", w: 1.5 },
  { mots: ["double de cle", "copie de cle", "reproduction", "dupliquer", "doubler une cle", "copier une cle", "faire une copie"], next: "cles", w: 1.5 },
  { mots: ["brevet", "carte proprietaire", "cle de surete"], next: "cle-brevetee", w: 1.5 },
  { mots: ["voiture", "auto", "transpondeur", "cle de voiture", "cle auto", "antidemarrage"], next: "cle-voiture", w: 1.4 },
  { mots: ["badge", "vigik", "interphone", "controle d acces"], next: "cle-badge", w: 1.3 },
  { mots: ["telecommande", "portail", "garage", "barriere"], next: "cle-telecommande" },
  { mots: ["syndic", "copropriete", "conseil syndical", "gestionnaire", "immeuble", "partenariat"], next: "syndic", w: 1.4 },
  { mots: ["agence", "locataire", "changement de locataire", "bailleur", "proprietaire"], next: "agence" },
  { mots: ["commerce", "boutique", "magasin", "local commercial", "restaurant"], next: "commerce" },
  { mots: ["organigramme", "passe general", "passe partout"], next: "organigramme", w: 1.5 },
  { mots: ["delai", "combien de temps", "arrivee", "vous arrivez", "quand", "rapidement"], next: "delai" },
  { mots: ["horaire", "ouvert", "ouvrez vous", "24h", "disponible"], next: "horaires", w: 1.6 },
  { mots: ["departement", "secteur", "zone"], next: "departements" },
  { mots: ["assurance", "decennale", "attestation", "certification", "agree"], next: "assurance", w: 1.3 },
  { mots: ["arnaque", "escroc", "confiance", "fiable", "serieux"], next: "arnaque", w: 1.4 },
  { mots: ["garantie", "sav", "apres vente"], next: "garantie" },
  { mots: ["qui etes vous", "entreprise", "pere et fils", "a propos"], next: "qui" },
  { mots: ["avis", "temoignage", "note google", "etoiles google"], next: "nav-avis", w: 1.2 },
  { mots: ["formulaire", "envoyer", "ne part pas", "bug", "erreur", "ne marche pas", "marche pas"], next: "site-formulaire", w: 0.9 },
  { mots: ["pas de reponse", "pas eu de reponse", "personne ne repond", "aucune reponse", "pas de rappel"], next: "site-reponse", w: 1.6 },
  { mots: ["popup", "pop up", "annonce", "fenetre qui s ouvre", "publicite"], next: "site-annonce", w: 1.2 },
  { mots: ["cookie", "rgpd", "donnees personnelles", "vie privee"], next: "site-cookies", w: 1.4 },
  { mots: ["bouton appeler", "ne peux pas appeler", "numero ne marche pas", "telephone ne marche pas"], next: "site-appel", w: 1.6 },
  { mots: ["affiche mal", "image", "lent", "ne charge pas", "page blanche", "mobile"], next: "site-affichage", w: 0.9 },
  { mots: ["introuvable", "404", "lien casse", "page n existe pas"], next: "site-lien", w: 1.6 },
  { mots: ["ou trouver", "je ne trouve pas", "comment aller", "page du site", "menu"], next: "navsite", w: 0.5 },
  { mots: ["tarifs page", "page tarifs"], next: "nav-tarifs", w: 1.5 },
  { mots: ["galerie", "realisation", "photos"], next: "nav-galerie" },
  { mots: ["plaquette", "telecharger", "brochure", "pdf"], next: "nav-plaquette", w: 2 },
  { mots: ["marque", "vachette", "picard", "fichet", "abus", "iseo", "dormakaba", "heracles", "valente"], next: "nav-marques", w: 1.2 },
  { mots: ["blog", "article", "conseil", "faq", "question"], next: "nav-ressources", w: 0.8 },
  { mots: ["contact", "joindre", "telephone", "whatsapp", "email", "mail"], next: "nav-contact", w: 0.9 },
  { mots: ["urgent", "urgence", "au secours", "vite", "maintenant", "humain", "parler a quelqu un", "appelez moi", "rappel"], next: "humain", w: 1.1 },
  { mots: ["merci", "super", "parfait", "ok merci"], next: "merci", w: 2 },
  { mots: ["bonjour", "salut", "bonsoir", "hello"], next: "start", w: 0.6 },
];

export const chatConfig = {
  nom: company.nom,
  tel: company.telephone,
  telLien: company.telephoneLien,
  whatsapp: company.whatsapp,
  arrivee: delais.arriveeUrgence,
  rappelInfo: "Nous vous rappelons dès que possible. En urgence, l'appel reste le plus rapide.",
};

/** Libellés des boutons quand la saisie libre hésite entre deux sujets. */
export const chatLabels: Record<string, string> = {
  "porte-claquee": "Porte claquée", "porte-cle": "Porte fermée à clé", "porte-blindee": "Porte blindée", "serrure-cassee": "Clé cassée", "serrure-force": "Serrure bloquée",
  cylindre: "Changer serrure / cylindre", vitre: "Vitre cassée", "vitre-plan": "Remplacer un vitrage", effraction: "Après un cambriolage", "rideau-volet": "Rideau ou volet bloqué",
  prix: "Prix et tarifs", "prix-nuit": "Majoration nuit / week-end", "prix-fixe": "Comment le prix est fixé", "prix-securite": "Prix blindage / multipoints", devis: "Devis gratuit",
  cles: "Clés, badges, télécommandes", "cle-perdue": "Clé perdue", "cle-brevetee": "Clé brevetée", "cle-voiture": "Clé de voiture", "cle-badge": "Badge d'immeuble", "cle-telecommande": "Télécommande",
  "securiser-porte": "Sécuriser ma porte", a2p: "Certification A2P", "anti-pince": "Cornières anti-pince", syndic: "Syndic / copropriété", agence: "Agence immobilière", commerce: "Commerce / local",
  organigramme: "Organigramme de clés", delai: "Délai d'arrivée", horaires: "Horaires", departements: "Départements couverts", assurance: "Assurance", arnaque: "Éviter les arnaques", garantie: "Garantie",
  danger: "Quelqu'un est enfermé", "nav-plaquette": "Plaquette syndics", "nav-avis": "Avis clients", "nav-marques": "Marques", "nav-galerie": "Galerie", "nav-contact": "Contact",
};
