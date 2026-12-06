// Après `astro build` : images responsives. Pour chaque <img src="/img/…" | "/galerie/…"> des pages générées :
//  - ajoute width/height réels s'ils manquent (évite les sauts de mise en page) ;
//  - génère dans dist/ des variantes 400 / 800 / 1200 px (même format ; jpg/png → webp) ;
//  - ajoute srcset + sizes (le navigateur télécharge la taille utile).
// Les originaux dans public/ ne sont pas modifiés. Fichiers générés nommés « nom-w800.webp ».
import fs from "node:fs"; import path from "node:path"; import sharp from "sharp";
const dist = path.resolve("dist"); const WIDTHS = [400, 800, 1200];
const htmlFiles = []; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith(".html")) htmlFiles.push(p); } })(dist);
const info = new Map(); // src → { w, h, variants:[{w,url}] }
async function prepare(src) {
  if (info.has(src)) return info.get(src);
  const file = path.join(dist, decodeURI(src)); let res = null;
  if (/\.svg$/i.test(file)) { info.set(src, null); return null; }
  try {
    const meta = await sharp(file).metadata(); const ext = path.extname(file).toLowerCase();
    const outExt = [".webp", ".avif"].includes(ext) ? ext : ".webp"; const base = src.slice(0, -ext.length);
    const variants = [];
    for (const w of WIDTHS) {
      if (w >= meta.width * 0.9) continue; // inutile d'agrandir ou de répéter l'original
      const url = `${base}-w${w}${outExt}`;
      let img = sharp(file).resize({ width: w });
      img = outExt === ".avif" ? img.avif({ quality: 55 }) : img.webp({ quality: 78 });
      await img.toFile(path.join(dist, decodeURI(url))); variants.push({ w, url });
    }
    res = { w: meta.width, h: meta.height, variants };
  } catch { res = null; }
  info.set(src, res); return res;
}
const sizesFor = (tag) => /fetchpriority="high"/.test(tag) ? "(min-width: 1100px) 800px, 100vw"
  : /galerie/.test(tag) ? "(min-width: 1100px) 380px, (min-width: 600px) 45vw, 100vw"
  : "(min-width: 1100px) 400px, (min-width: 700px) 45vw, 100vw";
let n = 0, withSet = 0;
for (const f of htmlFiles) {
  let html = fs.readFileSync(f, "utf8"); const tags = [...new Set(html.match(/<img\b[^>]*>/g) ?? [])]; let changed = false;
  for (const tag of tags) {
    const src = /\ssrc="(\/(?:img|galerie)\/[^"]+)"/.exec(tag)?.[1]; if (!src || /\ssrcset=/.test(tag)) continue;
    const meta = await prepare(src); if (!meta) continue;
    let out = tag.replace(/\/?>$/, "");
    if (!/\swidth=/.test(tag) && !/\sheight=/.test(tag)) out += ` width="${meta.w}" height="${meta.h}"`;
    if (meta.variants.length) {
      const set = [...meta.variants.map((v) => `${v.url} ${v.w}w`), `${src} ${meta.w}w`].join(", ");
      out += ` srcset="${set}"`; if (!/\ssizes=/.test(tag)) out += ` sizes="${sizesFor(tag)}"`; withSet++;
    }
    out += tag.endsWith("/>") ? " />" : ">"; html = html.split(tag).join(out); changed = true; n++;
  }
  if (changed) fs.writeFileSync(f, html);
}
const count = [...info.values()].reduce((a, m) => a + (m?.variants.length ?? 0), 0);
console.log(`[responsive-images] ${n} balises <img> enrichies, ${count} variantes générées`);
