/**
 * Chargement des articles du blog.
 *
 *  - métadonnées : src/data/articles.ts (registre unique)
 *  - contenu     : src/content/articles/<slug>.html (HTML pur, sans en-tête ni pied de page)
 *
 * Les deux sont croisés et contrôlés au build : une erreur de saisie fait échouer
 * `npm run build` avec un message clair, au lieu de publier une page cassée.
 */
import fs from "node:fs";
import path from "node:path";
import { company } from "../data/company";
import { articles as registry } from "../data/articles";
import { categories } from "../data/categories";
import type { Article } from "./article-types";

// Vite charge tous les .html du dossier en texte brut (aucune transformation).
const files = import.meta.glob("../content/articles/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const htmlBySlug = new Map<string, string>(
  Object.entries(files).map(([file, html]) => [
    path.basename(file, ".html"),
    html,
  ]),
);

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validate(list: Article[]): void {
  const errors: string[] = [];
  const warnings: string[] = [];
  const seen = new Set<string>();

  for (const a of list) {
    const id = `« ${a.slug} »`;
    if (!SLUG_RE.test(a.slug))
      errors.push(`${id} : slug invalide (minuscules, chiffres et tirets uniquement).`);
    if (seen.has(a.slug)) errors.push(`${id} : slug en double dans src/data/articles.ts.`);
    seen.add(a.slug);

    if (!htmlBySlug.has(a.slug))
      errors.push(`${id} : fichier src/content/articles/${a.slug}.html introuvable.`);

    if (!DATE_RE.test(a.date) || Number.isNaN(Date.parse(a.date)))
      errors.push(`${id} : date invalide « ${a.date} » (format AAAA-MM-JJ).`);
    if (a.updated && (!DATE_RE.test(a.updated) || Number.isNaN(Date.parse(a.updated))))
      errors.push(`${id} : date de mise à jour invalide « ${a.updated} ».`);

    for (const field of ["title", "seoTitle", "cardTitle", "breadcrumb", "description", "excerpt"] as const) {
      const value = a[field];
      if (typeof value === "string" && /TODO/i.test(value))
        errors.push(`${id} : « ${field} » contient encore un TODO (à rédiger dans src/data/articles.ts).`);
    }
    if (!a.title.trim()) errors.push(`${id} : title vide.`);
    if (!a.breadcrumb.trim()) errors.push(`${id} : breadcrumb vide.`);
    if (!a.excerpt.trim()) errors.push(`${id} : excerpt vide.`);
    if (!Number.isInteger(a.readingTime) || a.readingTime < 1)
      errors.push(`${id} : readingTime doit être un nombre entier de minutes.`);

    if (!a.description.trim()) errors.push(`${id} : description vide (meta description SEO).`);
    else if (/TODO/i.test(a.description)) {
      // déjà signalé plus haut : pas d'avertissement de longueur en plus
    } else if (a.description.length > 170)
      errors.push(`${id} : description trop longue (${a.description.length} caractères, 160 max recommandé).`);
    else if (a.description.length < 90 || a.description.length > 160)
      warnings.push(`${id} : description de ${a.description.length} caractères (idéal : 120 à 160).`);
    if (a.seoTitle && a.seoTitle.length > 70)
      warnings.push(`${id} : seoTitle de ${a.seoTitle.length} caractères (Google coupe vers 60).`);

    if (!a.categories?.length) errors.push(`${id} : au moins une catégorie est requise.`);
    for (const c of a.categories ?? [])
      if (!(c in categories))
        errors.push(`${id} : catégorie inconnue « ${c} » (voir src/data/categories.ts).`);

    if (!fs.existsSync(path.join(process.cwd(), "public", a.image)))
      errors.push(`${id} : image introuvable : public${a.image}`);
  }

  for (const slug of htmlBySlug.keys())
    if (!seen.has(slug))
      errors.push(`Le fichier src/content/articles/${slug}.html n'a pas d'entrée dans src/data/articles.ts.`);

  for (const [slug, html] of htmlBySlug)
    if (/TODO/.test(html))
      errors.push(`« ${slug} » : src/content/articles/${slug}.html contient encore un TODO.`);

  for (const w of warnings) console.warn(`[articles] ⚠ ${w}`);
  if (errors.length) {
    const message = `\n[articles] ${errors.length} erreur(s) dans le registre des articles :\n - ${errors.join("\n - ")}\n`;
    // Build (publication) : on bloque. Dev : on signale sans casser le site pendant que tu écris.
    if (import.meta.env.PROD) throw new Error(message);
    console.error(message);
  }
}

validate(registry);

// Seuls les articles dont le fichier existe sont publiés (en dev, un article en cours d'écriture ne casse rien).
const published = registry.filter((a) => htmlBySlug.has(a.slug));

// ── API ──────────────────────────────────────────────────────────

/** Articles du plus récent au plus ancien (à date égale : ordre du registre). */
export function getArticles(): Article[] {
  return published
    .map((a, i) => ({ a, i }))
    .sort((x, y) => y.a.date.localeCompare(x.a.date) || x.i - y.i)
    .map(({ a }) => a);
}

export function getArticle(slug: string): Article | undefined {
  return published.find((a) => a.slug === slug);
}

/** Contenu HTML brut de l'article (partie sous le titre : introduction + sections). */
export function getArticleHtml(slug: string): string {
  const html = htmlBySlug.get(slug);
  if (html === undefined) throw new Error(`Contenu introuvable pour l'article « ${slug} ».`);
  return html;
}

/** Adresse de l'article sur le site. */
export const articlePath = (slug: string): string => `/articles/${slug}`;
export const articleUrl = (slug: string): string => `${company.url}${articlePath(slug)}`;
/** Ancienne adresse (site en ligne avant la migration) : conservée sous forme de redirection. */
export const legacyArticlePath = (slug: string): string => `/pages/articles/${slug}.html`;

/** URL absolue d'une image du dossier public/ (accents et espaces encodés). */
export const imageUrl = (image: string): string => `${company.url}${encodeURI(image)}`;

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Titre de l'onglet : seoTitle (ou title), avec la marque si elle tient dans ~68 caractères. */
export function seoTitleOf(a: Article): string {
  const base = a.seoTitle ?? a.title;
  const withBrand = `${base} | ${company.nom}`;
  return withBrand.length <= 68 ? withBrand : base;
}
