/**
 * Formate la date d'un avis (ISO « AAAA-MM-JJ ») en « novembre 2026 ».
 * Date absolue : un libellé relatif (« il y a 2 mois ») serait faux dès le lendemain du build.
 */
export function formatReviewDate(date: string): string {
  const d = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" }).format(d);
}
