// Web de Quasor (quasor.io): Astro estático, sin adaptador. Vercel sirve `dist/` con el
// `vercel.json` de la raíz (cleanUrls, headers y redirecciones).
//
// · build.format 'file' + trailingSlash 'never': cada página sale como `ruta.html`
//   (`/legal/privacidad` → `dist/legal/privacidad.html`), que es lo que Vercel sirve
//   con cleanUrls y sin barra final. Así las URLs de hoy no cambian.
// · Sin <ClientRouter /> (transiciones de vista): en Zamboni rompió Turnstile.
// · El sitemap sale solo (sitemap-index.xml, con una copia en sitemap.xml). La fecha de cada URL es la del último commit que tocó su
//   fuente; si no hay git (o el clon es corto), la fecha del build.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SITE = 'https://quasor.io';

// De qué archivos sale cada URL (para la fecha del sitemap). Lo que no está acá
// toma `src/pages/<ruta>.astro` o, si no existe, la fecha del build.
const SOURCES = {
  '/': ['src/pages/index.astro', 'src/content/home.ts', 'src/components/home'],
  '/webs': ['public/webs.html'],
  '/inmobiliarias': ['src/pages/inmobiliarias.astro', 'src/content/inmobiliarias.ts', 'src/components/rubro'],
  '/concesionarias': ['src/pages/concesionarias.astro', 'src/content/concesionarias.ts', 'src/components/rubro'],
  '/medir-publicidad': ['src/pages/medir-publicidad.astro', 'src/content/medir-publicidad.ts', 'src/components/publicidad'],
  '/integraciones': ['src/pages/integraciones.astro', 'src/content/integraciones.ts', 'src/components/integraciones'],
  '/integraciones/tokko': ['src/pages/integraciones/tokko.astro', 'src/content/integraciones.ts', 'src/components/integraciones'],
  '/integraciones/meta': ['src/pages/integraciones/meta.astro', 'src/content/integraciones.ts', 'src/components/integraciones'],
  '/integraciones/mercado-libre': ['src/pages/integraciones/mercado-libre.astro', 'src/content/integraciones.ts', 'src/components/integraciones'],
  '/integraciones/google-ads': ['src/pages/integraciones/google-ads.astro', 'src/content/integraciones.ts', 'src/components/integraciones'],
  '/a-medida': ['src/pages/a-medida.astro', 'src/content/a-medida.ts', 'src/components/a-medida'],
};

function gitDate(paths) {
  const existing = paths.filter((p) => existsSync(p));
  if (!existing.length) return null;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...existing], { encoding: 'utf8' }).trim();
    return out ? new Date(out) : null;
  } catch {
    return null;
  }
}

function sourcesFor(path) {
  if (SOURCES[path]) return SOURCES[path];
  if (path.startsWith('/legal/')) return [`legal${path.slice('/legal'.length)}.html`];
  if (path === '/guias') return ['src/pages/guias/index.astro', 'src/guias'];
  if (path.startsWith('/guias/')) return [`src/guias/${path.slice('/guias/'.length)}.md`, 'src/pages/guias/[slug].astro'];
  const page = `src/pages${path}.astro`;
  return existsSync(page) ? [page, `src/content${path}.ts`] : [];
}

// Pares de idioma de las legales: el sitemap los declara como alternativos (hreflang).
const LEGAL_PAIRS = [
  ['/legal/privacidad', '/legal/en/privacy'],
  ['/legal/terminos', '/legal/en/terms'],
  ['/legal/eliminar-datos', '/legal/en/data-deletion'],
];

function alternatesFor(path) {
  const pair = LEGAL_PAIRS.find((p) => p.includes(path));
  if (!pair) return undefined;
  return [
    { lang: 'es-AR', url: SITE + pair[0] },
    { lang: 'en', url: SITE + pair[1] },
    { lang: 'x-default', url: SITE + pair[0] },
  ];
}

// `/sitemap.xml` es la URL que conocen Google y Bing desde la web anterior: se sirve una
// copia del índice que arma @astrojs/sitemap (sitemap-index.xml), así sigue dando 200.
const sitemapXml = {
  name: 'sitemap-xml',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const out = fileURLToPath(dir);
      copyFileSync(out + 'sitemap-index.xml', out + 'sitemap.xml');
    },
  },
};

// Páginas que no van al sitemap: la 404 y /ig (noindex: es la puerta de la bio de Instagram).
const EXCLUDE = new Set(['/404', '/ig', '/amigo', '/mati']);

// HTML que vive tal cual en public/ (no pasa por Astro) y sí se indexa.
const STATIC_PAGES = readdirSync('public')
  .filter((f) => f.endsWith('.html'))
  .map((f) => '/' + f.replace(/\.html$/, ''))
  .filter((p) => !EXCLUDE.has(p));

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file' },
  compressHTML: true,
  devToolbar: { enabled: false },
  prefetch: false,
  integrations: [
    sitemap({
      filter: (page) => { const p = new URL(page).pathname.replace(/\/$/, '') || '/'; return !EXCLUDE.has(p); },
      customPages: STATIC_PAGES.map((p) => SITE + p),
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        const url = path === '/' ? SITE + '/' : SITE + path;
        return {
          ...item,
          url,
          lastmod: (gitDate(sourcesFor(path)) ?? new Date()).toISOString(),
          links: alternatesFor(path),
        };
      },
    }),
    sitemapXml,
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
