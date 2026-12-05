/**
 * LEXIQUE (source unique de /pages/lexique).
 * AJOUTER un terme : copier une ligne dans `lexique`. Le tri alphabétique, les lettres, les catégories
 * et la recherche se mettent à jour tout seuls. `voir` = autres termes du lexique (écrits exactement) ;
 * `lien` = page du site à proposer.
 */
export const lexiqueCategories = {
  serrures: "Serrures et cylindres",
  portes: "Portes et blindage",
  normes: "Normes et certifications",
  acces: "Contrôle d'accès",
  cles: "Clés et reproduction",
  vitrerie: "Vitrerie",
  metallerie: "Métallerie et fermetures",
  intervention: "Intervention et assurance",
} as const;
export type LexiqueCat = keyof typeof lexiqueCategories;

export interface Terme {
  terme: string;
  cat: LexiqueCat;
  def: string;
  voir?: string[];
  lien?: { label: string; href: string };
}

export const lexique: Terme[] = [
  { terme: "A2P (certification)", cat: "normes", def: "Certification délivrée par le CNPP qui évalue la résistance à l'effraction d'un cylindre, d'une serrure ou d'un blindage. Elle se décline en 1, 2 ou 3 étoiles. Beaucoup d'assureurs demandent un produit certifié A2P pour garantir un vol.", voir: ["Étoiles A2P", "Cylindre de sécurité"], lien: { label: "Remplacement de cylindre", href: "/services/remplacement-cylindre" } },
  { terme: "Anti-arrachement", cat: "serrures", def: "Protection (rosace ou écusson renforcé) qui empêche d'arracher le cylindre à la pince ou à la clé à molette pour forcer la serrure.", voir: ["Écusson", "Cylindre de sécurité"], lien: { label: "Cornières et protections", href: "/services/cornieres-anti-pince" } },
  { terme: "Anti-crochetage", cat: "serrures", def: "Conception interne du cylindre (goupilles spéciales, contre-goupilles, profils complexes) qui rend le crochetage long, voire impossible.", voir: ["Crochetage", "Goupille"] },
  { terme: "Anti-perçage", cat: "serrures", def: "Plaques ou pions en acier trempé placés dans le cylindre ou la serrure pour résister au perçage.", voir: ["Cylindre de sécurité"] },
  { terme: "Anti-pince", cat: "portes", def: "Cornière métallique fixée sur le chant de la porte côté serrure pour empêcher l'écartement du bâti avec une pince-monseigneur.", voir: ["Pince-monseigneur"], lien: { label: "Cornières anti-pince", href: "/services/cornieres-anti-pince" } },
  { terme: "Après effraction", cat: "intervention", def: "Intervention réalisée après un cambriolage ou une tentative : mise en sécurité de la porte ou de la fenêtre, fermeture provisoire, changement de serrure et constat pour l'assurance.", voir: ["Fermeture provisoire"], lien: { label: "Intervention après effraction", href: "/services/apres-effraction" } },
  { terme: "Badge", cat: "acces", def: "Support électronique (porte-clés, carte) lu par un lecteur pour ouvrir un portail, un hall ou une porte. Il remplace ou complète la clé mécanique.", voir: ["Contrôle d'accès", "Lecteur de badge", "Vigik"], lien: { label: "Reproduction de badges", href: "/services/reproduction-cles" } },
  { terme: "Barillet", cat: "serrures", def: "Autre nom du cylindre de serrure, la pièce cylindrique actionnée par la clé.", voir: ["Cylindre"] },
  { terme: "Bâti (ou dormant)", cat: "portes", def: "Partie fixe de la porte, scellée dans le mur, sur laquelle viennent se fermer les pênes.", voir: ["Gâche", "Pêne"] },
  { terme: "Béquille", cat: "serrures", def: "Poignée en forme de levier qui actionne le demi-tour d'une serrure à mortaiser.", voir: ["Demi-tour (pêne)"] },
  { terme: "Blindage de porte", cat: "portes", def: "Renfort en acier posé sur une porte existante (tôle, cornières, serrure multipoints) pour augmenter sa résistance à l'effraction sans la remplacer.", voir: ["Porte blindée", "Serrure multipoints"], lien: { label: "Blindage de porte", href: "/services/blindage-porte" } },
  { terme: "Cadenas", cat: "serrures", def: "Fermeture amovible à anse, utilisée pour un portail, une grille, un local ou un rideau. Le niveau de sécurité dépend de l'épaisseur de l'anse et du type de cylindre.", voir: ["Rideau métallique"] },
  { terme: "Carte propriétaire", cat: "cles", def: "Carte attestant que le titulaire est propriétaire de la clé protégée. Elle est exigée pour reproduire une clé brevetée.", voir: ["Clé brevetée"] },
  { terme: "Clé à gorge", cat: "cles", def: "Clé dont la tige est creusée de rainures (gorges) en plus des crans. Les profils sont plus difficiles à reproduire qu'avec une clé plate simple.", voir: ["Clé plate"], lien: { label: "Reproduction de clés", href: "/services/reproduction-cles" } },
  { terme: "Clé à points", cat: "cles", def: "Clé dont le code est formé de petits perçages (points) sur la tige, lus par des goupilles. Elle demande une machine adaptée pour la copie.", voir: ["Goupille"] },
  { terme: "Clé brevetée", cat: "cles", def: "Clé protégée par un brevet : le fabricant en contrôle la reproduction. Elle ne se copie qu'avec une carte propriétaire.", voir: ["Carte propriétaire", "Clé de sûreté"], lien: { label: "Reproduction de clés", href: "/services/reproduction-cles" } },
  { terme: "Clé de sûreté", cat: "cles", def: "Clé à profil complexe, associée à un cylindre difficile à crocheter, souvent protégée par brevet.", voir: ["Clé brevetée", "Cylindre de sécurité"] },
  { terme: "Clé plate", cat: "cles", def: "Clé classique à tige plate crantée, la plus courante et la plus simple à reproduire.", voir: ["Clé à gorge"] },
  { terme: "Clé transpondeur", cat: "cles", def: "Clé de voiture contenant une puce électronique reconnue par l'antidémarrage. Elle doit être programmée sur le véhicule.", voir: ["Télécommande"], lien: { label: "Clés de voiture", href: "/services/reproduction-cles" } },
  { terme: "Condamnation (serrure)", cat: "serrures", def: "Fonction qui empêche la porte de s'ouvrir par un simple tour de clé ou un verrouillage supplémentaire. Elle peut être manuelle ou automatique.", voir: ["Verrou"] },
  { terme: "Contrôle d'accès", cat: "acces", def: "Système qui autorise ou refuse l'entrée selon un badge, un code ou un interphone : halls d'immeuble, locaux professionnels, parkings.", voir: ["Badge", "Gâche électrique", "Vigik"], lien: { label: "Contrôle d'accès et badges", href: "/services/controle-acces-badges" } },
  { terme: "Cornière", cat: "metallerie", def: "Profilé en L en acier utilisé pour renforcer un bâti, protéger un chant ou fixer un ouvrage métallique.", voir: ["Anti-pince"] },
  { terme: "Crochetage", cat: "intervention", def: "Ouverture d'une serrure sans clé et sans dommage, avec des outils adaptés. C'est la méthode privilégiée lors d'une porte claquée.", voir: ["Porte claquée"], lien: { label: "Ouverture de porte", href: "/services/ouverture-porte" } },
  { terme: "Cylindre", cat: "serrures", def: "Pièce cylindrique de la serrure dans laquelle on introduit la clé. C'est lui qui détermine l'essentiel du niveau de sécurité et qui se remplace sans changer toute la serrure.", voir: ["Barillet", "Cylindre de sécurité"], lien: { label: "Remplacement de cylindre", href: "/services/remplacement-cylindre" } },
  { terme: "Cylindre de sécurité", cat: "serrures", def: "Cylindre renforcé contre le crochetage, le perçage, l'arrachement et le bumping, souvent certifié A2P.", voir: ["A2P (certification)", "Bumping"] },
  { terme: "Bumping", cat: "intervention", def: "Technique d'ouverture par chocs avec une clé spécialement taillée. Les cylindres de sécurité récents y résistent.", voir: ["Cylindre de sécurité", "Crochetage"] },
  { terme: "Demi-tour (pêne)", cat: "serrures", def: "Pêne biseauté, actionné par la béquille, qui maintient la porte fermée sans verrouillage à clé. Il ne protège pas contre l'effraction.", voir: ["Béquille", "Pêne"] },
  { terme: "Double vitrage", cat: "vitrerie", def: "Vitrage composé de deux verres séparés par une lame d'air ou de gaz. Il isole thermiquement et phoniquement mieux qu'un simple vitrage.", voir: ["Simple vitrage", "Vitrage feuilleté"], lien: { label: "Vitrerie", href: "/services/vitrerie-urgence" } },
  { terme: "Écusson", cat: "serrures", def: "Plaque (rosace ou protège-cylindre) qui entoure le cylindre sur la porte. Un écusson de sécurité protège contre l'arrachement et le perçage.", voir: ["Anti-arrachement"] },
  { terme: "Étoiles A2P", cat: "normes", def: "Niveaux de résistance A2P : 1 étoile (environ 5 minutes d'attaque), 2 étoiles (environ 10 minutes), 3 étoiles (environ 15 minutes) avec des outils définis par le référentiel.", voir: ["A2P (certification)"] },
  { terme: "Fermeture provisoire", cat: "intervention", def: "Mise en sécurité temporaire (panneau, planche, condamnation) d'une ouverture endommagée, en attendant la réparation définitive.", voir: ["Après effraction"], lien: { label: "Après effraction", href: "/services/apres-effraction" } },
  { terme: "Gâche", cat: "portes", def: "Pièce métallique fixée sur le bâti, dans laquelle entrent le pêne et le demi-tour pour fermer la porte.", voir: ["Gâche électrique", "Pêne"] },
  { terme: "Gâche électrique", cat: "acces", def: "Gâche dont le verrouillage est commandé à distance (bouton, interphone, badge) pour ouvrir une porte sans clé.", voir: ["Contrôle d'accès", "Gâche"] },
  { terme: "Goupille", cat: "serrures", def: "Petite tige à ressort du cylindre qui bloque la rotation tant que la bonne clé n'est pas introduite.", voir: ["Anti-crochetage"] },
  { terme: "Lecteur de badge", cat: "acces", def: "Appareil à l'entrée d'un hall ou d'une porte qui lit le badge et commande l'ouverture si le badge est autorisé.", voir: ["Badge", "Contrôle d'accès"] },
  { terme: "Métallerie", cat: "metallerie", def: "Fabrication et pose d'ouvrages en acier ou aluminium : grilles, garde-corps, portillons, portes métalliques, auvents.", lien: { label: "Métallerie et soudure", href: "/services/metallerie-soudure" } },
  { terme: "Organigramme de clés", cat: "cles", def: "Système où une même clé « passe-partout » ouvre plusieurs portes, tandis que chaque clé particulière n'ouvre que la sienne. Fréquent en copropriété et en entreprise.", voir: ["Passe général"], lien: { label: "Syndics et copropriétés", href: "/pages/coproprietes" } },
  { terme: "Passe général", cat: "cles", def: "Clé qui ouvre l'ensemble des serrures d'un organigramme (loges, locaux techniques, parties communes).", voir: ["Organigramme de clés"] },
  { terme: "Pêne", cat: "serrures", def: "Pièce mobile de la serrure qui sort dans la gâche pour verrouiller la porte. Le pêne dormant est actionné par la clé.", voir: ["Gâche", "Demi-tour (pêne)"] },
  { terme: "Pince-monseigneur", cat: "intervention", def: "Levier utilisé pour forcer une porte. Les cornières anti-pince et les blindages sont conçus pour y résister.", voir: ["Anti-pince"] },
  { terme: "Porte blindée", cat: "portes", def: "Bloc-porte complet (vantail, bâti, serrure multipoints) conçu pour résister à l'effraction, par opposition au blindage d'une porte existante.", voir: ["Blindage de porte", "Résistance RC (EN 1627)"], lien: { label: "Porte palière", href: "/services/porte-palliere" } },
  { terme: "Porte claquée", cat: "intervention", def: "Porte fermée sans verrouillage à clé : le demi-tour est engagé mais la clé n'a pas été tournée. Elle s'ouvre généralement sans dommage.", voir: ["Porte fermée à clé", "Crochetage"], lien: { label: "Ouverture de porte", href: "/services/ouverture-porte" } },
  { terme: "Porte fermée à clé", cat: "intervention", def: "Porte verrouillée à clé, plus longue à ouvrir qu'une porte claquée. Une ouverture sans casse reste possible selon la serrure.", voir: ["Porte claquée"] },
  { terme: "Résistance RC (EN 1627)", cat: "normes", def: "Classes de résistance à l'effraction des blocs-portes et fenêtres (RC1 à RC6). RC2 et RC3 sont courantes pour les portes d'appartement.", voir: ["Porte blindée"] },
  { terme: "Rideau métallique", cat: "metallerie", def: "Fermeture à lames enroulables pour commerces, garages et locaux. Elle peut être manuelle ou motorisée.", lien: { label: "Rideaux métalliques", href: "/services/rideaux-metalliques" } },
  { terme: "Serrure multipoints", cat: "serrures", def: "Serrure qui verrouille la porte en plusieurs points (haut, milieu, bas) en un seul tour de clé. Elle améliore nettement la tenue de la porte.", voir: ["Blindage de porte"], lien: { label: "Serrure multipoints", href: "/services/serrure-multipoints" } },
  { terme: "Simple vitrage", cat: "vitrerie", def: "Vitrage composé d'une seule épaisseur de verre. Isolation faible, remplacé de plus en plus par du double vitrage.", voir: ["Double vitrage"] },
  { terme: "Télécommande", cat: "cles", def: "Émetteur radio qui commande un portail, un garage ou une barrière. Il se reproduit ou se reprogramme selon le modèle.", lien: { label: "Reproduction de clés et télécommandes", href: "/services/reproduction-cles" } },
  { terme: "Verrou", cat: "serrures", def: "Fermeture supplémentaire fixée sur la porte pour la verrouiller, sans remplacer la serrure principale.", voir: ["Condamnation (serrure)"] },
  { terme: "Vigik", cat: "acces", def: "Système de contrôle d'accès des immeubles utilisé par La Poste et d'autres prestataires autorisés avec un badge dédié.", voir: ["Badge", "Contrôle d'accès"] },
  { terme: "Vitrage feuilleté", cat: "vitrerie", def: "Vitrage composé de plusieurs verres collés par un film plastique. Il se fissure sans se briser en morceaux et résiste mieux à l'effraction.", voir: ["Double vitrage"] },
];
