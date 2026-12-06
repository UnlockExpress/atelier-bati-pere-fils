import type { APIRoute } from "astro";
import { chatNodes, chatIntents, chatConfig, chatLabels } from "../data/chatbot";
import { destinationsAConfirmer } from "../data/zones-confirm";
import { isFar } from "../data/zones-generator";
import { getZones, getServicePages, servicePath } from "../lib/landing";
import { getArticles, articlePath } from "../lib/articles";
import { lexique } from "../data/lexique";
import { marques, marquePath } from "../data/marques";
import { web3formsKeyDevis } from "../lib/web3forms";

/** Base de connaissances de l'assistant, chargée à la première ouverture du chat (pas dans chaque page). */
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const idOf = (t: string) => "t-" + norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Garde-fou : tout `next` doit exister
for (const [id, n] of Object.entries(chatNodes)) for (const o of n.options ?? []) if (!chatNodes[o.next]) throw new Error(`chatbot : ${id} → nœud inconnu « ${o.next} »`);
for (const i of chatIntents) if (!chatNodes[i.next]) throw new Error(`chatbot : intention → nœud inconnu « ${i.next} »`);

const pages = [
  ...getServicePages().map((s) => ({ t: s.name, h: servicePath(s.slug), k: norm(`${s.name} ${s.description ?? ""}`) })),
  ...getArticles().map((a) => ({ t: a.cardTitle ?? a.title, h: articlePath(a.slug), k: norm(`${a.title} ${a.excerpt}`) })),
  ...marques.map((m) => ({ t: `Serrurier ${m.name}`, h: marquePath(m.slug), k: norm(`${m.name} ${m.resume}`) })),
  ...[
    ["Tarifs", "/pages/tarifs", "tarifs prix grille cout"], ["Simulateur de prix", "/pages/simulateur", "simulateur simulation estimer estimation prix fourchette combien"], ["Devis gratuit", "/pages/devis", "devis gratuit estimation"], ["Avis clients", "/pages/avis-clients", "avis clients note google"],
    ["Galerie", "/pages/galerie", "galerie photos realisations"], ["FAQ", "/pages/faq", "faq questions frequentes"], ["Blog", "/pages/blog", "blog conseils articles"],
    ["Lexique", "/pages/lexique", "lexique definitions termes techniques"], ["Contact", "/pages/contact", "contact telephone whatsapp mail"],
    ["Syndics et copropriétés", "/pages/coproprietes", "syndic copropriete plaquette partenariat"], ["Certifications et assurances", "/pages/certifications-assurances", "assurance certification decennale a2p"],
    ["Zones d'intervention", "/pages/intervention", "zones villes departements intervention"], ["Plan du site", "/pages/plan-du-site", "plan du site"],
    ["Marques", "/pages/marques", "marques serrures vachette picard fichet abus iseo"],
  ].map(([t, h, k]) => ({ t, h, k: norm(`${t} ${k}`) })),
];

export const GET: APIRoute = () => {
  const data = {
    nodes: chatNodes,
    intents: chatIntents,
    labels: chatLabels,
    cfg: chatConfig,
    key: web3formsKeyDevis,
    zones: getZones().map((z) => ({ n: z.name, s: z.slug, p: z.postalCodes ?? [], d: z.type === "departement" ? 1 : 0, f: isFar((z.postalCodes?.[0] ?? "").slice(0, 2), z.slug) ? 1 : 0 })),
    confirm: destinationsAConfirmer.map((d) => ({ c: d.code, n: d.nom, v: d.villes })),
    lexique: lexique.map((t) => ({ t: t.terme, d: t.def, id: idOf(t.terme) })),
    pages,
  };
  return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
