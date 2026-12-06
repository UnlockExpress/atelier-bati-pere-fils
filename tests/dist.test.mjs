/**
 * Tests statiques du site construit (npm run build d'abord). Aucune dépendance : node --test.
 *   npm test
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { DIST, htmlFiles, resolveUrl } from "./helpers.mjs";

const pages = htmlFiles().map((f) => ({ f, rel: f.slice(DIST.length), html: fs.readFileSync(f, "utf8") }));
const indexable = pages.filter((p) => !/name="robots"[^>]*noindex/i.test(p.html) && !/^\/(404|pages\/articles)/.test(p.rel));

test("le site contient des pages", () => assert.ok(pages.length > 100, `seulement ${pages.length} pages`));

test("chaque page indexable a un title, une description et un seul h1", () => {
  const bad = [];
  for (const p of indexable) {
    const title = /<title>([^<]+)<\/title>/.exec(p.html)?.[1] ?? "";
    const desc = /<meta[^>]+name="description"[^>]+content="([^"]*)"/.exec(p.html)?.[1] ?? "";
    const h1 = (p.html.match(/<h1[\s>]/g) ?? []).length;
    if (!title || title.length > 75) bad.push(`${p.rel} : title (${title.length})`);
    if (desc.length < 50 || desc.length > 200) bad.push(`${p.rel} : description (${desc.length})`);
    if (h1 !== 1) bad.push(`${p.rel} : ${h1} balises h1`);
  }
  assert.deepEqual(bad, []);
});

test("aucun lien interne cassé", () => {
  const bad = new Set();
  for (const p of pages) {
    for (const m of p.html.matchAll(/\s(?:href|src)="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
      const url = m[1];
      if (url.startsWith("//") || /\.(pdf)$/i.test(url) && false) continue;
      if (!resolveUrl(url)) bad.add(`${p.rel} → ${url}`);
    }
  }
  assert.deepEqual([...bad].slice(0, 20), []);
});

test("toutes les URL du sitemap existent", () => {
  const xml = fs.readFileSync(`${DIST}/sitemap.xml`, "utf8");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  assert.ok(urls.length > 100);
  assert.deepEqual(urls.filter((u) => !resolveUrl(u)), []);
});

test("pas de texte cassé (undefined, [object Object], NaN)", () => {
  const bad = pages.filter((p) => /undefined|\[object Object\]|>NaN</.test(p.html.replace(/<script[\s\S]*?<\/script>/g, ""))).map((p) => p.rel);
  assert.deepEqual(bad, []);
});

test("le simulateur et la grille tarifaire sont présents", () => {
  const sim = fs.readFileSync(`${DIST}/pages/simulateur.html`, "utf8");
  assert.match(sim, /id="sim-data"/);
  const tarifs = fs.readFileSync(`${DIST}/pages/tarifs.html`, "utf8");
  assert.match(tarifs, /Porte claquée/);
});

test("la base du chatbot est valide", () => {
  const d = JSON.parse(fs.readFileSync(`${DIST}/chatbot-data.json`, "utf8"));
  assert.ok(d.nodes.start && d.nodes.inconnu, "nœuds start / inconnu manquants");
  assert.ok(d.zones.length > 100 && d.confirm.length >= 7);
  for (const [id, n] of Object.entries(d.nodes)) for (const o of n.options ?? []) assert.ok(d.nodes[o.next] || o.next === "start", `nœud « ${id} » → « ${o.next} » inconnu`);
});

test("les pages « double de clé » et les départements 77 / 60 existent", () => {
  for (const u of ["/double-de-cle/montreuil", "/double-de-cle/neuilly-sur-marne", "/double-de-cle/noisy-le-grand", "/zones/seine-et-marne-77", "/zones/oise-60", "/zones/beauvais"]) assert.ok(resolveUrl(u), u);
});

test("l'outil interne de demande d'avis n'est pas indexé", () => {
  const html = fs.readFileSync(`${DIST}/pages/demande-avis.html`, "utf8");
  assert.match(html, /noindex/);
  assert.ok(!fs.readFileSync(`${DIST}/sitemap.xml`, "utf8").includes("demande-avis"));
});
