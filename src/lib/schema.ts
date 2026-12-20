// JSON-LD por tipo de página (informe 02 §6, requisito 6).
// · Organization + WebSite: en todas las páginas (siteGraph, lo pone src/layouts/Base.astro).
// · SoftwareApplication: en la home, /inmobiliarias y /concesionarias.
// · FAQPage: lo emite src/components/Faq.astro con las MISMAS preguntas que muestra.
// · BreadcrumbList: lo arma src/layouts/Pagina.astro con las migas de cada página interna.
// · Service: para /webs y /a-medida.
// Todo sin precio ni calificaciones: no publicamos montos (manual, regla 4).
import { CONTACT, SITE_URL } from '../site.js';

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export type Schema = Record<string, unknown>;

/** Organization + WebSite, en un solo @graph: va en todas las páginas. */
export function siteGraph(): Schema {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'Quasor',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        description:
          'CRM para inmobiliarias y concesionarias de Argentina. Cada consulta llega al vendedor que le toca y queda atada al anuncio que la trajo.',
        email: CONTACT.email,
        telephone: CONTACT.phoneSchema,
        address: { '@type': 'PostalAddress', addressLocality: 'Mar del Plata', addressRegion: 'Buenos Aires', addressCountry: 'AR' },
        areaServed: 'AR',
        sameAs: [CONTACT.instagram],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            telephone: CONTACT.phoneSchema,
            email: CONTACT.email,
            availableLanguage: ['Spanish'],
            areaServed: 'AR',
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        name: 'Quasor',
        url: `${SITE_URL}/`,
        inLanguage: 'es-AR',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

/**
 * El producto. En la home y en las páginas de rubro (cambian `audience` y `url`).
 * Solo funciones en producción. Sin `offers`, `aggregateRating` ni `review`: no hay
 * precios publicados ni reseñas (y por eso Google no muestra el resultado enriquecido
 * de software: es una decisión, no un error).
 */
export function softwareApplication(opts: { url?: string; audience?: string } = {}): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    // Un @id por página: cada una declara su url y su audiencia.
    '@id': `${opts.url ?? SITE_URL + '/'}#software`,
    name: 'Quasor',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'CRM',
    operatingSystem: 'Web',
    url: opts.url ?? `${SITE_URL}/`,
    inLanguage: 'es-AR',
    description:
      'CRM para inmobiliarias y concesionarias. Junta las consultas de Meta, Google Ads, Mercado Libre, Tokko y la web, las asigna al vendedor que le toca y mide el costo por consulta y por venta de cada campaña.',
    featureList: [
      'Consultas de Meta Lead Ads, Google Ads, Mercado Libre, Tokko Broker (inmobiliarias) y formularios web',
      'Asignación automática por porcentajes, sucursal y campaña, con reasignación si no se contacta a tiempo',
      'Gasto de Meta y Google atado a cada campaña: costo por consulta y costo por venta',
      'Tablero de oportunidades por etapa',
      'Resultados por vendedor y por equipo, con objetivos del mes',
      'Concesionarias: presupuestos con plan de ahorro y leasing que avisan cuando se abren, permutas con tasación, boleto de reserva y reporte para la terminal',
      'Inmobiliarias: tasaciones, pedidos de búsqueda, llaves y reparto de comisiones',
      'Quasor IA: preguntas en castellano sobre los datos de la empresa',
      'Instalable en el celular, con avisos push',
    ],
    audience: { '@type': 'BusinessAudience', audienceType: opts.audience ?? 'Inmobiliarias y concesionarias' },
    provider: { '@id': ORG_ID },
  };
}

export function service(opts: { name: string; description: string; url: string }): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    areaServed: 'AR',
    provider: { '@id': ORG_ID },
  };
}

export type Crumb = { label: string; href?: string };

/** Migas: Inicio › … › página actual. La última no lleva link. */
export function breadcrumbList(crumbs: Crumb[], currentUrl: string): Schema {
  const all = [{ label: 'Inicio', href: '/' }, ...crumbs];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: i === all.length - 1 ? currentUrl : new URL(c.href ?? '/', SITE_URL).href,
    })),
  };
}

/** Una guía de /guias: Article con la organización como autora y editora. */
export function articulo(opts: { titulo: string; descripcion: string; url: string; publicado: Date; actualizado?: Date; palabras: number; seccion: string }): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${opts.url}#articulo`,
    headline: opts.titulo,
    description: opts.descripcion,
    url: opts.url,
    mainEntityOfPage: opts.url,
    inLanguage: 'es-AR',
    datePublished: opts.publicado.toISOString().slice(0, 10),
    dateModified: (opts.actualizado ?? opts.publicado).toISOString().slice(0, 10),
    wordCount: opts.palabras,
    articleSection: opts.seccion,
    image: `${SITE_URL}/og-image.jpg`,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': SITE_ID },
  };
}

export type FaqItem = { q: string; a: string };

export function faqPage(items: FaqItem[]): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

/** Serializa para <script type="application/ld+json">, sin que un «</script>» en un texto rompa el HTML. */
export function jsonLd(data: Schema): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
