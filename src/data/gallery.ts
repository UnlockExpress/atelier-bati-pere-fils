/**
 * GALERIE : lecture automatique du dossier public/galerie/.
 *
 * AJOUTER UNE IMAGE : déposer le fichier (webp, avif, jpg, png, svg) dans l'un des sous-dossiers de public/galerie/ :
 *   serrurerie/  cles/  securite/  metallerie/  entreprise/      (le nom du dossier = la catégorie / le filtre)
 * Puis npm run build. C'est tout : la taille de l'image est lue seule, le titre vient du nom du fichier
 * (« porte-blindee-paris.webp » → « Porte blindee paris »).
 *
 * POUR UN TITRE, UN TEXTE ALTERNATIF OU UN LIEN SOIGNÉS : ajouter une entrée dans src/data/gallery-meta.json
 * (clé = « dossier/fichier.webp »). Conseils : noms de fichiers sans accent ni espace ; poids < 300 Ko ; largeur 1200 px.
 * NOUVELLE CATÉGORIE : créer un sous-dossier et ajouter son libellé dans `galleryCategories` ci-dessous.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import meta from "./gallery-meta.json";

export type GalleryCategory = string;

export const galleryCategories: Record<GalleryCategory, string> = {
  serrurerie: "Serrurerie",
  cles: "Clés, badges & télécommandes",
  securite: "Sécurité & blindage",
  metallerie: "Métallerie & fermetures",
  entreprise: "L'entreprise",
};

export interface GalleryItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  category: GalleryCategory;
  href: string;
  linkLabel: string;
  preview: boolean;
  order: number;
}

interface Meta {
  title?: string;
  alt?: string;
  href?: string;
  linkLabel?: string;
  apercu?: boolean;
  ordre?: number;
}

const ROOT = path.join(process.cwd(), "public", "galerie");
const EXT = /\.(webp|avif|jpe?g|png|svg)$/i;
const metaMap = meta as unknown as Record<string, Meta>;

const humanize = (file: string): string => {
  const t = file.replace(EXT, "").replace(/[-_]+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

async function load(): Promise<GalleryItem[]> {
  if (!fs.existsSync(ROOT)) return [];
  const items: GalleryItem[] = [];
  for (const dir of fs.readdirSync(ROOT, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const file of fs.readdirSync(path.join(ROOT, dir.name))) {
      if (!EXT.test(file)) continue;
      const abs = path.join(ROOT, dir.name, file);
      let width = 1200;
      let height = 800;
      try {
        const info = await sharp(abs).metadata();
        width = info.width ?? width;
        height = info.height ?? height;
      } catch {
        /* image illisible : dimensions par défaut */
      }
      const m = metaMap[`${dir.name}/${file}`] ?? {};
      const title = m.title ?? humanize(file);
      items.push({
        src: `/galerie/${dir.name}/${encodeURIComponent(file)}`,
        width,
        height,
        alt: m.alt ?? `${title} : réalisation Atelier Bati Père & Fils`,
        title,
        category: dir.name,
        href: m.href ?? "/pages/services",
        linkLabel: m.linkLabel ?? "Voir nos prestations",
        preview: Boolean(m.apercu),
        order: m.ordre ?? 1000,
      });
    }
  }
  return items.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, "fr"));
}

export const galleryItems: GalleryItem[] = await load();

/** Catégories présentes (un dossier inconnu s'affiche avec son nom). */
export const galleryFilters: [string, string][] = [...new Set(galleryItems.map((i) => i.category))].map((c) => [
  c,
  galleryCategories[c] ?? humanize(c),
]);

/** Images mises en avant sur l'accueil et la page Interventions (apercu: true), 4 maximum. */
export const galleryPreview: GalleryItem[] = (() => {
  const flagged = galleryItems.filter((i) => i.preview);
  return (flagged.length ? flagged : galleryItems).slice(0, 4);
})();
