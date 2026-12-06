import fs from "node:fs";
import http from "node:http";
import path from "node:path";

export const DIST = path.resolve("dist");

/** Toutes les pages HTML de dist (chemins absolus). */
export function htmlFiles(dir = DIST, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== ".prerender") htmlFiles(p, out); }
    else if (p.endsWith(".html")) out.push(p);
  }
  return out;
}

/** URL publique ("/zones/paris") → fichier de dist, ou null. Reproduit GitHub Pages (build.format = file). */
export function resolveUrl(url) {
  const clean = decodeURIComponent(url.split("#")[0].split("?")[0]);
  const candidates = clean === "/" ? ["index.html"] : [clean.slice(1), `${clean.slice(1)}.html`, path.join(clean.slice(1), "index.html")];
  for (const c of candidates) {
    const f = path.join(DIST, c);
    if (f.startsWith(DIST) && fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  return null;
}

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".avif": "image/avif", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };

/** Petit serveur statique pour les tests de navigateur. */
export function serve(port = 0) {
  const server = http.createServer((req, res) => {
    const f = resolveUrl(req.url ?? "/");
    if (!f) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("404"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] ?? "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((ok) => server.listen(port, "127.0.0.1", () => ok({ server, url: `http://127.0.0.1:${server.address().port}` })));
}
