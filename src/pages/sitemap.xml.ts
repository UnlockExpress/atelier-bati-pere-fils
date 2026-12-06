import type { APIRoute } from "astro";
import { company } from "../data/company";
import { getArticles, articlePath } from "../lib/articles";
import { marques, marquePath } from "../data/marques";
import { doubleCleVilles, doubleClePath } from "../data/double-cle";
import { getServicePages, servicePath, getZones, zonePath } from "../lib/landing";

/**
 * Sitemap généré automatiquement :
 *  - l'accueil et toute page `src/pages/pages/*.astro` (une nouvelle page est détectée seule) ;
 *  - tous les articles publiés (lastmod = date de mise à jour, sinon de publication).
 * Les anciennes URLs `/pages/articles/*.html` (redirections noindex) n'y figurent pas.
 */

/** Pages à ne PAS mettre dans le sitemap (ex. "/pages/merci"). */
const EXCLUDED = new Set<string>(["/pages/merci", "/pages/plaquette-syndics", "/pages/demande-avis"]);

const staticModules = import.meta.glob("./pages/*.astro");

const abs = (path: string) => new URL(path, company.url).href;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

interface Entry {
  loc: string;
  lastmod?: string;
  priority?: number;
}

export const GET: APIRoute = () => {
  const entries: Entry[] = [{ loc: abs("/"), priority: 1.0 }];

  for (const file of Object.keys(staticModules)) {
    const name = file.replace("./pages/", "").replace(".astro", "");
    const path = `/pages/${name}`;
    if (EXCLUDED.has(path)) continue;
    const priority = ["services", "tarifs", "intervention", "devis"].includes(name)
      ? 0.9
      : name === "blog" || name === "galerie"
        ? 0.8
        : ["mention", "cgv", "confidentialite"].includes(name)
          ? 0.3
          : 0.6;
    entries.push({ loc: abs(path), priority });
  }

  for (const p of getServicePages()) entries.push({ loc: abs(servicePath(p.slug)), priority: 0.9 });
  for (const m of marques) entries.push({ loc: abs(marquePath(m.slug)), priority: 0.6 });
  for (const z of getZones()) entries.push({ loc: abs(zonePath(z.slug)), priority: 0.8 });
  for (const v of doubleCleVilles) entries.push({ loc: abs(doubleClePath(v.slug)), priority: 0.7 });

  for (const a of getArticles()) {
    entries.push({ loc: abs(articlePath(a.slug)), lastmod: a.updated ?? a.date, priority: 0.7 });
  }

  const body = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${esc(e.loc)}</loc>\n${e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>\n` : ""}${
          e.priority !== undefined ? `    <priority>${e.priority.toFixed(1)}</priority>\n` : ""
        }  </url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
