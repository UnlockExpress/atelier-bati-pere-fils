/**
 * Mise en forme SEO des articles, appliquée à la construction du site (le fichier HTML source n'est pas modifié).
 *
 *  - une hiérarchie de titres propre : 1 seul <h1> (celui de la page), puis <h2> pour chaque section, <h3> dessous ;
 *  - des sections sémantiques (<section aria-labelledby>) avec ancres et sommaire cliquable ;
 *  - les encadrés d'appel à l'action ne sont plus des titres (pas de <h3> avant le premier <h2>) ;
 *  - tableaux accessibles (légende, scope, conteneur défilant sur mobile) ;
 *  - icônes décoratives masquées aux lecteurs d'écran, images chargées en différé ;
 *  - maillage interne : premier mot-clé de chaque prestation et de chaque ville relié à sa page.
 *
 * Un nouvel article profite de tout cela sans rien faire.
 */

export interface LinkRule {
  /** Adresse de la page cible. */
  href: string;
  /** Expression (source de RegExp) cherchée dans le texte courant, insensible à la casse. */
  pattern: string;
}

export interface EnhanceOptions {
  rules: LinkRule[];
  /** Nombre maximal de liens internes ajoutés dans le corps d'un article. */
  maxLinks?: number;
  /** Nombre minimal de sections pour afficher un sommaire. */
  tocMin?: number;
}

export interface EnhanceResult {
  html: string;
  /** Pages liées automatiquement (pour le bloc « Pour aller plus loin »). */
  linked: string[];
  toc: { id: string; text: string }[];
}

/** Blocs de page qui sont des appels à l'action et non des sections de contenu. */
const CTA_BLOCKS = new Set(["footer-urgence", "contact-urgence"]);
const VOID = new Set(["br", "img", "hr", "input", "meta", "link", "source", "col", "wbr"]);
const NO_LINK_INSIDE = new Set(["a", "h1", "h2", "h3", "h4", "h5", "h6", "button", "th", "caption", "script", "style"]);

type Token =
  | { kind: "text"; raw: string }
  | { kind: "comment"; raw: string }
  | { kind: "tag"; raw: string; name: string; closing: boolean; selfClosing: boolean };

const TAG_RE = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;

function tokenize(html: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const m of html.matchAll(TAG_RE)) {
    const index = m.index ?? 0;
    if (index > last) tokens.push({ kind: "text", raw: html.slice(last, index) });
    if (m[0].startsWith("<!--")) {
      tokens.push({ kind: "comment", raw: m[0] });
    } else {
      const name = m[2].toLowerCase();
      tokens.push({
        kind: "tag",
        raw: m[0],
        name,
        closing: m[1] === "/",
        selfClosing: VOID.has(name) || m[3].trimEnd().endsWith("/"),
      });
    }
    last = index + m[0].length;
  }
  if (last < html.length) tokens.push({ kind: "text", raw: html.slice(last) });
  return tokens;
}

const stripTags = (s: string): string => s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
const escapeAttr = (s: string): string => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

export function slugifyHeading(text: string): string {
  return (
    text
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase()
      .slice(0, 60) || "section"
  );
}

const getClass = (raw: string): string => /\sclass="([^"]*)"/.exec(raw)?.[1] ?? "";

function withAttr(raw: string, attr: string): string {
  return raw.replace(/\/?>$/, (end) => ` ${attr}${end}`);
}

export function enhanceArticle(source: string, options: EnhanceOptions): EnhanceResult {
  const { rules, maxLinks = 8, tocMin = 3 } = options;
  const tokens = tokenize(source.replace(/<(\/?)h1\b/gi, "<$1h2"));

  // ── Passe 1 : blocs de premier niveau et premier titre de chacun ──────────────
  interface Block { start: number; end: number; name: string; cls: string; cta: boolean; headingIdx: number[] }
  const blocks: Block[] = [];
  let depth = 0;
  let current: Block | null = null;
  tokens.forEach((t, i) => {
    if (t.kind !== "tag" || t.selfClosing) return;
    if (!t.closing) {
      if (depth === 0) {
        const cls = getClass(t.raw);
        current = { start: i, end: i, name: t.name, cls, cta: cls.split(/\s+/).some((c) => CTA_BLOCKS.has(c)), headingIdx: [] };
        blocks.push(current);
      }
      if (/^h[1-6]$/.test(t.name) && current) current.headingIdx.push(i);
      depth++;
    } else {
      depth--;
      if (depth === 0 && current) current.end = i;
    }
  });

  // ── Passe 2 : niveaux de titres, identifiants, sections ───────────────────────
  const used = new Set<string>();
  const toc: { id: string; text: string }[] = [];
  const headingText = (idx: number): string => {
    let out = "";
    for (let j = idx + 1; j < tokens.length; j++) {
      const t = tokens[j];
      if (t.kind === "tag" && t.closing && /^h[1-6]$/.test(t.name)) break;
      if (t.kind === "text") out += t.raw;
    }
    return out.replace(/\s+/g, " ").trim();
  };
  const uniqueId = (text: string): string => {
    let id = slugifyHeading(text.replace(/^[^\p{L}\p{N}]+/u, ""));
    let n = 2;
    const base = id;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id);
    return id;
  };

  const out: (string | null)[] = tokens.map((t) => t.raw);
  const closeOf = new Map<number, string>(); // index de fermeture de titre → balise de remplacement

  for (const b of blocks) {
    const isBlockTag = b.name === "div" || b.name === "section";
    let sectionId: string | null = null;

    b.headingIdx.forEach((hi, n) => {
      const text = headingText(hi);
      // fermeture correspondante
      let ci = hi + 1;
      while (!(tokens[ci].kind === "tag" && (tokens[ci] as { closing: boolean; name: string }).closing && /^h[1-6]$/.test((tokens[ci] as { name: string }).name))) ci++;

      if (b.cta) {
        out[hi] = '<p class="urgence-title">';
        out[ci] = "</p>";
        return;
      }
      const level = n === 0 ? 2 : 3;
      let attrs = (tokens[hi] as { raw: string }).raw.replace(/^<h[1-6]/i, "").replace(/>$/, "");
      if (level === 2) {
        const id = uniqueId(text);
        if (!n) sectionId = id;
        toc.push({ id, text: stripTags(text).replace(/^[^\p{L}\p{N}]+/u, "") });
        attrs = attrs.replace(/\sid="[^"]*"/, "") + ` id="${id}"`;
      }
      out[hi] = `<h${level}${attrs}>`;
      out[ci] = `</h${level}>`;
    });

    if (isBlockTag && b.name === "div" && !b.cta) {
      const open = tokens[b.start] as { raw: string };
      out[b.start] = open.raw.replace(/^<div/i, "<section") .replace(/>$/, sectionId ? ` aria-labelledby="${sectionId}">` : ">");
      out[b.end] = "</section>";
    }
  }

  // ── Passe 3 : tableaux, icônes, images, liens internes ────────────────────────
  const stack: string[] = [];
  let lastH2 = "";
  const linked: string[] = [];
  let linkCount = 0;
  const compiled = rules.map((r) => ({ ...r, re: new RegExp(`(?<![\\p{L}\\p{N}])(?:${r.pattern})(?![\\p{L}\\p{N}])`, "iu") }));
  let firstTableRow = false;

  const linkText = (text: string): string => {
    if (linkCount >= maxLinks) return text;
    let segments: { t: string; done: boolean }[] = [{ t: text, done: false }];
    for (const rule of compiled) {
      if (linkCount >= maxLinks || linked.includes(rule.href)) continue;
      for (let s = 0; s < segments.length; s++) {
        const seg = segments[s];
        if (seg.done) continue;
        const m = rule.re.exec(seg.t);
        if (!m) continue;
        const before = seg.t.slice(0, m.index);
        const after = seg.t.slice(m.index + m[0].length);
        segments.splice(s, 1,
          { t: before, done: false },
          { t: `<a href="${rule.href}">${m[0]}</a>`, done: true },
          { t: after, done: false });
        linked.push(rule.href);
        linkCount++;
        break;
      }
    }
    return segments.map((s) => s.t).join("");
  };

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.kind === "text") {
      const inLinkable = stack.some((n) => n === "p" || n === "li") && !stack.some((n) => NO_LINK_INSIDE.has(n));
      if (inLinkable && out[i] === t.raw) out[i] = linkText(t.raw);
      continue;
    }
    if (t.kind !== "tag") continue;

    if (/^h[1-6]$/.test(t.name) && !t.closing && /^<h2/i.test(out[i] ?? "")) {
      lastH2 = headingText(i);
    }

    if (!t.closing && t.name === "i" && /fa-/.test(t.raw) && !/aria-hidden/.test(t.raw)) {
      out[i] = withAttr(t.raw, 'aria-hidden="true"');
    }
    if (!t.closing && t.name === "img") {
      let raw = t.raw;
      if (!/\sloading=/.test(raw)) raw = withAttr(raw, 'loading="lazy"');
      if (!/\sdecoding=/.test(raw)) raw = withAttr(raw, 'decoding="async"');
      out[i] = raw;
    }
    if (t.name === "table") {
      if (!t.closing) {
        const label = escapeAttr(stripTags(lastH2) || "Tableau");
        out[i] = `<div class="table-wrap" role="region" tabindex="0" aria-label="Tableau : ${label}"><table><caption class="sr-only">${label}</caption>`;
        firstTableRow = true;
      } else {
        out[i] = "</table></div>";
      }
    }
    if (t.name === "th" && !t.closing && !/scope=/.test(t.raw)) {
      out[i] = withAttr(t.raw, `scope="${firstTableRow ? "col" : "row"}"`);
    }
    if (t.name === "tr" && t.closing) firstTableRow = false;

    if (!t.selfClosing) {
      if (!t.closing) stack.push(t.name);
      else if (stack.lastIndexOf(t.name) !== -1) stack.length = stack.lastIndexOf(t.name);
    }
  }

  let html = out.join("");

  // ── Sommaire : après l'introduction ───────────────────────────────────────────
  if (toc.length >= tocMin) {
    const nav =
      `<nav class="toc" aria-label="Sommaire de l'article"><p class="toc-title">Dans cet article</p><ol>` +
      toc.map((e) => `<li><a href="#${e.id}">${e.text}</a></li>`).join("") +
      `</ol></nav>`;
    const intro = /<p class="intro">[\s\S]*?<\/p>/.exec(html);
    html = intro ? html.slice(0, intro.index + intro[0].length) + nav + html.slice(intro.index + intro[0].length) : nav + html;
  }

  return { html, linked, toc };
}
