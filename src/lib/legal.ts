// Las páginas legales se escriben en legal/<ruta>.html (con <main id="doc">) y Astro las
// arma con el layout del sitio: de cada archivo se toma solo el contenido del <main>, el
// <title>, la description, el robots y los hreflang. Así el texto legal se edita en un
// solo lugar, la barra y el pie siguen a la web nueva, y el build no reescribe nunca
// esos archivos. scripts/check-legal.mjs valida lo mismo antes del build.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LEGAL_DOCS } from '../site.js';

export type LegalDoc = {
  /** Ruta pública: /legal/privacidad, /legal/en/privacy */
  href: string;
  /** Lo que va después de /legal/: privacidad, en/privacy */
  slug: string;
  lang: 'es' | 'en';
  title: string;
  description: string;
  robots: string;
  alternates: { lang: string; href: string }[];
  html: string;
  /** El mismo documento en el otro idioma. */
  other: { href: string; label: string };
};

const attr = (tag: string, name: string) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? '';
const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export function readLegal(href: string): LegalDoc {
  const slug = href.replace(/^\/legal\//, '');
  const file = join(process.cwd(), 'legal', `${slug}.html`);
  const src = readFileSync(file, 'utf8');

  const main = src.match(/<main id="doc">([\s\S]*?)<\/main>/);
  if (!main) throw new Error(`${file}: falta <main id="doc">`);
  const title = src.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
  if (!title) throw new Error(`${file}: falta <title>`);
  const descTag = src.match(/<meta name="description"[^>]*>/)?.[0];
  if (!descTag) throw new Error(`${file}: falta la meta description`);
  const robotsTag = src.match(/<meta name="robots"[^>]*>/)?.[0];
  const alternates = [...src.matchAll(/<link rel="alternate" hreflang="[^"]+" href="[^"]+"\s*\/?>/g)].map((m) => ({
    lang: attr(m[0], 'hreflang'),
    href: attr(m[0], 'href'),
  }));

  const pair = LEGAL_DOCS.find((d) => d.es.href === href || d.en.href === href);
  if (!pair) throw new Error(`${href} no está en LEGAL_DOCS (src/site.js)`);
  const lang = pair.es.href === href ? 'es' : 'en';
  const other = lang === 'es'
    ? { href: pair.en.href, label: 'English version' }
    : { href: pair.es.href, label: 'Versión en castellano' };

  return {
    href,
    slug,
    lang,
    title: decode(title),
    description: decode(attr(descTag, 'content')),
    robots: robotsTag ? attr(robotsTag, 'content') : 'index, follow',
    alternates,
    html: main[1],
    other,
  };
}

export function allLegalHrefs(): string[] {
  return LEGAL_DOCS.flatMap((d) => [d.es.href, d.en.href]);
}
