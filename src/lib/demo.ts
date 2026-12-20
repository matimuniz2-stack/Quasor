// «Pedí una demo»: el único CTA del sitio.
//
// El botón es un link a WhatsApp con el mensaje corto: sin JS funciona igual. Con JS se
// abre la hoja de 2 toques (rubro y vendedores) y el mensaje sale armado. Todos arrancan
// con «DEMO.» porque es la palabra que dispara la respuesta automática de WhatsApp
// Business, y dicen de qué página vienen: así se sabe qué trajo la charla.
import { CONTACT } from '../site.js';

export type Rubro = 'inmobiliaria' | 'concesionaria';
export type Vendedores = '1-3' | '4-10' | 'mas-de-10';

export const RUBROS: { value: Rubro; label: string; texto: string }[] = [
  { value: 'inmobiliaria', label: 'Propiedades · Inmobiliaria', texto: 'una inmobiliaria' },
  { value: 'concesionaria', label: 'Autos · Concesionaria', texto: 'una concesionaria' },
];

export const VENDEDORES: { value: Vendedores; label: string; texto: string }[] = [
  { value: '1-3', label: '1 a 3', texto: '1 a 3 vendedores' },
  { value: '4-10', label: '4 a 10', texto: '4 a 10 vendedores' },
  { value: 'mas-de-10', label: 'Más de 10', texto: 'más de 10 vendedores' },
];

/** El mensaje corto: sin JS o salteando la hoja. */
export const SHORT_MESSAGE = 'DEMO. Hola, vengo de la web de Quasor y quiero ver la demo.';

/** Cuánto dura la demo. Un solo lugar: lo usan la home, el cierre y las preguntas. */
export const DEMO_MINUTOS = 30;

// «De dónde» viene la persona, según la página (la primera que coincide).
const DE_DONDE: [RegExp, string][] = [
  [/^\/inmobiliarias/, 'vi la página de inmobiliarias de Quasor'],
  [/^\/concesionarias/, 'vi la página de concesionarias de Quasor'],
  [/^\/medir-publicidad/, 'vi cómo Quasor mide la publicidad'],
  [/^\/integraciones\/tokko/, 'vi la página de Tokko + Quasor'],
  [/^\/integraciones\/meta/, 'vi la integración de Quasor con Meta'],
  [/^\/integraciones\/mercado-libre/, 'vi la integración de Quasor con Mercado Libre'],
  [/^\/integraciones\/google-ads/, 'vi la integración de Quasor con Google Ads'],
  [/^\/integraciones/, 'vi las integraciones de Quasor'],
  [/^\/a-medida/, 'vi los desarrollos a medida de Quasor'],
];
const DE_DONDE_DEFAULT = 'vengo de la web de Quasor';

export function waUrl(text: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function deDonde(pathname: string): string {
  const path = pathname.replace(/\.html$/, '');
  return DE_DONDE.find(([re]) => re.test(path))?.[1] ?? DE_DONDE_DEFAULT;
}

/** El mensaje corto de una página: el link sin JS y «Prefiero escribir sin completar esto».
 *  «DEMO. Hola, {de dónde} y quiero ver la demo.» (en la home da SHORT_MESSAGE). */
export function shortMessage(pathname: string): string {
  return `DEMO. Hola, ${deDonde(pathname)} y quiero ver la demo.`;
}

/** «DEMO. Hola, {de dónde}. Tengo {rubro} con {vendedores} y quiero ver la demo.» */
export function demoMessage(pathname: string, rubro: Rubro, vendedores: Vendedores): string {
  const r = RUBROS.find((x) => x.value === rubro)!;
  const v = VENDEDORES.find((x) => x.value === vendedores)!;
  return `DEMO. Hola, ${deDonde(pathname)}. Tengo ${r.texto} con ${v.texto} y quiero ver la demo.`;
}

const sinResponderTexto = (sinResponder: number) => {
  const n = new Intl.NumberFormat('es-AR').format(sinResponder);
  return sinResponder <= 1
    ? 'se me queda sin responder más o menos 1 consulta por mes'
    : `se me quedan sin responder unas ${n} consultas por mes`;
};

/** Desde la calculadora de /medir-publicidad: lleva las consultas sin contestar. Sin
 *  rubro ni vendedores es el de «Prefiero escribir sin completar esto». */
export function calculadoraMessage(sinResponder: number, rubro?: Rubro, vendedores?: Vendedores): string {
  const base = `DEMO. Hola, hice la cuenta en la web: ${sinResponderTexto(sinResponder)}.`;
  if (!rubro || !vendedores) return `${base} Quiero ver la demo.`;
  const r = RUBROS.find((x) => x.value === rubro)!;
  const v = VENDEDORES.find((x) => x.value === vendedores)!;
  return `${base} Tengo ${r.texto} con ${v.texto} y quiero ver la demo.`;
}
