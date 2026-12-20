// Textos y datos de ejemplo de la home. Todo lo que se lee en / sale de acá: cambiar un
// texto es cambiarlo en este archivo, sin tocar los componentes (src/components/home/).
//
// Reglas de los datos de ejemplo:
// · Personas: nombre y la inicial del apellido. Barrios, no direcciones. Sin fechas fijas.
// · Las cuentas cierran: los totales, costos y medianas se CALCULAN abajo, no se escriben.
// · Cada figura lleva «datos de ejemplo» pegado.
import { DEMO_MINUTOS } from '../lib/demo';
import type { FaqItem } from '../lib/schema';

export const meta = {
  title: 'Quasor · CRM para inmobiliarias y concesionarias',
  description:
    'Quasor junta las consultas de Meta, Google, Mercado Libre y tu web, se las da al vendedor que le toca y te muestra cuánto te cuesta vender por campaña.',
};

/** La línea chica debajo de los botones de demo. */
export const NOTA_DEMO = 'Demo sin cargo · andando en 1 o 2 semanas';

/* ------------------------------------------------------------------ 1 · hero */
export const hero = {
  label: 'CRM para inmobiliarias y concesionarias',
  h1: 'Ninguna consulta se pierde.',
  h1Soft: 'Y sabés qué campaña vende.',
  sub: 'Junta las consultas de Meta, Google, Mercado Libre y tu web, y se las da al vendedor que le toca.',
  secondary: { href: '#como-funciona', label: 'Cómo funciona' },
  flowLabel:
    'Animación: consultas de autos que llegan de Mercado Libre, Meta Ads, Google Ads y tu web entran a Quasor y se reparten entre cinco vendedores según el porcentaje de cada uno.',
};

/** Los vendedores del ejemplo (una concesionaria) y su parte del reparto. Suman 100. */
export const VENDEDORES = [
  { name: 'Lucía F.', reparto: 25 },
  { name: 'Martín R.', reparto: 25 },
  { name: 'Sofía V.', reparto: 20 },
  { name: 'Diego T.', reparto: 20 },
  { name: 'Paula G.', reparto: 10 },
];

/**
 * De dónde entran las consultas en el flujo del hero. El ejemplo es una concesionaria:
 * todas las consultas son de autos.
 * n: el peso de cada canal en la animación. dice: cómo lo nombra Quasor en el globo
 * («De Mercado Libre, para Martín.»).
 */
export const FUENTES = [
  { label: 'Mercado Libre', sub: 'Publicaciones', logo: 'mercadolibre', color: '#F5B700', n: 70, dice: ['Mercado Libre'] },
  { label: 'Meta Ads', sub: 'Facebook e Instagram', logo: 'meta', color: '#2F6BFF', n: 120, dice: ['Instagram', 'Facebook'] },
  { label: 'Google Ads', sub: 'Búsqueda', logo: 'google', color: '#12B76A', n: 35, dice: ['Google'] },
  { label: 'Tu web', sub: 'Formularios', logo: 'web', color: '#7C5CFF', n: 20, dice: ['tu web'] },
] as const;

/** Qué pregunta cada consulta del ejemplo (lo que se ve al pasar el mouse por un punto). */
export const CONSULTAS = [
  'Fiat Cronos 0 km · financiado', 'Toyota Hilux 2021 · usado', 'Chery Tiggo 4 · test drive', 'VW Amarok 2019 · permuta',
  'Peugeot 208 · plan de ahorro', 'Toyota Corolla 2020 · usado', 'Tasación de su auto · para entregar', 'MG ZS 0 km · cotización',
];

/* -------------------------------------------------------------- 2 · clientes */
export const clientes = {
  label: '',
  title: 'Ya trabajan con Quasor.',
  text: 'Una inmobiliaria de Mar del Plata y un grupo automotor con cuatro concesionarias.',
  // Desde cuándo usa Quasor cada punto de venta. Zamboni va sin mes.
  desde: { MG: 'oct. 2026', Chery: 'oct. 2026', Fiat: 'nov. 2026', Senderos: 'dic. 2026' } as Record<string, string>,
  crece: [
    { cuando: '2026', quien: 'Zamboni', que: 'inmobiliaria' },
    { cuando: 'oct. 2026', quien: 'MG y Chery', que: 'concesionarias' },
    { cuando: 'nov. 2026', quien: 'Fiat', que: 'concesionaria' },
    { cuando: 'dic. 2026', quien: 'Senderos', que: 'local multimarca' },
  ],
  // Lugar preparado y apagado.
  cita: null as null | { texto: string; nombre: string; cargo: string; empresa: string },
  dato: null as null | { cifra: string; texto: string },
};

/* ------------------------------------------------------- 3 · cómo funciona */
export const comoFunciona = {
  label: '',
  title: 'De la consulta a la venta,',
  soft: 'en un solo lugar.',
  pasos: [
    {
      n: '01',
      title: 'Te escriben por todos lados.',
      text: 'Meta, Google, Mercado Libre y tu web entran solas. Si alguien escribe por dos lados, queda una sola ficha.',
    },
    {
      n: '02',
      title: 'Le llega al que le toca.',
      text: 'Se reparte con el porcentaje que definís para cada vendedor, y le suena en el celular.',
    },
    {
      n: '03',
      title: 'Sabés en qué está cada venta.',
      text: 'Avanza por etapas y, al avanzar, Quasor te propone la próxima tarea.',
    },
    {
      n: '04',
      title: 'Sabés cuánto te cuesta vender.',
      text: 'El gasto de Meta y Google entra solo cada noche. Ves el costo por venta de cada campaña.',
    },
  ],
  aviso: {
    app: 'Quasor',
    cuando: 'ahora',
    titulo: 'Nuevo lead asignado',
    cuerpo: 'Carla B. · Departamento 2 amb en Plaza Colón · Meta Ads',
  },
  // Las etapas del ejemplo (paso 03) y el costo por venta (paso 04) salen de los
  // mismos datos que las tablas de más abajo.
  etapas: ['Interesado', 'Visita agendada', 'Visitó la propiedad', 'Reservó', 'Venta concretada'],
  etapaActual: 2,
  // La historia de Carla B., paso por paso (datos de ejemplo). Quasor la acompaña y dice
  // una frase en cada paso; la pose va con lo que hace.
  narra: ['Escribió dos veces: una ficha.', 'Le toca a Martín. Ya le sonó.', 'Te propongo la próxima tarea.', 'Esta campaña vende más barato.'],
  poses: ['auriculares', 'senalando', 'pulgar', 'trofeo'] as const,
  // Por dónde escribió Carla, con la hora (paso 01).
  entradas: [{ t: 'Meta Ads', h: '10:42' }, { t: 'Tu web', h: '10:51' }],
  // A quién le tocó (paso 02): el reparto es por porcentaje.
  asignado: { nombre: 'Martín R.', ini: 'MR', parte: '25 %' },
  // La próxima tarea que propone Quasor al pasar a cada etapa (paso 03). Cada etapa se
  // configura en Quasor con su título sugerido; en la última ya no hay tarea.
  tareas: ['Llamar a Carla', 'Confirmar la visita', 'Mandarle la propuesta', 'Preparar la firma', null] as (string | null)[],
  canales: [
    { canal: 'Meta Ads', como: 'Al instante' },
    { canal: 'Google Ads', como: 'Cada 15 minutos' },
    { canal: 'Mercado Libre', como: 'Al instante · las consultas de tus avisos' },
    { canal: 'Tu web', como: 'Al instante · tus formularios' },
    { canal: 'Tokko (inmobiliarias)', como: 'Cada 30 minutos · con Zonaprop y Argenprop, a través de Tokko' },
    { canal: 'Salón (concesionarias)', como: 'Lo carga el vendedor' },
    { canal: 'Tu base actual', como: 'La importás en Excel o CSV' },
  ],
};

/* -------------------------------------------------------------- 4 · gerencia */
// Tiempos de primera respuesta de ejemplo, en minutos hábiles (uno por consulta
// contactada sería demasiado: van muestras chicas; la mediana se calcula).
type Vendedor = {
  name: string;
  leads: number;
  contactados: number;
  respuestas: number[];
  dentroSla: number; // %
  sinContactar: number;
  rotados: number;
  ventas: number;
  alerta?: boolean;
};

const GERENCIA: Vendedor[] = [
  { name: 'Lucía F.', leads: 50, contactados: 49, respuestas: [3, 5, 6, 8, 11], dentroSla: 96, sinContactar: 0, rotados: 0, ventas: 2 },
  { name: 'Martín R.', leads: 50, contactados: 47, respuestas: [6, 9, 14, 18, 25], dentroSla: 88, sinContactar: 1, rotados: 1, ventas: 1 },
  { name: 'Sofía V.', leads: 40, contactados: 36, respuestas: [10, 15, 22, 31, 40], dentroSla: 80, sinContactar: 2, rotados: 2, ventas: 1 },
  { name: 'Diego T.', leads: 40, contactados: 30, respuestas: [35, 70, 100, 140, 210], dentroSla: 50, sinContactar: 5, rotados: 5, ventas: 1, alerta: true },
  { name: 'Paula G.', leads: 20, contactados: 20, respuestas: [4, 7, 9, 12, 15], dentroSla: 95, sinContactar: 0, rotados: 0, ventas: 0 },
];

export const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** Igual que el CRM: «X min», «X h Y min», «X d Y h». */
export function formatDuration(min: number): string {
  const m = Math.round(min);
  if (m < 60) return `${m} min`;
  if (m < 60 * 24) {
    const h = Math.floor(m / 60), r = m % 60;
    return r ? `${h} h ${r} min` : `${h} h`;
  }
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
  return h ? `${d} d ${h} h` : `${d} d`;
}

const sum = (k: 'leads' | 'contactados' | 'sinContactar' | 'rotados' | 'ventas') => GERENCIA.reduce((a, v) => a + v[k], 0);

export const gerencia = {
  label: '',
  title: 'Ves qué hace cada vendedor.',
  text: [
    'Por vendedor ves cuántas consultas recibió, cuántas contactó, cuánto tardó en contestar y cuántas vendió.',
    'El tiempo de respuesta se cuenta solo en tu horario de atención.',
  ],
  tabla: {
    titulo: 'Resultados por vendedor',
    caption: 'datos de ejemplo',
    columnas: ['Vendedor', 'Leads nuevos', '% Contactados', 'Tiempo de 1ª respuesta (mediana)', 'Dentro del SLA', 'Leads sin contactar', 'Leads rotados', 'Ventas'],
    filas: GERENCIA.map((v) => ({
      name: v.name,
      leads: v.leads,
      contactados: Math.round((v.contactados / v.leads) * 100),
      respuesta: formatDuration(median(v.respuestas)),
      respMin: median(v.respuestas),
      dentroSla: v.dentroSla,
      sinContactar: v.sinContactar,
      rotados: v.rotados,
      ventas: v.ventas,
      alerta: !!v.alerta,
    })),
    total: {
      leads: sum('leads'),
      contactados: Math.round((sum('contactados') / sum('leads')) * 100),
      respuesta: formatDuration(median(GERENCIA.flatMap((v) => v.respuestas))),
      // ponderado por consultas contactadas
      dentroSla: Math.round(GERENCIA.reduce((a, v) => a + v.dentroSla * v.contactados, 0) / sum('contactados')),
      sinContactar: sum('sinContactar'),
      rotados: sum('rotados'),
      ventas: sum('ventas'),
    },
  },
  // El tablero en vivo (datos de ejemplo): a Diego le toca una consulta, Quasor le avisa
  // antes de que venza el plazo, se vence y pasa al siguiente vendedor, que la contesta.
  // fila: la del vendedor que la tiene (0 a 4).
  vivo: [
    { texto: 'Ana P. escribió por Meta Ads. Le toca a Diego T.', dice: 'Le toca a Diego.', fila: 3 },
    { texto: 'Quasor le avisó a Diego: la consulta vence en 2 h.', dice: '¡Ojo, Diego!', fila: 3 },
    { texto: 'Se venció el plazo: la consulta pasó a Paula G.', dice: 'Pasó a Paula.', fila: 4 },
    { texto: 'Paula G. la contactó en 4 minutos.', dice: '¡Bien, Paula!', fila: 4 },
  ],
  dato: {
    cifra: '42 h',
    texto: 'tardaban en promedio en contestar una consulta online las empresas que sí contestaban.',
    texto2: 'Las que contestaban dentro de la primera hora tenían casi 7 veces más chances de calificarla que las que lo intentaban una hora después.',
    fuente: 'Harvard Business Review, marzo de 2011. Estudio sobre 2.241 empresas de Estados Unidos.',
  },
};

/* ------------------------------------------------------------ 5 · publicidad */
type Campana = { nombre: string; plataforma: string; inversion: number; consultas: number; ventas: number };
const CAMPANAS: Campana[] = [
  { nombre: 'Venta · Cronos 0 km', plataforma: 'Meta Ads', inversion: 720_000, consultas: 120, ventas: 3 },
  { nombre: 'Búsqueda · 0 km en MdP', plataforma: 'Google Ads', inversion: 360_000, consultas: 30, ventas: 2 },
  // trae gente que quiere vender su auto, no comprar uno: muchas consultas baratas, 0 ventas
  { nombre: 'Usados · Tomamos tu usado', plataforma: 'Meta Ads', inversion: 300_000, consultas: 50, ventas: 0 },
];

export const pesos = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');
const cpv = (inv: number, ventas: number) => (ventas > 0 ? inv / ventas : null);

const filasCampanas = CAMPANAS.map((c) => ({
  ...c,
  costoConsulta: c.inversion / c.consultas,
  costoVenta: cpv(c.inversion, c.ventas),
}));
const totInv = CAMPANAS.reduce((a, c) => a + c.inversion, 0);
const totCons = CAMPANAS.reduce((a, c) => a + c.consultas, 0);
const totVentas = CAMPANAS.reduce((a, c) => a + c.ventas, 0);
// La que mejor vende: el menor costo por venta (la celda que va en ámbar).
const mejor = filasCampanas.filter((f) => f.costoVenta !== null).sort((a, b) => a.costoVenta! - b.costoVenta!)[0];
const meta0 = filasCampanas.find((f) => f.plataforma === 'Meta Ads' && f.ventas > 0)!;

export const publicidad = {
  label: '',
  title: 'Más consultas',
  soft: 'no siempre son más ventas.',
  text: [
    'Cada consulta queda con el anuncio que la trajo, y cada venta, con su campaña.',
  ],
  tabla: {
    caption: 'datos de ejemplo',
    columnas: ['Campaña', 'Plataforma', 'Inversión', 'Consultas', 'Costo por consulta', 'Ventas', 'Costo por venta'],
    filas: filasCampanas.map((f) => ({
      nombre: f.nombre,
      plataforma: f.plataforma,
      inversion: pesos(f.inversion),
      consultas: f.consultas,
      costoConsulta: pesos(f.costoConsulta),
      ventas: f.ventas,
      costoVenta: f.costoVenta === null ? '—' : pesos(f.costoVenta),
      // ancho de la barra del costo por venta, contra el más caro
      barra: f.costoVenta === null ? 0 : f.costoVenta / Math.max(...filasCampanas.map((x) => x.costoVenta ?? 0)),
      mejor: f === mejor,
    })),
    total: {
      inversion: pesos(totInv),
      consultas: totCons,
      costoConsulta: pesos(totInv / totCons),
      ventas: totVentas,
      costoVenta: pesos(totInv / totVentas),
    },
  },
  cifra: pesos(mejor.costoVenta!),
  cifraTexto: `cuesta cada venta de ${mejor.plataforma.replace(' Ads', '')}, la campaña con la consulta más cara.`,
  lectura: `La consulta de Google cuesta el doble que la de Meta: ${pesos(mejor.costoConsulta)} contra ${pesos(meta0.costoConsulta)}. Mirando solo ese número, cortarías la campaña que mejor vende.`,
  link: { href: '/medir-publicidad', label: 'Cómo se mide la publicidad' },
  // Las dos formas de mirar la misma tabla: el selector de arriba la reordena.
  modos: {
    consulta: {
      label: 'Costo por consulta',
      texto: `Por costo por consulta, ${mejor.plataforma.replace(' Ads', '')} parece la peor: ${pesos(mejor.costoConsulta)} contra ${pesos(meta0.costoConsulta)}.`,
      dice: `Así cortarías ${mejor.plataforma.replace(' Ads', '')}…`,
    },
    venta: {
      label: 'Costo por venta',
      texto: `Por costo por venta, ${mejor.plataforma.replace(' Ads', '')} es la que mejor vende: ${pesos(mejor.costoVenta!)} cada venta.`,
      dice: 'Esta vende más barato.',
    },
  },
};

/* --------------------------------------------------------- 6 · para tu rubro */
export const rubros = {
  label: '',
  title: 'Hecho para lo que vendés.',
  tarjetas: [
    {
      rubro: 'Inmobiliarias',
      title: 'Tokko + Quasor.',
      text: 'Seguís publicando con Tokko. Quasor reparte las consultas, sigue cada visita y le arma al propietario el informe de su propiedad.',
      link: { href: '/inmobiliarias', label: 'Quasor para inmobiliarias' },
    },
    {
      rubro: 'Concesionarias',
      title: 'Del test drive al boleto.',
      text: 'Presupuestos con plan de ahorro y leasing que te avisan cuando el cliente los abre. Permutas y boleto de reserva.',
      link: { href: '/concesionarias', label: 'Quasor para concesionarias' },
    },
  ],
  ia: {
    label: 'Quasor IA',
    title: 'Preguntás con tus palabras',
    soft: 'y te contesta con tus datos.',
    text: [
      '«¿Qué consultas siguen sin contactar?» Quasor IA responde con lo que tu usuario puede ver. Lo que le pedís cargar se guarda recién cuando tocás Confirmar.',
      'Se activa por empresa.',
    ],
    pedido: 'Pasá a Carla B. a Visitó la propiedad.',
    respuesta: 'Te dejo el cambio de etapa para que lo confirmes.',
    tarjeta: {
      titulo: 'Cambio de etapa',
      sujeto: 'Carla B. · Departamento 2 amb en Plaza Colón',
      desde: 'Visita agendada',
      hasta: 'Visitó la propiedad',
    },
    listo: 'Listo: Carla B. está en Visitó la propiedad.',
    // El segundo ejemplo del chat, de concesionaria: Quasor IA abre una lista filtrada.
    auto: {
      pedido: '¿Qué consultas del Cronos siguen sin contactar?',
      respuesta: 'Son 3. Te las dejo filtradas en Leads.',
      lista: [
        { nombre: 'Valeria P.', canal: 'Meta Ads', hace: 'hace 12 min' },
        { nombre: 'Jorge M.', canal: 'Mercado Libre', hace: 'hace 40 min' },
        { nombre: 'Ana S.', canal: 'Tu web', hace: 'hace 1 h' },
      ],
      boton: 'Abrir en Leads',
    },
  },
};

/* ------------------------------------------------------- 7 · puesta en marcha */
export const puesta = {
  label: 'Puesta en marcha',
  cifra: '1 o 2 semanas',
  cifraTexto: 'del primer día a tu equipo usándolo',
  title: 'Lo dejamos andando nosotros.',
  pasos: [
    {
      title: 'Conectamos y cargamos',
      quien: 'nosotros',
      text: 'Conectamos tus canales, cargamos tus propiedades o tu stock y armamos el reparto.',
    },
    {
      title: 'Capacitamos a tu equipo',
      quien: 'nosotros',
      text: 'El manual queda adentro de Quasor. Las concesionarias suman un curso en video.',
    },
  ],
  necesitamos: 'acceso a tus cuentas de publicidad y la lista de vendedores con el porcentaje de cada uno.',
  aMedida: {
    text: 'Si te falta algo, lo desarrollamos a medida: webs, tableros, automatizaciones o un bot de WhatsApp.',
    href: '/a-medida',
    label: 'Desarrollos a medida',
  },
  // «Lo último que salió»: `title` + `soft` son el H2 de su sección.
  novedades: {
    title: 'Lo último que salió.',
    soft: 'Quasor mejora cada pocos días.',
    text: 'Cada pocos días sale una versión nueva. Acá ves cuántos cambios trajo cada una y algunos de los que más se notan.',
  },
};

/* ------------------------------------------------------ 8 · cómo se cobra */
export const precio = {
  label: '',
  title: 'Un abono por mes,',
  soft: 'según el tamaño de tu equipo.',
  // `id` elige la pantalla chica de cada tarjeta en Pricing.astro.
  renglones: [
    { id: 'mes', b: 'Sin permanencia.', t: 'El contrato es mensual.' },
    { id: 'puesta', b: 'La puesta en marcha la hacemos nosotros.', t: 'Conectamos tus canales y capacitamos a tu equipo en 1 o 2 semanas.' },
    { id: 'datos', b: 'Tus datos son tuyos.', t: 'Consultas, propiedades o autos, tareas y ventas se exportan en CSV cuando quieras.' },
    { id: 'numero', b: 'El número te lo pasamos en la demo.', t: 'Depende de cuántos vendedores usan Quasor.' },
  ],
  // Lo que hacemos en la puesta en marcha (las mismas palabras que la pregunta «¿Cuánto tarda?»).
  puesta: ['Conectamos Meta, Google, Mercado Libre y Tokko', 'Cargamos tus propiedades o tu stock', 'Armamos el reparto', 'Capacitamos a tus vendedores'],
  archivos: ['consultas.csv', 'ventas.csv', 'tareas.csv'],
  nota: 'No hay prueba gratis: hay una demo, y la demo no cuesta nada.',
};

export const preguntas: { label: string; cortas: string[]; items: FaqItem[] } = {
  label: 'Preguntas',
  // Lo que dice Quasor cuando se abre cada pregunta, en el mismo orden que `items`.
  cortas: ['Depende de tu equipo.', 'Meta, al instante.', 'Lo mandás vos.', '1 o 2 semanas.', 'Son tuyos.', 'Se instala como app.'],
  items: [
    {
      q: '¿Cuánto cuesta?',
      a: `Es un abono mensual según cuántos vendedores usan Quasor, sin permanencia. La puesta en marcha la hacemos nosotros. El número exacto te lo pasamos en la demo, porque depende del tamaño de tu equipo. No hay prueba gratis: hay una demo de ${DEMO_MINUTOS} minutos, y la demo no cuesta nada.`,
    },
    {
      q: '¿Cada cuánto entran las consultas?',
      a: 'Las de Meta y Mercado Libre entran al instante, igual que las de los formularios de tu web. Las de Google, cada 15 minutos. Las de Tokko, cada 30. Si la misma persona escribe por dos canales, queda una sola ficha con todo lo que preguntó.',
    },
    {
      q: '¿Quasor manda los WhatsApp por mí?',
      a: 'No. El vendedor toca el botón de WhatsApp y se le abre el chat con un mensaje armado: su nombre, el de quien consultó y el link a la propiedad o al auto. Quasor marca la consulta como contactada. La conversación sigue en el WhatsApp del vendedor, no adentro de Quasor.',
    },
    {
      q: '¿Cuánto tarda en estar andando?',
      a: 'En 1 o 2 semanas. Nosotros conectamos tus cuentas de Meta, Google, Mercado Libre y Tokko, cargamos tus propiedades o tu stock, armamos el reparto y capacitamos a tus vendedores. De tu lado hace falta el acceso a las cuentas de publicidad y la lista de vendedores con el porcentaje de cada uno.',
    },
    {
      q: '¿Mis datos son míos?',
      a: 'Sí. Consultas, propiedades o autos, tareas y ventas se exportan en CSV desde cada pantalla, cuando quieras y sin pedirnos nada. Si te vas, te entregamos la base completa. Además, la base tiene una copia de seguridad automática todos los días.',
    },
    {
      q: '¿Sirve en el celular?',
      a: 'Sí. Quasor se instala en el celular desde el navegador, como una app, y le avisa al vendedor con una notificación cada consulta nueva que le toca, con el nombre, la propiedad o el auto y el canal. No está en las tiendas de apps: se instala desde quasor.app.',
    },
  ],
};

/* ------------------------------------------------------------------ 9 · cierre */
export const cierre = {
  title: `Miralo andando en ${DEMO_MINUTOS} minutos.`,
  text: 'Te mostramos el recorrido entero, de la consulta a la venta, con el vocabulario de tu rubro.',
  note: 'La demo no cuesta nada.',
};
