/**
 * MARQUES (source unique de /pages/marques et /marques/<slug>).
 * AJOUTER une marque : copier un bloc. Ne rien affirmer qu'on ne peut pas prouver :
 * nous POSONS et DÉPANNONS ces marques, nous ne sommes pas installateur agréé (sauf mention explicite à ajouter ici).
 * `pays` : à renseigner seulement si on en est sûr.
 */
export interface Marque {
  slug: string;
  name: string;
  /** Une phrase de présentation, neutre et vérifiable */
  resume: string;
  pays?: string;
  /** Produits de la marque sur lesquels nous intervenons */
  produits: string[];
  /** Situations typiques où l'on nous appelle pour cette marque */
  cas: string[];
  /** Conseil pratique propre à la marque */
  conseil: string;
}

export const marques: Marque[] = [
  {
    slug: "vachette",
    name: "Vachette",
    resume: "Marque française historique de serrurerie, très présente dans les immeubles et appartements d'Île-de-France.",
    pays: "France",
    produits: ["Cylindres et serrures de porte palière", "Serrures de sûreté et multipoints", "Clés de sûreté sous carte propriétaire"],
    cas: ["Clé cassée dans un cylindre Vachette", "Reproduction d'une clé de sûreté", "Remplacement d'un cylindre usé ou compromis après une perte de clé", "Ouverture de porte sur une serrure Vachette"],
    conseil: "Si votre clé est brevetée, la copie nécessite la carte propriétaire. Pensez à la conserver : elle évite de changer le cylindre en cas de besoin de clés supplémentaires.",
  },
  {
    slug: "picard",
    name: "Picard",
    resume: "Marque française de serrurerie et de blindage de portes, souvent rencontrée sur les portes palières d'appartement.",
    pays: "France",
    produits: ["Serrures multipoints", "Blindages de porte", "Cylindres de sécurité"],
    cas: ["Serrure multipoints Picard bloquée", "Changement de cylindre sur porte blindée", "Remise en état après tentative d'effraction", "Ouverture de porte claquée ou fermée à clé"],
    conseil: "Sur une porte blindée, ne forcez jamais une serrure qui résiste : le mécanisme multipoints peut se déformer et rendre l'ouverture plus longue et plus coûteuse.",
  },
  {
    slug: "fichet",
    name: "Fichet",
    resume: "Marque française associée à la sécurité renforcée : serrures, portes et coffres de haute sécurité.",
    pays: "France",
    produits: ["Serrures de sûreté", "Portes blindées", "Coffres et dispositifs de protection"],
    cas: ["Dépannage d'une serrure de sûreté", "Ouverture de porte blindée Fichet", "Changement de cylindre ou mise à niveau de la protection", "Intervention après effraction"],
    conseil: "Sur du matériel haute sécurité, une intervention non destructive demande plus de temps : prévenez-nous de la marque et du modèle dès l'appel pour que nous venions avec le matériel adapté.",
  },
  {
    slug: "heracles",
    name: "Héraclès",
    resume: "Marque de serrurerie et de portes de sécurité que nous rencontrons régulièrement sur des chantiers de copropriété et d'habitat.",
    produits: ["Serrures et cylindres", "Serrures multipoints", "Portes et blocs-portes de sécurité"],
    cas: ["Serrure Héraclès qui se bloque ou se grippe", "Remplacement de cylindre", "Ouverture de porte claquée", "Changement de clés après perte ou départ d'un locataire"],
    conseil: "Notez la marque et le numéro inscrits sur la tranche de la serrure ou sur la clé : cela accélère le diagnostic et la commande de pièces.",
  },
  {
    slug: "abus",
    name: "ABUS",
    resume: "Fabricant allemand de cadenas, verrous, cylindres et dispositifs de sécurité pour fenêtres et portes.",
    pays: "Allemagne",
    produits: ["Cadenas et antivols", "Cylindres de sécurité", "Verrous de fenêtre et de porte", "Barres et protections"],
    cas: ["Installation d'un cylindre ABUS de sécurité", "Pose de verrous ou de barres de renfort", "Dépannage d'un cadenas ou d'une serrure de cave ou de local", "Reproduction de clés ABUS"],
    conseil: "Pour un cylindre ABUS, indiquez les longueurs intérieure et extérieure (en mm) : nous gagnons du temps et évitons un second passage.",
  },
  {
    slug: "iseo",
    name: "ISEO",
    resume: "Fabricant italien de serrures, cylindres, systèmes de fermeture et solutions de contrôle d'accès.",
    pays: "Italie",
    produits: ["Cylindres et serrures", "Systèmes d'accès et organigrammes de clés", "Quincaillerie de sécurité"],
    cas: ["Remplacement d'un cylindre ISEO", "Mise en place d'un organigramme de clés", "Dépannage de serrure sur porte de local ou de parking", "Reproduction de clés"],
    conseil: "Pour un immeuble ou un local professionnel, un organigramme de clés (clé passe générale + clés particulières) évite de multiplier les clés.",
  },
  {
    slug: "dormakaba",
    name: "dormakaba",
    resume: "Groupe suisse spécialisé dans les systèmes de fermeture, le contrôle d'accès et les ferme-portes.",
    pays: "Suisse",
    produits: ["Contrôle d'accès et lecteurs", "Cylindres et systèmes de clés", "Ferme-portes et automatismes de porte"],
    cas: ["Dépannage de porte avec contrôle d'accès", "Remplacement de cylindre ou de ferme-porte", "Reproduction de clés ou badges (selon système)", "Intervention après dysfonctionnement d'un lecteur"],
    conseil: "Pour un système d'accès, conservez la documentation et les codes du dernier installateur : ils permettent de gérer plus vite les badges et clés.",
  },
  {
    slug: "valente",
    name: "Valente",
    resume: "Marque de serrurerie que nous rencontrons sur des portes d'habitat et de petits locaux.",
    produits: ["Serrures et cylindres", "Serrures de porte palière", "Clés associées"],
    cas: ["Serrure bloquée ou clé cassée", "Remplacement de cylindre", "Ouverture de porte claquée", "Reproduction de clés"],
    conseil: "Si votre serrure est ancienne, un remplacement du cylindre est souvent plus économique et plus sûr qu'une réparation du mécanisme.",
  },
];

export const getMarque = (slug: string) => marques.find((m) => m.slug === slug);
export const marquePath = (slug: string) => `/marques/${slug}`;
