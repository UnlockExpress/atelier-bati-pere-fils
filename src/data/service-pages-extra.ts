/**
 * PAGES SERVICE (suite) : une page par prestation, mêmes règles que service-pages.ts.
 * Les prix viennent de src/data/pricing.ts (jamais en dur ici).
 * Sources du contenu : mémoire technique de l'entreprise (matériel Silca, soudure, marques, méthode d'intervention).
 */
import { fromPrice, euro, reproductionPrices } from "./pricing";

const rp = (id: string): string => euro(reproductionPrices.find((p) => p.id === id)!.from);
import type { ServicePage } from "./service-pages";

export const extraServicePages: ServicePage[] = [
  {
    slug: "serrure-bloquee-cle-cassee",
    published: true,
    name: "Serrure bloquée et clé cassée",
    seoTitle: "Serrure bloquée ou clé cassée : dépannage Paris IDF",
    description:
      "Clé cassée dans la serrure, cylindre grippé ou porte qui ne s'ouvre plus : dépannage 24h/24 à Paris et en Île-de-France, devis annoncé avant intervention.",
    h1: "Serrure bloquée ou clé cassée : dépannage à Paris et en Île-de-France",
    intro:
      "Une clé qui tourne dans le vide, un morceau de clé resté dans le cylindre, une serrure qui force ou qui ne répond plus : nous diagnostiquons la panne, retirons le morceau de clé quand c'est possible et réparons ou remplaçons uniquement ce qui doit l'être.",
    priceIds: ["serrure-bloquee", "serrure-bloquee-blindee", "reparation-serrure"],
    fromId: "serrure-bloquee",
    problems: [
      "Clé cassée dans le cylindre",
      "Clé qui tourne sans entraîner le pêne",
      "Serrure qui force, grippe ou se bloque en cours de verrouillage",
      "Porte qui ne se ferme plus à clé",
      "Serrure de porte blindée bloquée",
    ],
    steps: [
      { title: "Appel et qualification", text: "Vous nous décrivez la porte, la serrure et ce qui se passe : cela nous permet de préparer le bon matériel avant de partir." },
      { title: "Diagnostic sur place", text: "Nous identifions l'origine du blocage : fragment de clé, cylindre usé, mécanisme de serrure ou gâche mal alignée." },
      { title: "Devis annoncé", text: "Le prix de l'intervention et du matériel éventuel vous est annoncé avant de commencer ; tout travail supplémentaire vous est signalé avant exécution." },
      { title: "Réparation ou remplacement", text: "Nous réparons si le mécanisme est sain, nous remplaçons le cylindre ou la serrure si l'usure ou la casse le justifie." },
      { title: "Contrôle", text: "Ouverture, fermeture et verrouillage sont testés avec vous avant notre départ." },
    ],
    good: "Quand la serrure est celle d'une porte blindée, le diagnostic est plus délicat : l'accès au mécanisme est protégé, d'où une grille tarifaire distincte. Après une clé cassée, pensez à demander un double de la clé restante : une clé déjà fatiguée finit souvent par casser de nouveau.",
    faq: [
      {
        q: "Peut-on retirer une clé cassée sans changer la serrure ?",
        a: "Souvent oui, si le fragment est accessible et si le cylindre n'est pas endommagé. Si le cylindre est abîmé ou trop usé, son remplacement est plus fiable ; nous vous expliquons les deux options avant d'agir.",
      },
      {
        q: "Combien coûte le déblocage d'une serrure ?",
        a: `Une serrure bloquée standard démarre à ${euro(fromPrice("serrure-bloquee"))} TTC en journée, et ${euro(fromPrice("serrure-bloquee-blindee"))} TTC pour une porte blindée. Une majoration s'applique la nuit, le week-end et les jours fériés ; le tarif exact est confirmé avant l'intervention.`,
      },
      {
        q: "Intervenez-vous la nuit ?",
        a: "Oui, 24h/24 et 7j/7 pour les urgences, jours fériés compris. Le délai d'arrivée est généralement de 30 minutes à 1 heure et dépend de la localisation et du nombre de demandes en cours.",
      },
    ],
    related: ["ouverture-porte", "remplacement-cylindre", "changement-serrure"],
  },
  {
    slug: "remplacement-cylindre",
    published: true,
    name: "Remplacement de cylindre",
    seoTitle: "Remplacement de cylindre de serrure Paris IDF | Atelier Bati",
    description:
      "Changement de cylindre standard ou haute sécurité A2P après perte de clés, emménagement ou effraction, à Paris et en Île-de-France. Devis avant intervention.",
    h1: "Remplacement de cylindre à Paris et en Île-de-France",
    intro:
      "Le cylindre est la pièce qui reçoit votre clé : le changer suffit souvent à retrouver une porte sûre, sans remplacer toute la serrure. Nous le mesurons, le choisissons selon votre porte et le posons dans la foulée.",
    priceIds: ["cylindre-standard", "cylindre-a2p"],
    fromId: "cylindre-standard",
    problems: [
      "Clés perdues, volées ou en possession d'un ancien occupant",
      "Emménagement dans un nouveau logement",
      "Départ d'un locataire ou changement de gestionnaire",
      "Cylindre usé, dur à manœuvrer ou abîmé par une tentative d'effraction",
      "Besoin d'un cylindre plus résistant (anti-crochetage, anti-perçage)",
    ],
    steps: [
      { title: "Mesure du cylindre", text: "Nous relevons les longueurs intérieure et extérieure et le type de cylindre pour qu'il s'ajuste exactement à la porte." },
      { title: "Choix du modèle", text: "Cylindre standard ou haute sécurité certifié A2P, avec clés ordinaires ou clés à carte de propriété selon votre besoin." },
      { title: "Pose et réglage", text: "Remplacement du cylindre, essais de rotation, vérification de l'engagement du pêne." },
      { title: "Remise des clés", text: "Vous recevez les clés neuves ; nous pouvons en prévoir plusieurs exemplaires." },
    ],
    good: "Un cylindre trop long dépasse de la porte et peut être saisi avec une pince : la longueur compte autant que la qualité. C'est pourquoi nous mesurons chaque porte au lieu de poser un modèle « universel ». Nous travaillons notamment avec Heracles, Vachette, Picard, Fichet, ABUS, ISEO, dormakaba et Valente.",
    faq: [
      {
        q: "Un changement de cylindre rend-il les anciennes clés inutilisables ?",
        a: "Oui : l'ancien cylindre est retiré, les anciennes clés n'ouvrent plus la porte. C'est la solution la plus simple après une perte de clés ou un changement d'occupant.",
      },
      {
        q: "Combien coûte un cylindre posé ?",
        a: `Un cylindre standard démarre à ${euro(fromPrice("cylindre-standard"))} TTC en journée et un cylindre haute sécurité A2P à ${euro(fromPrice("cylindre-a2p"))} TTC. Le devis précise matériel et pose avant toute intervention.`,
      },
      {
        q: "Mon assurance exige-t-elle un cylindre A2P ?",
        a: "Cela dépend de votre contrat. Certains assureurs demandent un niveau de protection minimal pour la porte d'entrée : vérifiez vos conditions, nous pouvons poser un cylindre certifié A2P et vous remettre une facture détaillée.",
      },
    ],
    related: ["changement-serrure", "serrure-bloquee-cle-cassee", "reproduction-cles"],
  },
  {
    slug: "serrure-multipoints",
    published: true,
    name: "Serrure multipoints",
    seoTitle: "Serrure multipoints 3 et 5 points, pose Paris IDF | Atelier Bati",
    description:
      "Installation de serrure multipoints 3 ou 5 points sur porte d'entrée à Paris et en Île-de-France : fourniture et pose, conseils de sécurité, devis avant travaux.",
    h1: "Serrure multipoints 3 ou 5 points : fourniture et pose en Île-de-France",
    intro:
      "Une serrure multipoints verrouille la porte en plusieurs endroits à la fois : en haut, au milieu et en bas. Elle résiste mieux au forçage qu'une serrure à un seul pêne. Nous la fournissons et la posons après avoir vérifié que la porte peut la recevoir.",
    priceIds: ["multipoints-3", "multipoints-5"],
    fromId: "multipoints-3",
    problems: [
      "Porte d'entrée équipée d'une simple serrure à un point",
      "Porte qui se déforme ou ferme mal et laisse un jeu",
      "Renforcement de la sécurité après un cambriolage dans l'immeuble",
      "Exigence d'assureur sur le niveau de fermeture",
      "Remplacement d'une serrure multipoints cassée ou ancienne",
    ],
    steps: [
      { title: "Examen de la porte", text: "Nous vérifions l'épaisseur, l'état du bâti, la matière (bois, métal) et l'alignement : une serrure performante exige une porte saine." },
      { title: "Choix 3 points ou 5 points", text: "Nous vous conseillons selon l'exposition de la porte, l'immeuble et votre budget." },
      { title: "Devis", text: "Matériel et pose chiffrés avant le début des travaux." },
      { title: "Pose et réglage", text: "Pose de la serrure, des gâches et des points de verrouillage, réglage de la fermeture." },
      { title: "Contrôle", text: "Fonctionnement de chaque point de verrouillage vérifié, clés remises." },
    ],
    good: "Une serrure multipoints ne rattrape pas une porte vrillée ou un bâti fragile : si la porte est le point faible, nous vous le disons et vous proposons de la renforcer (cornières, blindage) plutôt que de vous vendre une serrure sans effet.",
    faq: [
      {
        q: "Quelle différence entre 3 points et 5 points ?",
        a: "Une serrure 3 points verrouille en trois endroits de la hauteur de la porte, une 5 points en cinq. La 5 points renforce la tenue sur toute la hauteur et convient aux portes exposées ; la 3 points suffit souvent pour une porte palière d'immeuble bien tenue.",
      },
      {
        q: "Combien coûte une serrure multipoints posée ?",
        a: `Une serrure 3 points fournie et posée démarre à ${euro(fromPrice("multipoints-3"))} TTC et une 5 points à ${euro(fromPrice("multipoints-5"))} TTC selon le modèle et la porte. Le devis exact est remis avant les travaux.`,
      },
      {
        q: "Peut-on poser une multipoints sur n'importe quelle porte ?",
        a: "Non : elle demande une porte suffisamment épaisse et en bon état. Nous vérifions cela avant de proposer le matériel.",
      },
    ],
    related: ["changement-serrure", "blindage-porte", "cornieres-anti-pince"],
  },
  {
    slug: "apres-effraction",
    published: true,
    name: "Après effraction",
    seoTitle: "Serrurier après effraction ou cambriolage Paris IDF",
    description:
      "Mise en sécurité après effraction ou cambriolage à Paris et en Île-de-France : fermeture provisoire, remplacement des éléments endommagés, 24h/24 et 7j/7.",
    h1: "Serrurier après effraction : mise en sécurité 24h/24 en Île-de-France",
    intro:
      "Après une effraction, la première priorité est de ne pas laisser votre logement ou votre local ouvert. Nous intervenons rapidement pour constater les dommages techniques, sécuriser l'accès et remettre la fermeture en fonctionnement.",
    priceIds: ["fermeture-provisoire", "pack-securite"],
    fromId: "fermeture-provisoire",
    problems: [
      "Porte forcée, serrure ou cylindre cassé",
      "Tentative d'effraction ayant abîmé la porte ou le bâti",
      "Fenêtre ou vitre brisée pour accéder au logement",
      "Perte ou vol de clés après un vol",
      "Rideau métallique ou grille forcés sur un local commercial",
    ],
    steps: [
      { title: "Sécuriser l'accès", text: "Notre premier objectif est de réduire le risque immédiatement : fermeture provisoire de la porte ou de l'ouvrant forcé." },
      { title: "Constater les dommages", text: "Nous relevons l'état de la serrure, de la porte et du bâti ; un compte rendu vous permet de garder une trace de l'intervention." },
      { title: "Remplacer ce qui est endommagé", text: "Cylindre, serrure, gâche, vitrage ou éléments de fermeture : remplacés selon le devis que vous validez." },
      { title: "Fermeture définitive", text: "Quand une pièce spécifique est nécessaire, la mise en sécurité provisoire garde votre porte fermée en attendant les travaux définitifs." },
      { title: "Conseils de sécurisation", text: "Nous vous indiquons les points faibles repérés et les renforcements possibles (cylindre A2P, cornières, multipoints, blindage)." },
    ],
    good: "Si vous souhaitez déposer plainte ou déclarer le sinistre à votre assurance, évitez de toucher aux éléments laissés par les auteurs avant d'avoir pris des photos. Votre contrat fixe un délai de déclaration, souvent court en cas de vol : une facture détaillée et nos constatations techniques peuvent compléter votre dossier. Nous ne nous substituons ni aux forces de l'ordre ni à votre assureur.",
    faq: [
      {
        q: "Que faire en premier après un cambriolage ?",
        a: "Mettez-vous en sécurité, prévenez les forces de l'ordre si vous souhaitez déposer plainte, prenez des photos, puis appelez-nous pour que l'accès soit refermé. Votre assurance doit être prévenue dans le délai prévu à votre contrat.",
      },
      {
        q: "Pouvez-vous fermer ma porte provisoirement ?",
        a: `Oui, une fermeture provisoire peut être posée dans l'attente du remplacement définitif, à partir de ${euro(fromPrice("fermeture-provisoire"))} TTC en journée. Une majoration s'applique la nuit, le week-end et les jours fériés.`,
      },
      {
        q: "Intervenez-vous aussi sur les commerces et locaux professionnels ?",
        a: "Oui : portes, vitrines, rideaux métalliques et grilles, pour les commerces comme pour les syndics et agences.",
      },
    ],
    related: ["vitrerie-urgence", "changement-serrure", "cornieres-anti-pince"],
  },
  {
    slug: "porte-palliere",
    published: true,
    name: "Porte palière",
    seoTitle: "Porte palière : serrure, sécurisation, dépannage IDF",
    description:
      "Dépannage et sécurisation de porte palière à Paris et en Île-de-France : serrure, cylindre, multipoints, cornières, dans le respect du règlement de copropriété.",
    h1: "Porte palière : dépannage et sécurisation en Île-de-France",
    intro:
      "La porte palière est la porte d'entrée de votre appartement, côté palier. C'est le premier obstacle pour un intrus. Nous la dépannons et la sécurisons : serrure, cylindre, multipoints, protection du bord de porte ou blindage.",
    priceIds: ["porte-claquee", "cylindre-standard", "multipoints-3", "cornieres", "pack-securite"],
    fromId: "porte-claquee",
    problems: [
      "Porte palière claquée ou clé perdue",
      "Serrure qui force ou porte qui ne ferme plus correctement",
      "Porte ancienne peu protégée par une simple serrure",
      "Traces de tentative d'effraction sur le bord de porte",
      "Souhait de renforcer sa porte sans la remplacer",
    ],
    steps: [
      { title: "Diagnostic de la porte", text: "Nous regardons la serrure, le bâti, les paumelles et le bord de porte pour repérer les vrais points faibles." },
      { title: "Solutions graduées", text: "De la réparation du mécanisme au renforcement (cylindre, multipoints, cornières anti-pince) ou au blindage, selon votre budget." },
      { title: "Devis", text: "Matériel et pose détaillés avant le début des travaux." },
      { title: "Intervention", text: "Pose et réglage, avec le moins de désordre possible sur le palier." },
      { title: "Contrôle", text: "Fonctionnement de la fermeture vérifié et clés remises." },
    ],
    good: "En copropriété, l'aspect extérieur de la porte palière est souvent encadré par le règlement de copropriété. Un renforcement par l'intérieur (serrure, cornières, blindage côté intérieur) permet généralement de sécuriser sans changer l'apparence de la porte côté palier ; vérifiez toutefois le règlement avant d'envisager un changement visible depuis le couloir.",
    faq: [
      {
        q: "Faut-il l'accord du syndic pour sécuriser ma porte palière ?",
        a: "Pour une serrure, un cylindre ou un renfort intérieur, généralement non. Pour un changement qui modifie l'aspect de la porte côté palier, le règlement de copropriété peut imposer une autorisation : vérifiez-le avant les travaux.",
      },
      {
        q: "Vaut-il mieux renforcer ou blinder ma porte ?",
        a: "Si la porte et le bâti sont sains, un cylindre, une serrure multipoints et des cornières renforcent déjà beaucoup. Le blindage convient aux portes anciennes ou exposées. Nous vous conseillons après avoir examiné la porte.",
      },
      {
        q: "Intervenez-vous pour les syndics et agences ?",
        a: "Oui : nous travaillons pour les syndics, agences et gestionnaires, avec un interlocuteur unique et un compte rendu après chaque intervention.",
      },
    ],
    related: ["blindage-porte", "serrure-multipoints", "cornieres-anti-pince"],
  },
  {
    slug: "cornieres-anti-pince",
    published: true,
    name: "Cornières anti-pince",
    seoTitle: "Cornières anti-pince pour porte : pose Paris IDF",
    description:
      "Pose de cornières anti-pince (protège-pêne) sur porte d'entrée à Paris et en Île-de-France : protège le bord de porte contre le pied-de-biche. Devis avant travaux.",
    h1: "Cornières anti-pince : protégez le bord de votre porte",
    intro:
      "Beaucoup d'effractions commencent par un levier glissé entre la porte et son cadre. Une cornière anti-pince est une plaque d'acier fixée sur le bord de la porte, qui supprime cette prise et empêche d'écarter la porte pour atteindre le pêne.",
    priceIds: ["cornieres", "pack-securite"],
    fromId: "cornieres",
    problems: [
      "Porte d'entrée non protégée sur son chant",
      "Jeu visible entre la porte et son cadre",
      "Cambriolage ou tentative dans l'immeuble ou le quartier",
      "Porte en bois que l'on souhaite renforcer sans la remplacer",
      "Exigence d'amélioration de la protection par l'assureur",
    ],
    steps: [
      { title: "Examen de la porte", text: "Nous mesurons le chant de la porte et vérifions que les pièces peuvent être fixées solidement." },
      { title: "Devis", text: "Fourniture et pose chiffrées avant le début des travaux." },
      { title: "Pose des cornières", text: "Découpe et fixation adaptées à la porte et à la serrure existantes." },
      { title: "Contrôle", text: "Fermeture et ouverture vérifiées, pas de frottement ni de perte de fermeture." },
    ],
    good: "La cornière anti-pince protège contre le levier, pas contre tous les modes d'effraction. Elle donne le meilleur résultat avec un cylindre solide et une serrure en bon état : pour un niveau de protection supérieur, associez-la à un cylindre A2P ou à une serrure multipoints (le pack sécurité de notre grille).",
    faq: [
      {
        q: "À quoi sert une cornière anti-pince ?",
        a: "Elle recouvre le bord de la porte au niveau de la serrure, ce qui empêche d'y glisser un pied-de-biche pour écarter la porte et libérer le pêne.",
      },
      {
        q: "Combien coûte la pose ?",
        a: `La pose de cornières anti-pince démarre à ${euro(fromPrice("cornieres"))} TTC en journée ; le devis exact est confirmé avant les travaux.`,
      },
      {
        q: "Est-ce visible depuis le palier ?",
        a: "Les cornières se posent généralement sur le chant de la porte, côté intérieur ; elles modifient peu l'aspect de la porte côté palier.",
      },
    ],
    related: ["porte-palliere", "blindage-porte", "serrure-multipoints"],
  },
  {
    slug: "volets-roulants",
    published: true,
    name: "Volets roulants",
    seoTitle: "Dépannage volet roulant : réparation, motorisation IDF",
    description:
      "Volet roulant bloqué, sangle cassée, tablier sorti des coulisses ou moteur en panne : dépannage et réparation à Paris et en Île-de-France, devis avant travaux.",
    h1: "Dépannage de volet roulant à Paris et en Île-de-France",
    intro:
      "Un volet roulant qui ne monte plus, qui reste coincé ou qui se détache de ses coulisses laisse votre fenêtre sans protection. Nous réparons les volets manuels et électriques, ou remplaçons les composants défaillants.",
    priceIds: [],
    fromId: "volets-roulants",
    problems: [
      "Volet roulant bloqué, qui ne remonte plus ou ne descend plus",
      "Sangle ou manivelle cassée",
      "Tablier (lames) sorti des coulisses ou déformé",
      "Moteur ou télécommande qui ne réagissent plus",
      "Volet laissé ouvert après une effraction ou une tentative",
    ],
    steps: [
      { title: "Diagnostic", text: "Nous identifions l'origine de la panne : sangle, axe, lames, coulisses, moteur ou commande." },
      { title: "Réparation ou remplacement", text: "Réparation lorsque c'est pertinent, remplacement d'un composant lorsque la pièce est trop usée." },
      { title: "Devis", text: "Vous connaissez le coût avant le début des travaux." },
      { title: "Remise en service", text: "Montée, descente et verrouillage contrôlés avant notre départ." },
    ],
    good: "Un volet roulant manuel dont la sangle est cassée se répare souvent rapidement. Pour un volet motorisé, le diagnostic distingue la panne de moteur de la panne de commande ou d'alimentation, ce qui évite de remplacer un moteur en bon état. Le prix « à partir de » de cette page correspond aux petites réparations ; les remplacements de composants sont chiffrés sur devis.",
    faq: [
      {
        q: "Réparez-vous les volets roulants électriques ?",
        a: "Oui, après diagnostic : moteur, commande ou alimentation. Si le moteur est hors d'usage, nous vous proposons son remplacement avec un devis.",
      },
      {
        q: "Combien coûte la réparation d'un volet roulant ?",
        a: `Les petites réparations démarrent à ${euro(fromPrice("volets-roulants"))} TTC. Le prix final dépend de la panne et des pièces ; un devis vous est remis avant les travaux.`,
      },
      {
        q: "Un volet roulant protège-t-il d'un cambriolage ?",
        a: "Il dissuade et retarde, mais ne remplace pas une porte et des fenêtres bien fermées. Nous pouvons contrôler la fermeture après une dégradation.",
      },
    ],
    related: ["rideaux-metalliques", "vitrerie-urgence", "apres-effraction"],
  },
  {
    slug: "metallerie-soudure",
    published: true,
    name: "Métallerie et soudure",
    seoTitle: "Métallerie et soudure sur mesure Paris IDF | Atelier Bati",
    description:
      "Réparation, renforcement et adaptation métalliques à Paris et en Île-de-France : soudure, portes, grilles, supports et fermetures. Devis après visite technique.",
    h1: "Métallerie et soudure : réparation et renforcement en Île-de-France",
    intro:
      "Certains problèmes dépassent la simple serrure : un bâti de porte arraché, une grille déformée, un support à reprendre. Nous disposons de matériel de soudure et de métallerie pour réparer, renforcer ou adapter les éléments métalliques d'une fermeture.",
    priceIds: [],
    problemsTitle: "Travaux que nous réalisons",
    problems: [
      "Réparation métallique d'une porte, d'une grille ou d'un cadre",
      "Renforcement d'un élément de fermeture fragilisé",
      "Adaptation d'un support ou d'une pièce métallique",
      "Travaux de soudure sur supports et éléments de fermeture",
      "Remise en état après effraction ou dégradation",
    ],
    steps: [
      { title: "Visite technique", text: "Pour les opérations importantes, nous examinons l'élément à réparer ou à adapter avant de chiffrer." },
      { title: "Devis", text: "Le devis décrit les travaux, le matériel et le prix ; rien n'est exécuté avant votre accord." },
      { title: "Réalisation", text: "Découpe, soudure, renfort ou adaptation selon le besoin." },
      { title: "Finition et contrôle", text: "Fermeture et solidité contrôlées ; l'élément est remis en service." },
    ],
    good: "Les travaux de métallerie sont toujours chiffrés sur devis, car chaque cas est différent. Lorsque la pièce définitive demande un délai, une mise en sécurité provisoire peut garder votre accès fermé en attendant. Nous intervenons pour les particuliers, copropriétés, agences et locaux professionnels.",
    faq: [
      {
        q: "Faites-vous de la soudure sur site ?",
        a: "Oui, nous disposons de matériel de soudure et de métallerie. Pour les opérations importantes, une visite technique précède le devis.",
      },
      {
        q: "Pouvez-vous renforcer une porte ou une grille existante ?",
        a: "Oui : réparation, renforcement ou adaptation, selon l'état de l'élément. Nous vous indiquons si un remplacement est préférable.",
      },
      {
        q: "Comment obtenir un prix ?",
        a: "Décrivez-nous la situation (photos utiles) via le formulaire de devis ou par téléphone ; nous vous répondons avec un chiffrage ou une visite technique.",
      },
    ],
    related: ["rideaux-metalliques", "apres-effraction", "blindage-porte"],
  },
  {
    slug: "reproduction-cles",
    published: true,
    name: "Reproduction de clés et badges",
    seoTitle: "Reproduction de clés et badges, Neuilly-sur-Marne IDF",
    description: `Double de clés, badges d'immeuble, télécommandes de portail et clés de voiture en atelier à Neuilly-sur-Marne. Tarifs dès ${rp("cle-plate")}, prix annoncé.`,
    h1: "Reproduction de clés et de badges d'immeuble à Neuilly-sur-Marne et en Île-de-France",
    intro:
      "Clés plates, clés à gorge, clés à points, badges d'immeuble, télécommandes de portail, clés de voiture : nous reproduisons sur place, dans notre atelier, avec des machines professionnelles. Le badge d'immeuble se copie en quelques minutes, et nous vous disons clairement quand une reproduction demande une autorisation.",
    priceIds: [],
    reproductionTable: true,
    problemsTitle: "Ce que nous reproduisons en atelier",
    problems: [
      "Clés plates, clés plates couleur et clés à gorge",
      "Clés à points et clés brevetées (selon autorisation)",
      "Badges d'immeuble : copie sur place pour tous les membres du foyer",
      "Télécommandes de portail et de garage",
      "Clés de voiture avec transpondeur ou avec télécommande",
      "Doubles supplémentaires après un changement de cylindre",
    ],
    stepsTitle: "Comment se passe une reproduction",
    steps: [
      { title: "Identification", text: "Nous examinons la clé, le badge ou la télécommande : modèle, compatibilité et niveau de protection." },
      { title: "Vérification de l'autorisation", text: "Les clés brevetées, les clés à reproduction restreinte et les accès d'immeuble ne sont reproduits que dans le cadre d'une demande autorisée : nous demandons les justificatifs nécessaires." },
      { title: "Prix annoncé", text: "Le prix exact vous est annoncé avant la reproduction, selon le modèle exact du support." },
      { title: "Reproduction et essai", text: "Réalisation sur machine professionnelle, puis essai sur la serrure ou le lecteur quand c'est possible." },
      { title: "Remise", text: "Vous repartez avec le nombre d'exemplaires convenu." },
    ],
    highlightsTitle: "Pourquoi faire reproduire vos clés chez nous",
    highlights: [
      "Reproduction sur place, en atelier : pas d'attente prolongée",
      "Copie de badge d'immeuble en quelques minutes, adaptée aux copropriétés",
      "Copie garantie 2 ans, satisfait ou remboursé",
      "Prix « à partir de » affichés, exact annoncé avant reproduction",
      "Atelier de serrurerie : clé usée, serrure à changer ou porte à sécuriser, tout se traite au même endroit",
    ],
    good: "Pour les syndics et agences, nous pouvons organiser une procédure de commande : adresse, type de clé, quantité, personne autorisée, destination et modalités de remise. Cela garde la gestion des accès traçable et préserve la sécurité du bâtiment. Une clé déjà très usée donne souvent des doubles imparfaits : dans ce cas, nous vous conseillons de partir d'un exemplaire en bon état ou de changer le cylindre.",
    faq: [
      {
        q: "Combien coûte un double de clé ?",
        a: `Une clé plate démarre à ${rp("cle-plate")}, une clé à gorge à ${rp("cle-gorge")}, une clé à points à ${rp("cle-points")}, un badge à ${rp("badge")}, une télécommande de portail à ${rp("telecommande-portail")}, une clé de voiture avec transpondeur à ${rp("cle-voiture-transpondeur")} et une clé de voiture avec télécommande à ${rp("cle-voiture-telecommande")}. Le tarif exact dépend du modèle et vous est annoncé avant la reproduction.`,
      },
      {
        q: "Peut-on copier un badge d'immeuble en quelques minutes ?",
        a: `Oui, dans la plupart des cas la copie se fait sur place en quelques minutes, à partir de ${rp("badge")}. Elle dépend de la compatibilité du système et, pour un immeuble, de l'autorisation du gestionnaire ; nous vous le précisons avant de commencer.`,
      },
      {
        q: "Pouvez-vous reproduire une clé « ne pas reproduire » ou brevetée ?",
        a: "Les clés à reproduction restreinte ou brevetées ne peuvent être reproduites que dans le cadre d'une demande autorisée par le titulaire ou le gestionnaire. Nous demandons les justificatifs nécessaires.",
      },
      {
        q: "Faites-vous les clés de voiture et les télécommandes ?",
        a: `Oui : clés avec transpondeur à partir de ${rp("cle-voiture-transpondeur")}, clés avec télécommande à partir de ${rp("cle-voiture-telecommande")}, et télécommandes de portail à partir de ${rp("telecommande-portail")}. La compatibilité dépend de la marque et du modèle.`,
      },
      {
        q: "Où se trouve l'atelier ?",
        a: "Notre local d'accueil et atelier est à Neuilly-sur-Marne (93330) ; l'adresse exacte figure sur la page Contact. Pour une reproduction à domicile ou pour un syndic, contactez-nous.",
      },
    ],
    related: ["remplacement-cylindre", "controle-acces-badges", "syndics-copropriete"],
  },
];
