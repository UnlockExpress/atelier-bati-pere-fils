/**
 * Dates relatives « à la Google » (« il y a 2 mois »).
 *
 * Google n'affiche que « il y a N unité » (arrondi vers le bas). On enregistre le texte copié (`ago`) et la date
 * de copie (`capturedAt`) ; on en déduit une date estimée = milieu de la plage possible. Ensuite l'affichage est
 * recalculé à chaque visite à partir de cette date : « il y a 2 mois » devient « il y a 8 mois » six mois plus tard.
 */

export type AgoUnit = "minute" | "hour" | "day" | "week" | "month" | "year";

const DAY = 86_400_000;
const UNIT_DAYS: Record<AgoUnit, number> = {
  minute: 0,
  hour: 0,
  day: 1,
  week: 7,
  month: 30.4375,
  year: 365.25,
};

const WORDS: Record<string, number> = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12 };
const UNITS: [RegExp, AgoUnit][] = [
  [/^minutes?$/, "minute"],
  [/^heures?$/, "hour"],
  [/^jours?$/, "day"],
  [/^semaines?$/, "week"],
  [/^mois$/, "month"],
  [/^(an|ans|année|années)$/, "year"],
];

/** « il y a 2 mois », « il y a une semaine », « Il y a un an »… → { value, unit } (null si non reconnu). */
export function parseAgo(text: string): { value: number; unit: AgoUnit } | null {
  const m = text
    .toLowerCase()
    .normalize("NFC")
    .match(/il y a\s+(\d+|[a-zé]+)\s+([a-zéû]+)/);
  if (!m) return null;
  const value = /^\d+$/.test(m[1]) ? parseInt(m[1], 10) : WORDS[m[1]];
  const unit = UNITS.find(([re]) => re.test(m[2]))?.[1];
  if (!value || !unit) return null;
  return { value, unit };
}

/** Date estimée (AAAA-MM-JJ) d'un avis affiché « ago » à la date `capturedAt`. Milieu de la plage d'arrondi de Google. */
export function estimateDate(ago: string, capturedAt: string): string {
  const p = parseAgo(ago);
  if (!p) throw new Error(`Date relative non reconnue : « ${ago} » (attendu : « il y a 2 mois », « il y a une semaine »…)`);
  const base = new Date(`${capturedAt}T12:00:00Z`).getTime();
  if (Number.isNaN(base)) throw new Error(`capturedAt invalide : « ${capturedAt} »`);
  const days = (p.value + 0.5) * UNIT_DAYS[p.unit];
  return new Date(base - days * DAY).toISOString().slice(0, 10);
}

const plural = (n: number, one: string, many: string) => (n === 1 ? `il y a ${one}` : `il y a ${n} ${many}`);

/** « il y a 3 jours / une semaine / 2 mois / un an » pour une date donnée, par rapport à `now`. */
export function relativeFr(date: string | Date, now: Date = new Date()): string {
  const t = typeof date === "string" ? new Date(`${date}T12:00:00Z`) : date;
  const days = Math.floor((now.getTime() - t.getTime()) / DAY);
  if (!Number.isFinite(days)) return "";
  if (days < 1) return "aujourd'hui";
  if (days < 7) return plural(days, "un jour", "jours");
  if (days < 35) return plural(Math.floor(days / 7), "une semaine", "semaines");
  if (days < 365) return plural(Math.max(1, Math.floor(days / 30.4375)), "un mois", "mois");
  return plural(Math.max(1, Math.floor(days / 365.25)), "un an", "ans");
}
