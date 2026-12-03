/**
 * Maillage interne automatique des articles : le premier mot-clé trouvé pour chaque page cible est relié à cette page.
 * Pour relier un nouveau mot-clé, ajouter une ligne `{ href, pattern }` (pattern = expression régulière, sans accents manquants).
 * Règles : un lien par page cible, jamais dans un titre ni dans un lien existant, 8 liens maximum par article.
 */
import { getZones, servicePath, zonePath } from "../lib/landing";
import type { LinkRule } from "../lib/article-enhance";

const service = (slug: string, pattern: string): LinkRule => ({ href: servicePath(slug), pattern });

export const serviceRules: LinkRule[] = [
  service("blindage-porte", "portes? blindées?|blindage"),
  service("remplacement-cylindre", "cylindres?"),
  service("serrure-bloquee-cle-cassee", "clés? cassées?|clefs? cassées?|serrures? bloquées?"),
  service("volets-roulants", "volets? roulants?"),
  service("rideaux-metalliques", "rideaux? métalliques?"),
  service("cornieres-anti-pince", "cornières?"),
  service("serrure-multipoints", "serrures? multipoints?|serrures? (?:3|5) points|multipoints"),
  service("ouverture-porte", "portes? claquées?|ouverture de porte"),
  service("apres-effraction", "après (?:une )?effraction|cambriolages?"),
  service("vitrerie-urgence", "vitres? cassées?|vitrerie|vitrages?"),
  service("reproduction-cles", "doubles? de clés?|reproduction de clés?|reproduire (?:une|des|vos) clés?"),
  service("syndics-copropriete", "syndics?|copropriétés?"),
  service("porte-palliere", "portes? palières?"),
  service("controle-acces-badges", "contrôles? d[’']accès|badges?"),
  service("metallerie-soudure", "soudure|métallerie"),
  service("changement-serrure", "changer (?:la|votre|une) serrure|changement de serrure|remplacement de serrure"),
  service("agences-immobilieres", "agences? immobilières?"),
];

export function zoneRules(): LinkRule[] {
  const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return getZones()
    .filter((z) => z.type !== "departement")
    .map((z) => {
      const base = escape(z.name);
      // « Paris 15e » est souvent écrit « Paris 15 » ou « Paris 15ème »
      const pattern = z.type === "arrondissement" ? `${base.replace(/e$/, "")}(?:e|ème)?` : base;
      return { href: zonePath(z.slug), pattern };
    });
}

export const articleLinkRules = (): LinkRule[] => [...serviceRules, ...zoneRules()];
