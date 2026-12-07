#!/usr/bin/env node
/**
 * Crée un nouvel article : le fichier de contenu + son entrée dans le registre.
 *
 *   npm run article:new -- mon-slug "Titre de l'article"
 *   npm run article:new -- mon-slug "Titre" --cat=securite --minutes=8 --date=2026-12-01
 *
 * Ensuite : rédiger src/content/articles/<slug>.html, compléter les TODO dans
 * src/data/articles.ts, déposer l'image dans public/img/articles/. Le build vérifie le tout.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registryFile = path.join(root, "src/data/articles.ts");
const categoriesFile = path.join(root, "src/data/categories.ts");
const contentDir = path.join(root, "src/content/articles");
const MARKER = "// <<NOUVEAUX ARTICLES : le script article:new insère ici>>";

const fail = (message) => {
  console.error(`\n✗ ${message}\n`);
  process.exit(1);
};

// ── Arguments ────────────────────────────────────────────────
const positional = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const flags = Object.fromEntries(
  process.argv
    .slice(2)
    .filter((a) => a.startsWith("--"))
    .map((a) => {
      const [key, ...rest] = a.slice(2).split("=");
      return [key, rest.join("=")];
    }),
);
const [slug, title] = positional;

if (!slug || !title)
  fail('Usage : npm run article:new -- <slug> "<Titre>" [--cat=conseils] [--minutes=6] [--date=AAAA-MM-JJ]');
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
  fail(`Slug invalide « ${slug} » : minuscules, chiffres et tirets uniquement (ex. porte-claquee-que-faire).`);

const categoryIds = [...fs.readFileSync(categoriesFile, "utf8").matchAll(/^ {2}(\w+): \{ label/gm)].map((m) => m[1]);
const category = flags.cat || "conseils";
if (!categoryIds.includes(category))
  fail(`Catégorie « ${category} » inconnue. Choix : ${categoryIds.join(", ")}.`);

const today = new Date().toLocaleDateString("sv-SE"); // AAAA-MM-JJ, heure locale
const date = flags.date || today;
if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) fail(`Date invalide « ${date} » (AAAA-MM-JJ).`);
const minutes = parseInt(flags.minutes ?? "5", 10);
if (!Number.isInteger(minutes) || minutes < 1) fail("--minutes doit être un nombre entier.");

// ── Contrôles ────────────────────────────────────────────────
const contentFile = path.join(contentDir, `${slug}.html`);
const registry = fs.readFileSync(registryFile, "utf8");
if (fs.existsSync(contentFile)) fail(`Le fichier src/content/articles/${slug}.html existe déjà.`);
if (registry.includes(`slug: "${slug}"`)) fail(`Un article « ${slug} » existe déjà dans src/data/articles.ts.`);
if (!registry.includes(MARKER))
  fail(`Repère introuvable dans src/data/articles.ts. Ajoute la ligne suivante juste après « export const articles: Article[] = [ » :\n  ${MARKER}`);

// ── Création ─────────────────────────────────────────────────
const q = (s) => JSON.stringify(s);
const body = `<!-- Contenu de l'article, en HTML. Le titre (h1), la date, le fil d'Ariane, le header et le footer sont ajoutés automatiquement. -->
<p class="intro">
    TODO : introduction de l'article (2 à 3 phrases).
</p>

<section>
    <h2>TODO : premier titre de section</h2>
    <p>TODO : contenu.</p>
</section>
`;
const entry = `  {
    slug: ${q(slug)},
    title: ${q(title)},
    // seoTitle: "…",  // optionnel : titre court pour Google (≈ 60 caractères), par défaut = title
    breadcrumb: ${q(title)}, // dernier maillon du fil d'Ariane : version courte du titre
    description: "TODO : meta description pour Google (120 à 160 caractères)",
    excerpt: "TODO : résumé de 1 à 2 lignes affiché sur la carte du blog",
    date: ${q(date)},
    readingTime: ${minutes},
    image: ${q(`/img/articles/${slug}.webp`)},
    categories: [${q(category)}],
    isNew: true,
  },
`;

fs.writeFileSync(contentFile, body, "utf8");
fs.writeFileSync(registryFile, registry.replace(MARKER, `${MARKER}\n${entry.trimEnd()}`), "utf8");

console.log(`
✓ Article « ${slug} » créé.

À faire maintenant :
  1. rédiger le contenu      → src/content/articles/${slug}.html
  2. compléter les TODO      → src/data/articles.ts  (description, excerpt, breadcrumb…)
  3. ajouter l'image         → public/img/articles/${slug}.webp
  4. vérifier                → npm run dev   puis ouvrir /articles/${slug}

Le build refuse de publier tant qu'un TODO ou l'image manque. L'article sera ajouté tout seul
à la page blog, aux filtres et à la pagination (${category}).
`);
