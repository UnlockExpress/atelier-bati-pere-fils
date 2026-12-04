import { priceGrid, fromPrice, euro, range, nightRange } from "../data/pricing";
import { articlePrices } from "../data/article-prices";

/**
 * Remplace les jetons de prix d'un texte (articles, FAQ…) par les valeurs centralisées :
 *  {{jour:id}}  fourchette jour de la grille   → « 120 – 180 € »
 *  {{nuit:id}}  fourchette nuit/week-end       → « 180 – 270 € »
 *  {{from:id}}  prix « à partir de »           → « 120€ »
 *  {{p:clé}}    valeur de src/data/article-prices.ts
 */
export function resolvePrices(text: string): string {
  return text.replace(/\{\{(jour|nuit|from|p):([a-z0-9-]+)\}\}/g, (_m, kind: string, id: string) => {
    if (kind === "p") {
      const v = articlePrices[id];
      if (v === undefined) throw new Error(`Jeton de prix inconnu : {{p:${id}}} (src/data/article-prices.ts)`);
      return v;
    }
    if (kind === "from") return euro(fromPrice(id));
    const row = priceGrid.find((r) => r.id === id);
    if (!row) throw new Error(`Jeton de prix inconnu : {{${kind}:${id}}} (src/data/pricing.ts)`);
    return range(kind === "jour" ? row.day : nightRange(row));
  });
}
