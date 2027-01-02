// Textos y datos de ejemplo de /inmobiliarias. La fuente es
// QUASOR/documentacion/web-2026-12/contenido/inmobiliarias.md (textos verificados contra el CRM).
// La página (src/pages/inmobiliarias.astro) solo ordena lo que hay acá.
//
// Reglas de los datos de ejemplo (docs/web.md e informe 03 §6.3):
// · Personas: nombre y la inicial del apellido. Barrios, no direcciones. Sin fechas fijas:
//   las fechas de las figuras se calculan en el navegador contra el día de la visita.
// · Las cuentas cierran: totales, repartos y el resumen se CALCULAN abajo, no se escriben.
// · Cada figura lleva «datos de ejemplo» pegado.
import { DEMO_MINUTOS } from '../lib/demo';
import type { FaqItem } from '../lib/schema';

export const meta = {
  title: 'CRM para inmobiliarias en Argentina, con Tokko · Quasor',
  description:
    'CRM inmobiliario para Argentina: Quasor trae las consultas de Tokko (con Zonaprop y Argenprop), Meta, Google y tu web, las reparte y sigue cada visita.',
  url: 'https://quasor.io/inmobiliarias',
  audience: 'Inmobiliarias',
};

const usd = (n: number) => 'USD ' + Math.round(n).toLocaleString('es-AR');

/* ------------------------------------------------------------------ 1 · hero */
export const hero = {
  h1: 'CRM para inmobiliarias.',
  h1Soft: 'Cada consulta, con su vendedor.',
  lead: 'Seguís con Tokko. Quasor reparte cada consulta, sigue cada visita y te dice qué campaña terminó en venta.',
  // La notificación que le llega al vendedor (título y «lead · propiedad · canal», como la app).
  // Los dos avisos que manda la app al vendedor, con el cuerpo como lo arma: «lead · propiedad · canal».
  avisos: [
    { app: 'Quasor', cuando: 'ahora', titulo: 'Nuevo lead asignado', cuerpo: 'Julián C. · Casa 4 amb con jardín en Los Troncos · Zonaprop' },
    { app: 'Quasor', cuando: 'hace 2 h', titulo: 'Volvió a consultar', cuerpo: 'Carla M. · Depto 2 amb en Playa Grande · Argenprop' },
  ],
};

/* ------------------------------------------------------------ 2 · tokko + quasor */
export const tokko = {
  title: 'Tokko publica.',
  soft: 'Quasor reparte, sigue y mide.',
  texto: [
    'Cada 30 minutos entran las consultas de Tokko, con su portal: Zonaprop o Argenprop. Cada hora se actualizan tus propiedades.',
    'Las consultas de Mercado Libre también te siguen llegando por Tokko. Conectar Mercado Libre sirve para que cada publicación quede vinculada a su propiedad.',
    'El gasto de Meta y Google se reparte entre las propiedades de cada anuncio: ves cuánto te cuesta cada consulta de cada una.',
  ],
  link: { href: '/medir-publicidad', label: 'Cómo se mide la publicidad' },
  columnas: ['En Tokko', 'En Quasor'] as [string, string],
  filas: [
    ['Cargás y publicás tus propiedades', 'La consulta le llega al vendedor que le toca'],
    ['Salen en Zonaprop, Argenprop y tu web', 'Le suena en el celular y la contesta por WhatsApp'],
    ['Te llegan las consultas', 'Se agenda la visita y se sigue hasta la venta concretada'],
    ['', 'Ves cuánto te cuesta cada venta, por campaña'],
  ] as [string, string][],
};

/* ------------------------------------------------------------------ 3 · reparto */
const LEAD = { nombre: 'Julián', inicial: 'C.' };
const VENDEDORA = 'Lucía F.';
const PROPIEDAD = 'Casa 4 amb con jardín en Los Troncos';

export const reparto = {
  title: 'Se reparte solo,',
  soft: 'y al vendedor le suena el celular.',
  texto: [
    'Definís qué porcentaje recibe cada vendedor. Quasor reparte así y le avisa con el nombre, la propiedad y el canal.',
    'Si activás un plazo, la consulta que no se contacta a tiempo pasa al siguiente. Antes de que venza, Quasor le avisa al que la tiene.',
  ],
  toque: {
    title: 'Un toque y el mensaje ya está escrito.',
    texto: [
      'El vendedor toca WhatsApp y se abre el chat con el mensaje armado. Quasor marca la consulta como contactada.',
    ],
    // La plantilla de fábrica de inmobiliaria, con los datos del ejemplo (la empresa la puede editar).
    mensaje: [
      `Hola ${LEAD.nombre}, soy ${VENDEDORA} Gracias por hacer tu consulta a Inmobiliaria Demo.`,
      `Te escribo por ${PROPIEDAD} (link).`,
      '¿Te interesaría coordinar una visita?',
    ],
  },
};

/* --------------------------------------------------------------- 4 · seguimiento */
export const seguimiento = {
  title: 'Cada venta avanza por etapas,',
  soft: 'y ves dónde se traba.',
  texto: [
    'Las etapas vienen armadas para una inmobiliaria y las podés cambiar. Cada oportunidad muestra los días que lleva sin movimiento.',
    'Si el cliente vuelve a ver la misma propiedad, se suma como revisita, sin abrir otra oportunidad.',
  ],
  // Las etapas de fábrica, en orden. «Cerrado sin venta» va aparte.
  etapas: ['Interesado', 'Visita agendada', 'Visitó la propiedad', 'Reservó', 'Cierre en curso', 'Venta concretada'],
  cerrada: 'Cerrado sin venta',
  // Una oportunidad de ejemplo, parada en «Visitó la propiedad».
  ficha: { en: 2, nombre: 'Julián C. · Casa en Los Troncos', nota: '4 días sin movimiento' },
};

/* ---------------------------------------------------- 5 · pedidos y tasaciones */
// Pedidos, tasaciones y llaves: tres renglones cortos dentro del bloque de seguimiento.
export const pedidos = {
  columnas: [
    { titulo: 'Pedidos', texto: ['Quasor cruza lo que busca cada cliente con tus propiedades: «Cumple 3 de 4».'] },
    { titulo: 'Tasaciones', texto: ['De Solicitada a Captada, con PDF y comparables. La propiedad captada se crea sola.'] },
    { titulo: 'Llaves', texto: ['Sabés dónde está cada llave y quién la tiene.'] },
  ],
};

/* ------------------------------------------------- 6 · informe para el propietario */
// Consultas por canal en el período: el total, la fuente principal y el resumen salen de acá.
const FUENTES = [
  { fuente: 'Zonaprop', n: 10 },
  { fuente: 'Argenprop', n: 4 },
  { fuente: 'Tokko Broker', n: 2 },
  { fuente: 'Sitio Web', n: 2 },
];
const CONSULTAS = FUENTES.reduce((a, f) => a + f.n, 0);
const CONSULTAS_ANTES = 11;
const VISITAS = 5;
const VISITAS_ANTES = 3;
const top = [...FUENTES].sort((a, b) => b.n - a.n)[0];
const plural = (n: number, uno: string, varios: string) => (n === 1 ? uno : varios);
const delta = (n: number) => (n > 0 ? `+${n}` : String(n));

export const informe = {
  title: 'Le mandás al propietario',
  soft: 'cómo viene su propiedad.',
  texto: [
    'Consultas, por dónde llegaron, visitas y cuántos interesados hay en cada etapa. Quasor redacta el resumen y vos lo editás.',
    'Lo mandás por link o en PDF, y ves cuántas veces lo abrieron.',
  ],
  hoja: {
    empresa: 'Inmobiliaria Demo',
    encabezado: 'Informe de gestión',
    propiedad: PROPIEDAD,
    preparadoPara: 'Ana y Jorge P.',
    kpis: [
      { label: 'Consultas', valor: CONSULTAS, cambio: `${delta(CONSULTAS - CONSULTAS_ANTES)} vs. período anterior` },
      { label: 'Visitas', valor: VISITAS, cambio: `${delta(VISITAS - VISITAS_ANTES)} vs. período anterior` },
    ],
    // Las mismas frases que redacta la app (plantillas del informe), con los números de arriba.
    resumen: [
      `${PROPIEDAD} recibió ${CONSULTAS} ${plural(CONSULTAS, 'consulta', 'consultas')}.`,
      `En el período anterior habían sido ${CONSULTAS_ANTES}.`,
      `La mayoría llegó por ${top.fuente} (${top.n}).`,
      `Tuvo ${VISITAS} ${plural(VISITAS, 'visita', 'visitas')}.`,
    ].join(' '),
    fuentesTitulo: 'Por dónde consultaron',
    fuentes: FUENTES.map((f) => ({ ...f, ancho: f.n / top.n })),
    aperturas: 3,
    venceEnDias: 20,
  },
};

/* --------------------------------------------------- 8 · ventas y comisiones */
// El reparto de una venta: los importes salen de la comisión bruta y los porcentajes.
const PRECIO = 78_000;
const COMISION = PRECIO * 0.03;
const SPLITS = [
  { grupo: 'Vendedores', destinatario: VENDEDORA, rol: 'Agente vendedor', pct: 30 },
  { grupo: 'Compradores', destinatario: 'Martín R.', rol: 'Agente comprador', pct: 20 },
  { grupo: 'Intermediarios', destinatario: 'Oficina', rol: 'Oficina', pct: 50 },
];

export const ventas = {
  title: 'Cada venta con su comisión repartida.',
  texto: [
    'Repartís la comisión entre vendedores, compradores e intermediarios, hasta tres por grupo. Cargás el porcentaje o el importe, y el otro se calcula.',
    'Ponés objetivos por vendedor y ves cómo viene cada uno en el mes.',
  ],
  ficha: {
    titulo: 'Detalles de la venta',
    propiedad: 'Departamento 2 amb en Plaza Colón',
    precioLabel: 'Precio final de venta',
    precio: usd(PRECIO),
    comisionLabel: 'Comisión bruta',
    comision: usd(COMISION),
    columnas: ['Destinatario', 'Rol', '% bruto', 'Importe'],
    grupos: ['Vendedores', 'Compradores', 'Intermediarios'].map((g) => ({
      nombre: g,
      filas: SPLITS.filter((s) => s.grupo === g).map((s) => ({
        destinatario: s.destinatario,
        rol: s.rol,
        pct: `${s.pct} %`,
        importe: usd((COMISION * s.pct) / 100),
      })),
    })),
    total: {
      pct: `${SPLITS.reduce((a, s) => a + s.pct, 0)} %`,
      importe: usd(SPLITS.reduce((a, s) => a + (COMISION * s.pct) / 100, 0)),
    },
  },
};

/* --------------------------------------------------------------- 11 · preguntas */
export const preguntas: FaqItem[] = [
  {
    q: '¿Tengo que dejar Tokko?',
    a: 'No. Seguís publicando con Tokko como hasta hoy. Quasor trae cada 30 minutos las consultas que te llegan por Tokko y cada hora actualiza tus propiedades. Después se ocupa del resto: a qué vendedor le toca, cuándo la contestó, qué visita se agendó y en qué terminó.',
  },
  {
    q: '¿Se conecta con Zonaprop y Argenprop?',
    a: 'A través de Tokko. Las consultas que te llegan a Tokko desde Zonaprop y Argenprop entran a Quasor cada 30 minutos, con el portal de origen marcado. Quasor no publica en los portales. Las consultas de Mercado Libre también te siguen llegando por Tokko: conectarlo sirve para que cada publicación quede vinculada a su propiedad.',
  },
  {
    q: '¿Puedo cambiar las etapas?',
    a: 'Sí. Vienen armadas para una inmobiliaria: Interesado, Visita agendada, Visitó la propiedad, Reservó, Cierre en curso y Venta concretada, más Cerrado sin venta. Desde Configuración las cambiás y sumás las tuyas. La puesta en marcha la hacemos con vos, así que arrancás con tu forma de trabajar.',
  },
  {
    q: '¿Qué pasa si un vendedor no contesta una consulta?',
    a: 'Si activás el plazo, en horas hábiles, la consulta pasa al siguiente vendedor cuando se vence. Antes de que venza (2 horas antes, o a mitad del plazo si es más corto), Quasor le avisa al que la tiene. En el tablero de Gerencia ves cuántas consultas rotó cada vendedor y cuántas tiene sin contactar en este momento.',
  },
  {
    q: '¿El propietario puede ver cómo viene su propiedad?',
    a: 'Sí. Le mandás un informe por link o en PDF, con las consultas, por dónde llegaron, las visitas y el seguimiento del período. Quasor redacta el resumen y vos lo podés editar. El link vence en la fecha que elegís y ves cuántas veces lo abrió. La inversión en publicidad no sale por defecto: la sumás si la querés mostrar.',
  },
  {
    q: '¿Qué hace Quasor IA?',
    a: `Carga lo que le decís. Si le pedís «Sumá una revisita de ${LEAD.nombre} ${LEAD.inicial} a la casa de Los Troncos», arma la tarjeta con la revisita, sin abrir otra oportunidad. Nada se guarda hasta que tocás Confirmar. También te explica por qué pasó algo, como a quién le llegó una consulta. Se activa por empresa.`,
  },
  {
    q: '¿Cuánto tarda en estar andando?',
    a: 'En general, en 1 o 2 semanas; con personalizaciones, hasta 4. Conectamos Tokko, Meta, Google y Mercado Libre, armamos con vos el reparto, las etapas y el mensaje de WhatsApp, y capacitamos a tus vendedores. Si ya tenés tus consultas en una planilla, las importamos en Excel o CSV.',
  },
  {
    q: '¿Sirve para alquileres?',
    a: 'Para trabajar las consultas, sí: entran, se reparten y se siguen igual que las de venta, y los pedidos distinguen venta o alquiler. Lo que Quasor no hace es administrar alquileres: contratos, cobros, ajustes y liquidaciones a propietarios quedan en el sistema que uses para eso.',
  },
];

/* ------------------------------------------------------------------ 12 · cierre */
export const cierre = {
  title: 'Miralo con tus propiedades.',
  text: `Una llamada de ${DEMO_MINUTOS} minutos: de la consulta de Tokko a la venta concretada.`,
  note: 'La demo no cuesta nada.',
};
