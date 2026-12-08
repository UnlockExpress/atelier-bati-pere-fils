/**
 * Construit le JSON-LD FAQPage à partir du balisage de la page elle-même
 * (blocs .faq-card > .faq-question / .faq-answer) : le schéma ne peut donc pas diverger du texte visible.
 * Usage : import src from "./faq.astro?raw"; const json = faqJsonLd(src);
 */
import { fromPrice, euro, nightSurchargePercent, paiement } from "../data/pricing";
import { company } from "../data/company";
import { reviewStats } from "../data/reviews";

/** Résout les expressions de prix de faq.astro ({f("id")}, {nightSurchargePercent}) pour le JSON-LD. */
const resolve = (h: string): string =>
  h.replace(/\{f\("([a-z0-9-]+)"\)\}/g, (_m, id: string) => euro(fromPrice(id))).replace(/\{nightSurchargePercent\}/g, String(nightSurchargePercent))
    .replace(/\{company\.telephone\}/g, company.telephone)
    .replace(/\{reviewStats\.rating\.toFixed\(1\)\}/g, reviewStats.rating.toFixed(1))
    .replace(/\{paiement\.long\}/g, paiement.long);

const clean = (html: string): string =>
  resolve(html)
    .replace(/\{\s*" "\s*\}/g, " ")
    .replace(/<br\s*\/?>/g, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

export function faqJsonLd(source: string): string | null {
  const re =
    /<div class="faq-question">\s*<span[^>]*>([\s\S]*?)<\/span>\s*<\/div>[\s\S]*?<div class="faq-answer">([\s\S]*?)<\/div>\s*<\/div>/g;
  const seen = new Set<string>();
  const items: { "@type": "Question"; name: string; acceptedAnswer: { "@type": "Answer"; text: string } }[] = [];
  for (const m of source.matchAll(re)) {
    const name = clean(m[1]);
    const text = clean(m[2]);
    if (!name || !text || seen.has(name)) continue;
    seen.add(name);
    items.push({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } });
  }
  if (items.length === 0) return null;
  return JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items }).replace(/</g, "\\u003c");
}
