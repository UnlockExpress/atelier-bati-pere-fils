// Génère public/css/icons.css (icônes Font Awesome Free en SVG/CSS mask, uniquement celles utilisées).
// Usage : npm i --no-save @fortawesome/fontawesome-free@6.5.2 && node scripts/build-icons.mjs
// Licence des icônes : CC BY 4.0 (Font Awesome Free) — mention dans public/css/icons.css.
import fs from "node:fs"; import path from "node:path";
const fa = path.resolve("node_modules/@fortawesome/fontawesome-free");
const css = fs.readFileSync(fa + "/css/all.css", "utf8");
const code = {}; for (const m of css.matchAll(/((?:\.fa-[a-z0-9-]+::?before,?\s*)+)\{\s*content:\s*"\\([0-9a-f]+)"/g)) for (const n of m[1].matchAll(/\.fa-([a-z0-9-]+)::?before/g)) code[n[1]] = m[2];
const roots = ["src", "public/js", "public/css"]; const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.(astro|ts|js|html|css)$/.test(f.name) && !p.endsWith("icons.css")) files.push(p); } })(roots[0]);
for (const r of roots.slice(1)) (function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.(js|css|html)$/.test(f.name) && !p.endsWith("icons.css")) files.push(p); } })(r);
const used = new Map(); // "style:name"
const util = new Set(["fa-solid", "fa-regular", "fa-brands", "fa-fw", "fa-rotate-180", "fa-spin", "fa-lg", "fa-xs", "fa-sm", "fa-2x", "fa-3x"]);
for (const f of files) for (const m of fs.readFileSync(f, "utf8").matchAll(/class(?:Name)?=["'`]([^"'`]*\bfa[a-z]?\b[^"'`]*|[^"'`]*\bfa-[^"'`]*)["'`]/g)) {
  const toks = m[1].split(/\s+/); const style = toks.some((t) => t === "fa-brands" || t === "fab") ? "brands" : toks.some((t) => t === "fa-regular" || t === "far") ? "regular" : "solid";
  for (const t of toks) if (t.startsWith("fa-") && !util.has(t) && !/^fa-(\d|[2-9]x|spin|pulse|flip)/.test(t)) used.set(style + ":" + t.slice(3), 1);
}
// toutes les chaînes « fa-solid fa-x » dans les données (hors attribut class)
for (const f of files) for (const m of fs.readFileSync(f, "utf8").matchAll(/\b(fa-solid|fa-regular|fa-brands|fas|far|fab)\s+fa-([a-z0-9-]+)/g)) used.set((m[1].match(/brands|fab/) ? "brands" : m[1].match(/regular|far/) ? "regular" : "solid") + ":" + m[2], 1);
const byCode = {}; for (const st of ["solid", "regular", "brands"]) for (const f of fs.readdirSync(`${fa}/svgs/${st}`)) { const n = f.replace(".svg", ""); if (code[n]) byCode[st + ":" + code[n]] = f; }
const sel = { solid: ":is(.fa-solid,.fas,.fa)", regular: ":is(.fa-regular,.far)", brands: ":is(.fa-brands,.fab)" };
let out = `/* Icônes Font Awesome Free 6.5 (CC BY 4.0, fontawesome.com/license/free) — fichier GÉNÉRÉ par scripts/build-icons.mjs : ne pas modifier à la main.\n   Remplace le CDN : uniquement les icônes utilisées sont embarquées. */\n:is(.fa-solid,.fas,.fa,.fa-regular,.far,.fa-brands,.fab){display:inline-block;width:1em;height:1em;vertical-align:-.125em;background-color:currentColor;-webkit-mask:var(--fa) center/contain no-repeat;mask:var(--fa) center/contain no-repeat;font-style:normal;line-height:1;flex:none}\n.fa-rotate-180{transform:rotate(180deg)}\n.fa-fw{width:1.25em;text-align:center}\n`;
const missing = []; let n = 0;
for (const key of [...used.keys()].sort()) {
  let [st, name] = key.split(":"); const c = code[name]; if (!c) { missing.push(key); continue; }
  let file = byCode[st + ":" + c]; let useSt = st;
  if (!file && st === "regular") { file = byCode["solid:" + c]; useSt = "solid"; }
  if (!file) { missing.push(key); continue; }
  let svg = fs.readFileSync(`${fa}/svgs/${useSt}/${file}`, "utf8").replace(/<!--.*?-->/gs, "").trim().replace(/\s+/g, " ");
  const uri = "data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29");
  out += `${sel[st]}.fa-${name}{--fa:url("${uri}")}\n`; n++;
}
fs.writeFileSync("public/css/icons.css", out);
console.log(n, "icônes,", Math.round(out.length / 1024), "Ko", missing.length ? "manquantes: " + missing : "");
