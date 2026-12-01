import type { CategoryId } from "../data/categories";

/** Métadonnées d'un article du blog (une entrée de src/data/articles.ts). */
export interface Article {
  /** Identifiant = nom du fichier src/content/articles/<slug>.html = fin de l'URL (/articles/<slug>). */
  slug: string;
  /** Titre principal (H1 de la page, données structurées). */
  title: string;
  /** Titre affiché dans l'onglet et sur Google (≈ 60 caractères max). Par défaut : title. */
  seoTitle?: string;
  /** Titre court de la carte sur la page blog. Par défaut : title. */
  cardTitle?: string;
  /** Dernier maillon du fil d'Ariane (Accueil > Blog > …). */
  breadcrumb: string;
  /** Meta description pour Google (idéalement 120 à 160 caractères). */
  description: string;
  /** Texte court sous le titre de la carte sur la page blog. */
  excerpt: string;
  /** Date de publication, format AAAA-MM-JJ. */
  date: string;
  /** Date de dernière mise à jour (AAAA-MM-JJ), si l'article a été retravaillé. */
  updated?: string;
  /** Temps de lecture en minutes. */
  readingTime: number;
  /** Chemin de l'image depuis le dossier public/ (ex. /img/articles/mon-image.webp). */
  image: string;
  /** Catégories (filtres du blog). La première donne l'étiquette colorée de la carte. */
  categories: [CategoryId, ...CategoryId[]];
  /** Affiche l'étiquette « Nouveau » et le filtre « Nouveaux ». */
  isNew?: boolean;
}
