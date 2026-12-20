// Navegación, pie y datos de contacto del sitio — fuente ÚNICA.
//
// Lo leen la barra (src/components/Nav.astro), el pie (src/components/Footer.astro),
// la hoja de «Pedí una demo» (src/lib/demo.ts), el JSON-LD (src/lib/schema.ts) y las
// páginas legales, que se arman con el mismo layout que el resto: cuando cambia un
// link acá, cambia en todas las páginas a la vez.
//
// Las páginas de la V1 que todavía no existen ya están enlazadas (PLAN.md, «Páginas
// de la V1»): se construyen con src/layouts/Pagina.astro (ver docs/web.md).

export const SITE_URL = 'https://quasor.io';
export const APP_URL = 'https://quasor.app';

export const CONTACT = {
  email: 'ventas@quasor.io',
  whatsappNumber: '5492235515498',
  whatsappLabel: '223 551-5498',
  phoneSchema: '+54-9-223-551-5498',
  instagram: 'https://www.instagram.com/quasortech/',
  instagramHandle: '@quasortech',
  city: 'Mar del Plata, Argentina',
};

/** La barra: 4 links, «Ingresar» y el botón de demo. */
export const NAV = [
  { href: '/inmobiliarias', label: 'Inmobiliarias' },
  { href: '/concesionarias', label: 'Concesionarias' },
  { href: '/medir-publicidad', label: 'Medir la publicidad' },
  { href: '/integraciones', label: 'Integraciones' },
  { href: '/guias', label: 'Guías' },
];

/** Columnas del pie (contenido/global.md §2). Legales va aparte: sale de LEGAL_DOCS. */
export const FOOTER_COLUMNS = [
  {
    title: 'Producto',
    links: [
      { href: '/', label: 'Inicio' },
      { href: '/inmobiliarias', label: 'Inmobiliarias' },
      { href: '/concesionarias', label: 'Concesionarias' },
      { href: '/medir-publicidad', label: 'Medir la publicidad' },
      { href: '/guias', label: 'Guías' },
    ],
  },
  {
    title: 'Integraciones',
    links: [
      { href: '/integraciones', label: 'Todas' },
      { href: '/integraciones/tokko', label: 'Tokko + Quasor' },
      { href: '/integraciones/meta', label: 'Meta' },
      { href: '/integraciones/mercado-libre', label: 'Mercado Libre' },
      { href: '/integraciones/google-ads', label: 'Google Ads' },
    ],
  },
  {
    title: 'Servicios',
    links: [
      { href: '/a-medida', label: 'A medida' },
      { href: '/webs', label: 'Webs para negocios' },
    ],
  },
  {
    title: 'Contacto',
    links: [
      { href: `https://wa.me/${CONTACT.whatsappNumber}`, label: `WhatsApp ${CONTACT.whatsappLabel}`, external: true },
      { href: `mailto:${CONTACT.email}`, label: CONTACT.email },
      { href: CONTACT.instagram, label: `Instagram ${CONTACT.instagramHandle}`, external: true },
      { href: APP_URL, label: 'Ingresar', ingresar: true },
    ],
  },
];

// Los legales viven una sola vez. Cada documento se declara con sus DOS idiomas
// juntos: el par es↔en no se puede desalinear. De acá salen las rutas que arma
// src/pages/legal/[...slug].astro (fuente: legal/<ruta>.html) y los links del pie.
export const LEGAL_DOCS = [
  {
    es: { href: '/legal/privacidad', label: 'Privacidad' },
    en: { href: '/legal/en/privacy', label: 'Privacy policy' },
  },
  {
    es: { href: '/legal/terminos', label: 'Términos' },
    en: { href: '/legal/en/terms', label: 'Terms' },
  },
  {
    es: { href: '/legal/eliminar-datos', label: 'Eliminar mis datos' },
    en: { href: '/legal/en/data-deletion', label: 'Data deletion' },
  },
];

/** Los legales de un idioma, como links del pie. */
export const legalLinks = (lang = 'es') => LEGAL_DOCS.map((doc) => doc[lang]);

/** Los seis legales (primero los de castellano): la columna «Legales» del pie. */
export const allLegalLinks = () => [...legalLinks('es'), ...legalLinks('en')];
