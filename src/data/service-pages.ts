/**
 * PAGES SERVICE (une page par prestation : /services/<slug>).
 * AJOUTER : copier un bloc, `slug` unique, remplir tous les champs, `published: true`.
 * Les prix viennent de src/data/pricing.ts (ids de `priceGrid`) : ne jamais les écrire en dur ici.
 * Un texte propre à chaque page est indispensable (Google pénalise les pages quasi identiques).
 */
import { fromPrice, euro, nightSurchargePercent } from "./pricing";
import { extraServicePages } from "./service-pages-extra";

export interface Step {
  title: string;
  text: string;
}
export interface Faq {
  q: string;
  a: string;
}
export interface ServicePage {
  slug: string;
  published: boolean;
  /** Nom court (fil d'Ariane, liens) */
  name: string;
  /** <title> ≤ 62 caractères */
  seoTitle: string;
  /** meta description 130–160 caractères */
  description: string;
  h1: string;
  intro: string;
  /** Lignes de la grille tarifaire (ids de priceGrid) affichées dans le tableau ; [] = « sur devis » */
  priceIds: string[];
  /** true = affiche le tableau « reproduction en atelier » (reproductionPrices de pricing.ts) à la place de la grille */
  reproductionTable?: boolean;
  /** Prix « à partir de » affiché en en-tête (id de pricing.ts) */
  fromId?: string;
  /** Titre de la liste « cas » (défaut : « Dans quels cas nous appeler ») */
  problemsTitle?: string;
  problems: string[];
  /** Titre des étapes (défaut : « Comment se déroule l'intervention ») */
  stepsTitle?: string;
  steps: Step[];
  /** Points forts (liste courte) affichés dans « Pourquoi nous confier… » */
  highlightsTitle?: string;
  highlights?: string[];
  /** Paragraphe libre « à savoir » (texte brut) */
  good?: string;
  faq: Faq[];
  /** slugs d'autres pages service à proposer en fin de page */
  related: string[];
}

const baseServicePages: ServicePage[] = [
  {
    slug: "ouverture-porte",
    published: true,
    name: "Ouverture de porte",
    seoTitle: "Ouverture de porte Paris & IDF 24h/24 | Atelier Bati",
    description:
      "Porte claquée, fermée à clé ou serrure bloquée à Paris et en Île-de-France : ouverture sans casse privilégiée, devis avant intervention, 24h/24 et 7j/7.",
    h1: "Ouverture de porte à Paris et en Île-de-France",
    intro:
      "Porte claquée, clé perdue ou cassée, serrure bloquée : nous intervenons 24h/24 et 7j/7 pour rouvrir votre porte en privilégiant l'ouverture sans détérioration. Le prix vous est annoncé et un devis vous est remis avant toute intervention.",
    priceIds: ["porte-claquee", "serrure-bloquee", "serrure-bloquee-blindee"],
    fromId: "porte-claquee",
    problems: [
      "Porte claquée derrière vous",
      "Porte fermée à clé, clé perdue, volée ou oubliée à l'intérieur",
      "Clé cassée dans la serrure",
      "Serrure bloquée ou défaillante",
      "Porte blindée qui ne s'ouvre plus",
    ],
    steps: [
      { title: "Votre appel", text: "Nous identifions le problème : adresse, type de porte, urgence et coordonnées." },
      { title: "Évaluation et déplacement", text: "Le délai d'arrivée est annoncé lors de l'appel. En urgence, il est généralement de 30 minutes à 1 heure selon la localisation et la circulation." },
      { title: "Diagnostic sur place", text: "Le technicien examine la porte et la serrure pour choisir la méthode la moins destructive." },
      { title: "Ouverture", text: "Nous privilégions l'ouverture sans casse. Si un cylindre ou une serrure doit être remplacé, vous en êtes informé et c'est indiqué sur le devis." },
      { title: "Contrôle et facture", text: "Nous vérifions que la porte s'ouvre et se ferme correctement, puis une facture vous est remise." },
    ],
    good: `Avant toute ouverture, le technicien vous demande de justifier de votre identité et de votre droit d'occuper les lieux (pièce d'identité, justificatif de domicile, bail ou titre de propriété). Les interventions de nuit (20h–8h), de week-end et de jours fériés sont majorées de ${nightSurchargePercent} %.`,
    faq: [
      {
        q: "Peut-on ouvrir ma porte sans la casser ?",
        a: "Dans la majorité des cas d'une porte claquée, oui : c'est la méthode que nous privilégions. Si la porte est verrouillée à clé ou blindée, le technicien évalue sur place et vous informe avant de procéder à un perçage ou à un remplacement.",
      },
      {
        q: "Combien coûte l'ouverture d'une porte ?",
        a: `Une ouverture de porte claquée démarre à ${euro(fromPrice("porte-claquee"))} TTC en journée. Le tarif exact dépend du type de porte et de serrure ; il vous est annoncé avant l'intervention et confirmé par un devis.`,
      },
      {
        q: "Quels justificatifs dois-je présenter ?",
        a: "Une pièce d'identité et un document prouvant que vous occupez les lieux (justificatif de domicile, bail ou titre de propriété). Sans justificatif, le technicien peut refuser d'intervenir.",
      },
      {
        q: "Intervenez-vous la nuit et le week-end ?",
        a: `Oui, 24h/24 et 7j/7, jours fériés compris. Une majoration de ${nightSurchargePercent} % s'applique la nuit (20h–8h), le week-end et les jours fériés.`,
      },
    ],
    related: ["changement-serrure", "blindage-porte"],
  },
  {
    slug: "changement-serrure",
    published: true,
    name: "Changement de serrure",
    seoTitle: "Changement de serrure et cylindre Paris | Atelier Bati",
    description:
      "Remplacement de cylindre, serrure multipoints ou serrure haute sécurité A2P à Paris et en Île-de-France : fourniture et pose, devis gratuit avant intervention.",
    h1: "Changement de serrure et de cylindre à Paris et en Île-de-France",
    intro:
      "Après une perte de clés, une effraction ou simplement pour renforcer la sécurité de votre porte, nous remplaçons votre cylindre ou votre serrure et nous fournissons le matériel adapté à votre porte. Le devis est remis avant l'intervention.",
    priceIds: ["cylindre-standard", "cylindre-a2p", "multipoints-3", "multipoints-5", "reparation-serrure"],
    fromId: "cylindre-standard",
    problems: [
      "Clés perdues ou volées",
      "Serrure usée, grippée ou qui force",
      "Après une effraction ou une tentative",
      "Emménagement ou départ d'un locataire",
      "Besoin d'un niveau de sécurité supérieur (cylindre A2P, multipoints)",
    ],
    steps: [
      { title: "Diagnostic", text: "Nous examinons la porte, la serrure existante et ses points de fermeture." },
      { title: "Choix de la solution", text: "Réparer lorsque c'est pertinent, remplacer lorsque le matériel est trop ancien ou endommagé : nous vous expliquons les options et leur coût." },
      { title: "Devis", text: "Le devis détaille le matériel fourni, la pose et le prix total TTC. Les travaux commencent après votre accord." },
      { title: "Pose", text: "Fourniture et pose du cylindre ou de la serrure, réglage de la porte et remise des clés." },
      { title: "Contrôle", text: "Ouverture, fermeture, verrouillage et fonctionnement du cylindre sont vérifiés avant de partir." },
    ],
    good: "Nous travaillons avec les marques courantes du secteur, notamment Heracles, Vachette, Picard, Fichet, ABUS, ISEO, dormakaba et Valente, selon le niveau de sécurité recherché, la configuration de la porte et votre budget. Les cylindres haute sécurité A2P sont proposés lorsque votre assurance l'exige.",
    faq: [
      {
        q: "Faut-il changer toute la serrure ou seulement le cylindre ?",
        a: "Souvent le cylindre suffit : il est moins cher et rapide à poser. Si la serrure est elle-même abîmée, ancienne ou ne répond plus au niveau de sécurité voulu, son remplacement est préférable. Nous vous conseillons après diagnostic.",
      },
      {
        q: "Combien coûte un changement de serrure ?",
        a: `Un remplacement de cylindre standard démarre à ${euro(fromPrice("cylindre-standard"))} TTC en journée. Une serrure multipoints 3 points fournie et posée démarre à ${euro(fromPrice("multipoints-3"))} TTC. Le tarif exact est confirmé par un devis avant intervention.`,
      },
      {
        q: "Un cylindre A2P est-il obligatoire pour mon assurance ?",
        a: "Cela dépend de votre contrat : certains assureurs exigent un niveau de protection minimal. Vérifiez vos conditions ; nous pouvons poser un cylindre certifié A2P et vous remettre une facture détaillée.",
      },
    ],
    related: ["ouverture-porte", "blindage-porte"],
  },
  {
    slug: "blindage-porte",
    published: true,
    name: "Blindage de porte",
    seoTitle: "Blindage de porte et porte blindée A2P Paris | Atelier Bati",
    description:
      "Blindage de porte existante ou installation de porte blindée A2P à Paris et en Île-de-France : cornières anti-pince, serrure multipoints, devis gratuit sur mesure.",
    h1: "Blindage de porte et porte blindée à Paris et en Île-de-France",
    intro:
      "Pour retarder une effraction, on peut renforcer la porte existante (cornières anti-pince, serrure multipoints) ou installer une porte blindée certifiée A2P. Chaque configuration est différente : le devis est établi sur mesure, sans engagement.",
    priceIds: ["cornieres", "pack-securite", "multipoints-5"],
    fromId: "pack-securite",
    problems: [
      "Porte palière facile à forcer ou à crocheter",
      "Après un cambriolage ou une tentative d'effraction",
      "Exigence de l'assurance habitation",
      "Logement en rez-de-chaussée ou sur un palier peu fréquenté",
    ],
    steps: [
      { title: "Visite et analyse", text: "Nous étudions la porte, le cadre, les gonds et la serrure pour déterminer ce qui peut être renforcé." },
      { title: "Proposition sur mesure", text: "Blindage de la porte existante ou porte blindée neuve : nous comparons les solutions selon le niveau de sécurité et le budget." },
      { title: "Devis gratuit", text: "Le devis précise le matériel, la pose et le prix TTC. Un acompte peut être demandé pour les fabrications sur mesure." },
      { title: "Fabrication et pose", text: "Fourniture et installation, avec réglage et contrôle du fonctionnement." },
    ],
    good: "Les niveaux de résistance à l'effraction des portes et serrures sont désignés par la certification A2P (BP1 à BP3). Le bon niveau dépend de votre logement et des exigences de votre assureur.",
    faq: [
      {
        q: "Quelle différence entre blindage et porte blindée ?",
        a: "Le blindage renforce votre porte actuelle (tôle, cornières, serrure multipoints) et conserve son aspect. La porte blindée remplace la porte entière par un bloc-porte certifié. Le choix dépend de l'état de la porte et du niveau de sécurité souhaité.",
      },
      {
        q: "Combien coûte un blindage ?",
        a: `Un pack sécurité complet démarre à ${euro(fromPrice("pack-securite"))} TTC et l'installation d'un blindage sur mesure à partir de ${euro(fromPrice("blindage-installation"))} TTC. Le prix final dépend de la porte et du niveau de sécurité ; il est confirmé par un devis gratuit.`,
      },
      {
        q: "Combien de temps dure la pose ?",
        a: "Cela dépend de la solution retenue : le renforcement d'une porte existante est plus rapide qu'une porte blindée fabriquée sur mesure. La durée estimée figure sur le devis.",
      },
    ],
    related: ["changement-serrure", "ouverture-porte"],
  },
  {
    slug: "vitrerie-urgence",
    published: true,
    name: "Vitrerie d'urgence",
    seoTitle: "Vitrier d'urgence Paris & IDF, vitre cassée | Atelier Bati",
    description:
      "Vitre ou fenêtre cassée à Paris et en Île-de-France : mise en sécurité immédiate, remplacement simple, double ou vitrage sécurité, devis avant intervention.",
    h1: "Vitrerie d'urgence : vitre cassée à Paris et en Île-de-France",
    intro:
      "Un vitrage cassé expose à la blessure, à l'intrusion et aux dégradations. Nous sécurisons d'abord la zone, puis nous remplaçons ou réparons le vitrage. Si le remplacement définitif ne peut pas être fait immédiatement, une fermeture provisoire protège le logement.",
    priceIds: ["simple-vitrage", "double-vitrage", "vitrage-securite", "fermeture-provisoire"],
    fromId: "simple-vitrage",
    problems: [
      "Vitre ou fenêtre brisée (accident, effraction, intempéries)",
      "Vitrine ou porte vitrée de local professionnel",
      "Vitrage de copropriété ou de partie commune",
      "Besoin de fermer provisoirement en attendant un vitrage sur mesure",
    ],
    steps: [
      { title: "Évaluation", text: "Nous évaluons la situation, les risques de blessure et d'intrusion." },
      { title: "Sécurisation de la zone", text: "Retrait des éléments dangereux lorsque c'est nécessaire." },
      { title: "Mise en sécurité", text: "Si le vitrage définitif n'est pas disponible, une fermeture provisoire protège les lieux dans l'attente." },
      { title: "Remplacement ou réparation", text: "Simple vitrage, double vitrage ou vitrage de sécurité feuilleté, selon la situation." },
      { title: "Contrôle", text: "Vérification de la fermeture et de la finition avant de partir." },
    ],
    faq: [
      {
        q: "Pouvez-vous sécuriser en attendant le nouveau vitrage ?",
        a: "Oui. Lorsque le remplacement définitif ne peut pas être fait tout de suite, nous mettons en place une fermeture provisoire pour protéger le logement ou le local.",
      },
      {
        q: "Combien coûte le remplacement d'une vitre ?",
        a: `Un simple vitrage démarre à ${euro(fromPrice("simple-vitrage"))} TTC et un double vitrage à ${euro(fromPrice("double-vitrage"))} TTC en journée. Le prix dépend des dimensions et du type de vitrage ; il est confirmé par un devis avant intervention.`,
      },
      {
        q: "Intervenez-vous pour les copropriétés et les commerces ?",
        a: "Oui, pour les particuliers comme pour les syndics, agences et professionnels, y compris en urgence.",
      },
    ],
    related: ["ouverture-porte", "changement-serrure"],
  },
  {
    slug: "syndics-copropriete",
    published: true,
    name: "Syndics et copropriétés",
    seoTitle: "Serrurier syndic et copropriété Île-de-France | Atelier Bati",
    description:
      "Urgences de copropriété, accès aux parties communes, badges, portes d'immeuble et sécurisation pour syndics en Île-de-France : devis clair, compte rendu.",
    h1: "Serrurier pour syndics et copropriétés en Île-de-France",
    intro:
      "Atelier Bati souhaite devenir l'interlocuteur régulier des syndics pour leurs besoins en serrurerie et en sécurisation : urgences de copropriété, réparations, accès aux parties communes, badges, portes d'immeuble, effractions et interventions programmées.",
    priceIds: [],
    problemsTitle: "Ce que nous pouvons faire pour vos immeubles",
    problems: [
      "Urgences de copropriété, 24h/24 et 7j/7",
      "Réparations de serrurerie",
      "Accès aux parties communes, portes d'immeuble et contrôles d'accès",
      "Badges : duplication et remplacement",
      "Effractions et travaux de sécurisation",
      "Interventions programmées sur rendez-vous",
    ],
    stepsTitle: "Notre façon de travailler avec le gestionnaire",
    steps: [
      { title: "Identification du problème", text: "Nous confirmons la demande, identifions l'urgence et collectons les informations utiles à l'intervention." },
      { title: "Explication et solution", text: "Le problème est expliqué au donneur d'ordre, puis la solution lui est présentée." },
      { title: "Estimation ou devis", text: "Un devis est remis lorsque c'est nécessaire, et les travaux ne commencent qu'après validation. Cette méthode évite autant que possible les travaux non anticipés et facilite la maîtrise des dépenses." },
      { title: "Réalisation et contrôle", text: "Après l'intervention, nous vérifions l'ouverture, la fermeture, le verrouillage, le fonctionnement du cylindre ou du dispositif d'accès et la finition." },
      { title: "Compte rendu", text: "Les informations utiles peuvent être regroupées dans un compte rendu : date, adresse, nature de la demande, constat, intervention réalisée, matériel remplacé, recommandations et travaux complémentaires éventuels." },
    ],
    highlightsTitle: "Pourquoi travailler avec Atelier Bati",
    highlights: [
      "Réactivité : service d'urgence 24h/24 et 7j/7, jours fériés compris.",
      "Proximité : implantation à Neuilly-sur-Marne et intervention dans toute l'Île-de-France.",
      "Expérience : sept années d'expérience dans les métiers de la serrurerie, de la métallerie, de la fermeture, du dépannage, du contrôle d'accès et de la sécurisation. Une expérience de sous-traitance, avant et dans le cadre du développement d'Atelier Bati, a permis d'intervenir pour des syndics, des agences immobilières et des gestionnaires de biens.",
      "Réseau : six artisans partenaires mobilisables selon les besoins.",
      "Moyens : véhicules professionnels et outillage adapté.",
      "Polyvalence : serrurerie, clés, badges, contrôle d'accès, vitrerie, volets roulants, rideaux métalliques et métallerie.",
    ],
    good: "En cas d'urgence, la priorité est la mise en sécurité immédiate du bâtiment : cette sécurisation peut être dissociée des travaux définitifs lorsque c'est techniquement et contractuellement possible. En copropriété, nous protégeons les zones de travail, rangeons l'outillage, nettoyons la zone d'intervention et respectons les occupants ainsi que les consignes du gestionnaire.",
    faq: [
      {
        q: "Intervenez-vous en urgence sur les parties communes ?",
        a: "Oui, notre service d'urgence fonctionne 24h/24 et 7j/7, jours fériés compris, dans toute l'Île-de-France. Le délai d'arrivée est précisé lors de l'appel.",
      },
      {
        q: "Recevons-nous un compte rendu d'intervention ?",
        a: "Oui, lorsque c'est utile : il regroupe la date, l'adresse, la nature de la demande, le constat, l'intervention réalisée, le matériel remplacé, la sécurisation effectuée et les recommandations. Il permet d'informer le conseil syndical et de conserver un historique technique.",
      },
      {
        q: "Que se passe-t-il si l'intervention révèle un problème plus important ?",
        a: "Nous privilégions la transparence : une serrure qui semble simplement bloquée peut avoir un mécanisme endommagé qui nécessite son remplacement. Le gestionnaire est informé, et tout travail supplémentaire fait l'objet d'un nouveau devis et de son accord.",
      },
      {
        q: "Réparez-vous ou remplacez-vous systématiquement ?",
        a: "Nous privilégions la réparation lorsqu'elle est techniquement pertinente. Lorsque l'équipement est trop ancien ou ne remplit plus sa fonction, son remplacement est recommandé, avec les informations nécessaires pour décider.",
      },
    ],
    related: ["controle-acces-badges", "agences-immobilieres", "ouverture-porte"],
  },
  {
    slug: "agences-immobilieres",
    published: true,
    name: "Agences immobilières",
    seoTitle: "Serrurier pour agences immobilières Île-de-France | Atelier Bati",
    description:
      "Changements de serrures, entrées et sorties de locataires, pertes de clés, remise en sécurité et urgences pour agences immobilières en Île-de-France, 24h/24 et 7j/7.",
    h1: "Serrurier pour agences immobilières en Île-de-France",
    intro:
      "Les agences et gestionnaires de biens ont besoin d'un interlocuteur capable de traiter les problématiques de fermeture et de sécurité de leurs logements, en urgence comme sur rendez-vous. Atelier Bati accompagne les agences à Paris et en Île-de-France.",
    priceIds: [],
    problemsTitle: "Dans quels cas nous accompagnons les agences",
    problems: [
      "Entrées et sorties de locataires",
      "Changements de serrures",
      "Pertes de clés",
      "Logements nécessitant une remise en sécurité",
      "États de fermeture défectueux",
      "Travaux avant relocation",
      "Interventions urgentes",
      "Travaux d'entretien",
    ],
    stepsTitle: "Comment nous travaillons avec votre agence",
    steps: [
      { title: "Une demande simple", text: "Vous nous contactez par téléphone ou par e-mail ; nous confirmons la demande et identifions l'urgence." },
      { title: "Diagnostic et solution", text: "Nous expliquons la situation et proposons la solution la plus adaptée : réparation, changement de cylindre ou de serrure." },
      { title: "Devis et validation", text: "Un devis est remis avant les travaux ; ils démarrent après votre validation." },
      { title: "Intervention et contrôle", text: "Nous réalisons l'intervention, contrôlons le fonctionnement de la fermeture et vous informons du résultat." },
    ],
    highlightsTitle: "Pourquoi travailler avec Atelier Bati",
    highlights: [
      "Réactivité : service d'urgence 24h/24 et 7j/7, jours fériés compris.",
      "Proximité : implantation à Neuilly-sur-Marne et intervention dans toute l'Île-de-France.",
      "Expérience : sept années d'expérience dans les métiers de la serrurerie, de la métallerie, de la fermeture, du dépannage, du contrôle d'accès et de la sécurisation. Une expérience de sous-traitance, avant et dans le cadre du développement d'Atelier Bati, a permis d'intervenir pour des syndics, des agences immobilières et des gestionnaires de biens.",
      "Réseau : six artisans partenaires mobilisables selon les besoins.",
      "Moyens : véhicules professionnels et outillage adapté.",
      "Polyvalence : serrurerie, clés, badges, contrôle d'accès, vitrerie, volets roulants, rideaux métalliques et métallerie.",
    ],
    good: "Pour les interventions programmées, la planification permet d'organiser les déplacements et le matériel nécessaire. Pour les urgences, l'objectif est de mobiliser le moyen disponible le plus adapté. Après une effraction ou un conflit lié à une serrure, nous adoptons une attitude professionnelle et discrète vis-à-vis des occupants et des interlocuteurs présents.",
    faq: [
      {
        q: "Pouvez-vous changer les serrures entre deux locataires ?",
        a: "Oui. Selon l'état du matériel, nous remplaçons le cylindre ou la serrure et remettons les clés, sur rendez-vous ou en urgence.",
      },
      {
        q: "Avez-vous un interlocuteur unique pour plusieurs biens ?",
        a: "L'objectif est de permettre au gestionnaire de disposer d'un interlocuteur capable de prendre en charge différentes problématiques liées aux fermetures et à la sécurité, avec une communication directe.",
      },
      {
        q: "Intervenez-vous pour les logements après effraction ?",
        a: "Oui : mise en sécurité, fermeture provisoire si nécessaire, puis remplacement ou réparation du matériel endommagé.",
      },
    ],
    related: ["syndics-copropriete", "changement-serrure", "vitrerie-urgence"],
  },
  {
    slug: "controle-acces-badges",
    published: true,
    name: "Contrôle d'accès et badges",
    seoTitle: "Contrôle d'accès et badges d'immeuble IDF | Atelier Bati",
    description:
      "Dépannage de contrôle d'accès, duplication et remplacement de badges, portes d'immeuble et parties communes en copropriété, en Île-de-France, avec traçabilité.",
    h1: "Contrôle d'accès et badges d'immeuble en Île-de-France",
    intro:
      "Un dispositif d'accès défaillant empêche les résidents d'entrer ou laisse un immeuble mal protégé. Atelier Bati intervient sur les portes d'immeuble et les contrôles d'accès, et prend en charge les demandes de duplication ou de remplacement de badges.",
    priceIds: [],
    problems: [
      "Badge perdu, volé ou à dupliquer",
      "Porte d'immeuble qui ne se ferme plus correctement",
      "Dispositif d'accès défectueux ou en panne",
      "Difficulté d'accès aux parties communes",
      "Dégradation progressive du système de fermeture",
    ],
    stepsTitle: "Comment nous traitons une demande de badge",
    steps: [
      { title: "Identification", text: "Nous identifions le dispositif installé et la demande (duplication ou remplacement)." },
      { title: "Analyse préalable", text: "Dans une copropriété, une analyse préalable peut être nécessaire, et le système peut imposer une procédure ou un matériel spécifique : le gestionnaire en est informé." },
      { title: "Reproduction ou remplacement", text: "Nous reproduisons ou remplaçons le badge lorsque le système installé le permet." },
      { title: "Remise et traçabilité", text: "Le badge est remis au demandeur et l'opération est tracée : identification, reproduction ou remplacement, remise, puis suivi." },
    ],
    good: "Nous travaillons avec différentes marques et gammes présentes dans la serrurerie et le contrôle d'accès, notamment Heracles, Vachette, Picard, Fichet, ABUS, ISEO, dormakaba et Valente, selon les besoins. L'objectif est de proposer une solution techniquement cohérente plutôt que de remplacer systématiquement un équipement par un modèle standard.",
    faq: [
      {
        q: "Pouvez-vous dupliquer un badge d'immeuble ?",
        a: "Cela dépend du système installé. Lorsqu'il le permet, nous reproduisons ou remplaçons le badge. Sinon, une procédure ou un matériel spécifique peut être imposé ; le gestionnaire en est informé.",
      },
      {
        q: "Qui peut demander un badge ?",
        a: "Les demandes passent de préférence par le syndic ou l'agence, afin de garantir l'identification du demandeur et la traçabilité de la remise.",
      },
      {
        q: "Intervenez-vous si la porte d'immeuble ne se ferme plus ?",
        a: "Oui. Nous diagnostiquons la serrure, le dispositif d'accès et le positionnement des éléments, puis nous réparons ou remplaçons ce qui est nécessaire.",
      },
    ],
    related: ["syndics-copropriete", "changement-serrure", "ouverture-porte"],
  },
  {
    slug: "rideaux-metalliques",
    published: true,
    name: "Rideaux métalliques et grilles",
    seoTitle: "Dépannage rideau métallique et grille IDF | Atelier Bati",
    description:
      "Rideau métallique ou grille bloqué, qui ne remonte plus ou endommagé : dépannage et sécurisation de commerces et locaux en Île-de-France, devis avant travaux.",
    h1: "Rideaux métalliques et grilles : dépannage en Île-de-France",
    intro:
      "Une panne de rideau métallique peut empêcher l'ouverture ou la fermeture d'un commerce ou d'un local professionnel, et fragiliser sa protection. Nous intervenons pour débloquer, réparer et sécuriser rideaux, grilles et fermetures commerciales.",
    priceIds: [],
    problemsTitle: "Dans quels cas nous appeler",
    problems: [
      "Rideau métallique bloqué ou problème de fermeture",
      "Grille de protection endommagée ou qui ne ferme plus",
      "Mécanisme défectueux",
      "Éléments endommagés",
      "Sécurisation après dégradation",
      "Remplacement de certains composants",
    ],
    steps: [
      { title: "Diagnostic", text: "Nous identifions l'origine de la panne : mécanisme, éléments endommagés, blocage." },
      { title: "Choix de la solution", text: "Lorsque le matériel peut être réparé ou réglé dans de bonnes conditions, nous le réparons ; s'il est trop ancien ou ne permet plus de s'assurer de sa fonction, son remplacement peut être recommandé." },
      { title: "Devis", text: "Vous disposez d'informations claires pour décider, avant le début des travaux." },
      { title: "Réparation ou remplacement", text: "Remise en état ou remplacement des composants, puis contrôle du fonctionnement et de la fermeture." },
    ],
    good: "Après une dégradation ou une tentative d'effraction, nous pouvons sécuriser la fermeture en attendant la réparation définitive.",
    faq: [
      {
        q: "Réparez-vous ou remplacez-vous un rideau métallique ?",
        a: "Nous réparons lorsque le matériel peut être remis en état dans de bonnes conditions. Lorsqu'il est trop ancien, endommagé ou ne permet plus de s'assurer de sa fonction, son remplacement peut être recommandé, et vous recevez les informations nécessaires pour décider.",
      },
      {
        q: "Peut-on sécuriser un local en attendant la réparation ?",
        a: "Oui, une sécurisation provisoire peut être mise en place après une dégradation.",
      },
      {
        q: "Et pour un volet roulant de logement ?",
        a: "Les volets roulants ont leur propre page : dépannage de sangle, tablier et moteur.",
      },
    ],
    related: ["volets-roulants", "metallerie-soudure", "syndics-copropriete", "vitrerie-urgence"],
  },
];

export const servicePages: ServicePage[] = [...baseServicePages, ...extraServicePages];
