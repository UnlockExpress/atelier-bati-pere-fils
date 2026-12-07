// Garde-fou après build : échoue si une page publie « undefined », « [object Object] » ou « NaN » dans son texte visible
// (bug typique d'un gabarit ou d'une donnée manquante).
import fs from "node:fs"; import path from "node:path";
const bad = []; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith(".html")) {
  const t = fs.readFileSync(p, "utf8").replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");
  const m = t.match(/\bundefined\b|\[object Object\]|\bNaN\b/); if (m) bad.push(`${path.relative("dist", p)} → ${m[0]}`); } } })("dist");
if (bad.length) { console.error("[check-dist] contenu invalide :\n" + bad.slice(0, 20).join("\n")); process.exit(1); }
console.log("[check-dist] OK : aucun « undefined » / « [object Object] » / « NaN »");
