/**
 * Génère public/docs/plaquette-syndics.pdf à partir de la page /pages/plaquette-syndics.
 * Usage : npm run build && npm run plaquette   (puis committer le PDF)
 * Nécessite Playwright + Chromium : npx playwright install chromium (une seule fois, hors dépendances du site).
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const out = path.resolve("public/docs/plaquette-syndics.pdf");
if (!fs.existsSync(path.join(dist, "pages/plaquette-syndics.html"))) {
  console.error("dist/ introuvable : lancez d'abord `npm run build`.");
  process.exit(1);
}
let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("Playwright absent. Installez-le temporairement : npm i --no-save playwright && npx playwright install chromium");
  process.exit(1);
}

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let f = path.join(dist, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = f + ".html";
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": types[path.extname(f)] ?? "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const port = server.address().port;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`http://localhost:${port}/pages/plaquette-syndics`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
fs.mkdirSync(path.dirname(out), { recursive: true });
await page.pdf({ path: out, format: "A4", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await browser.close();
server.close();
console.log("PDF écrit :", out, `(${(fs.statSync(out).size / 1024).toFixed(0)} Ko)`);
