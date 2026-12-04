// Après `astro build` : fusionne, par page, les feuilles de style locales (/css/, /font/, /vendor/aos/, /_astro/)
// en UN seul fichier minifié (ordre de chargement conservé = cascade identique).
// Les pages qui chargent le même ensemble partagent le même fichier (mis en cache par le navigateur).
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto";
import { bundle } from "lightningcss";
const dist = path.resolve("dist");
const htmlFiles = []; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith(".html")) htmlFiles.push(p); } })(dist);
const linkRe = /<link\b[^>]*>/g;
const isLocalSheet = (tag) => /rel=["']?stylesheet/.test(tag) && /href=["']\/(?:css\/[^"']+|font\/stylesheet|vendor\/aos\/aos|_astro\/[^"']+)\.css["']/.test(tag);
const hrefOf = (tag) => /href=["']([^"']+)["']/.exec(tag)[1];
const cache = new Map(); let before = 0, after = 0, pages = 0;
for (const f of htmlFiles) {
  let html = fs.readFileSync(f, "utf8");
  const tags = (html.match(linkRe) ?? []).filter(isLocalSheet);
  if (tags.length < 2) continue;
  const hrefs = tags.map(hrefOf); const key = hrefs.join("|");
  if (!cache.has(key)) {
    const entry = path.join(dist, "css", "__entry.css");
    fs.writeFileSync(entry, hrefs.map((h) => `@import "${path.relative(path.dirname(entry), path.join(dist, h)).split(path.sep).join("/")}";`).join("\n"));
    const { code } = bundle({ filename: entry, minify: true });
    fs.unlinkSync(entry);
    const name = `/css/b-${crypto.createHash("sha1").update(code).digest("hex").slice(0, 8)}.css`;
    fs.writeFileSync(path.join(dist, name), code);
    cache.set(key, { name, size: code.length, src: hrefs.reduce((n, h) => n + fs.statSync(path.join(dist, h)).size, 0) });
  }
  const { name, size, src } = cache.get(key); before += src; after += size; pages++;
  let first = true;
  html = html.replace(linkRe, (t) => (isLocalSheet(t) ? (first ? ((first = false), `<link rel="stylesheet" href="${name}" />`) : "") : t));
  fs.writeFileSync(f, html);
}
console.log(`[bundle-css] ${pages} pages, ${cache.size} bundles ; ${Math.round(before / pages / 1024)} Ko → ${Math.round(after / pages / 1024)} Ko par page (moyenne)`);
