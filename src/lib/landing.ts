import { servicePages, type ServicePage } from "../data/service-pages";
import { zones, type Zone } from "../data/zones";
import { priceGrid } from "../data/pricing";

/** Validation au build des pages service / zone (même logique que les articles). */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validate(): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  const ids = new Set(priceGrid.map((r) => r.id));
  for (const s of servicePages) {
    const id = `Service « ${s.slug} »`;
    if (!SLUG.test(s.slug)) errors.push(`${id} : slug invalide.`);
    if (seen.has("s:" + s.slug)) errors.push(`${id} : slug en double.`);
    seen.add("s:" + s.slug);
    if (s.description.length > 170) errors.push(`${id} : description trop longue (${s.description.length}).`);
    if (s.seoTitle.length > 70) console.warn(`[landing] ${id} : titre SEO long (${s.seoTitle.length}).`);
    for (const p of s.priceIds) if (!ids.has(p)) errors.push(`${id} : priceId inconnu « ${p} ».`);
    for (const r of s.related) if (!servicePages.some((x) => x.slug === r)) errors.push(`${id} : page liée inconnue « ${r} ».`);
    if (s.published && (!s.intro || s.steps.length === 0 || s.faq.length === 0)) errors.push(`${id} : contenu incomplet.`);
  }
  for (const z of zones) {
    const id = `Zone « ${z.slug} »`;
    if (!SLUG.test(z.slug)) errors.push(`${id} : slug invalide.`);
    if (seen.has("z:" + z.slug)) errors.push(`${id} : slug en double.`);
    seen.add("z:" + z.slug);
    if (z.description.length > 170) errors.push(`${id} : description trop longue (${z.description.length}).`);
    for (const n of z.nearby) if (!zones.some((x) => x.slug === n)) errors.push(`${id} : zone voisine inconnue « ${n} ».`);
    if (z.published && (!z.intro.trim() || z.local.length === 0 || z.local.some((l) => !l.trim()))) {
      errors.push(`${id} : publiée sans contenu local propre (intro/local).`);
    }
  }
  return errors;
}

const errors = validate();
if (errors.length) {
  const msg = `Pages service/zone invalides :\n - ${errors.join("\n - ")}`;
  if (import.meta.env.PROD) throw new Error(msg);
  console.error(msg);
}

export const getServicePages = (): ServicePage[] => servicePages.filter((s) => s.published);
export const getServicePage = (slug: string) => getServicePages().find((s) => s.slug === slug);
export const servicePath = (slug: string) => `/services/${slug}`;

export const getZones = (): Zone[] => zones.filter((z) => z.published);
export const getZone = (slug: string) => getZones().find((z) => z.slug === slug);
export const zonePath = (slug: string) => `/zones/${slug}`;
