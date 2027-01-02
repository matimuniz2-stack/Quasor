// Textos y datos de ejemplo de /medir-publicidad (contenido/medir-publicidad.md).
//
// Reglas de los datos de ejemplo (docs/web.md):
// · Las cuentas cierran: los conjuntos y las campañas SUMAN sus anuncios, y el costo por
//   lead, el costo por venta y los totales se CALCULAN acá. No hay un solo total escrito a mano.
// · Sin fechas fijas. Cada figura lleva «datos de ejemplo» pegado.
// · Dos rubros: «inmobiliaria» (por defecto) y «concesionaria». Se ve uno por vez.
import { DEMO_MINUTOS } from '../lib/demo';
import type { FaqItem } from '../lib/schema';
import { pesos } from '../components/publicidad/calculo';

export type RubroEj = 'inmobiliaria' | 'concesionaria';
export const RUBROS_EJ: { value: RubroEj; label: string }[] = [
  { value: 'inmobiliaria', label: 'Inmobiliaria' },
  { value: 'concesionaria', label: 'Concesionaria' },
];

export const meta = {
  title: 'Costo por venta de tu publicidad, por campaña · Quasor',
  description:
    'Quasor trae todas las noches el gasto de Meta y Google y lo cruza con tus consultas y ventas: costo por consulta por anuncio y costo por venta por campaña.',
};

export const hero = {
  label: 'Meta Ads y Google Ads',
  h1: 'Sabé cuánto te cuesta cada venta,',
  h1Soft: 'por campaña.',
  lead: 'Quasor cruza lo que gastás en Meta y en Google con cada consulta y cada venta.',
  // Rótulo de la figura del hero (también es su aria-labelledby). La lectura del ejemplo
  // se cuenta una sola vez, en «Mirando solo el costo por consulta…».
  figuraLinea: 'Costo por consulta y costo por venta de dos campañas.',
};

/* ------------------------------------------------------- los datos de ejemplo */
type Plataforma = 'Meta Ads' | 'Google Ads';
type Anuncio = { nombre: string; inversion: number; leads: number };
type Conjunto = { nombre: string; anuncios: Anuncio[] };
type Campana = { nombre: string; plataforma: Plataforma; ventas: number; busca: 'compradores' | 'propietarios'; conjuntos: Conjunto[] };

const CAMPANAS: Record<RubroEj, Campana[]> = {
  inmobiliaria: [
    {
      nombre: 'Venta · Deptos 2 amb', plataforma: 'Meta Ads', ventas: 3, busca: 'compradores',
      conjuntos: [
        { nombre: 'Intereses · Mar del Plata', anuncios: [
          { nombre: 'Video · Recorrido 2 amb', inversion: 270_000, leads: 50 },
          { nombre: 'Carrusel · 6 deptos a estrenar', inversion: 180_000, leads: 25 },
        ] },
        { nombre: 'Similares a compradores', anuncios: [
          { nombre: 'Placa · Apto crédito', inversion: 150_000, leads: 30 },
          { nombre: 'Video · Vista al mar', inversion: 120_000, leads: 15 },
        ] },
      ],
    },
    {
      nombre: 'Búsqueda · Deptos en venta MdP', plataforma: 'Google Ads', ventas: 2, busca: 'compradores',
      conjuntos: [
        { nombre: 'Deptos 2 amb · Centro', anuncios: [
          { nombre: 'Texto · Deptos en Plaza Colón', inversion: 216_000, leads: 18 },
          { nombre: 'Texto · Apto crédito MdP', inversion: 144_000, leads: 12 },
        ] },
      ],
    },
    {
      nombre: 'Captación · Propietarios', plataforma: 'Meta Ads', ventas: 0, busca: 'propietarios',
      conjuntos: [
        { nombre: 'Propietarios · Mar del Plata', anuncios: [
          { nombre: 'Placa · ¿Cuánto vale tu depto?', inversion: 300_000, leads: 50 },
        ] },
      ],
    },
  ],
  concesionaria: [
    {
      nombre: '0km · Sedán y SUV', plataforma: 'Meta Ads', ventas: 4, busca: 'compradores',
      conjuntos: [
        { nombre: 'Intereses autos · MdP', anuncios: [
          { nombre: 'Video · Sedán en ruta', inversion: 320_000, leads: 64 },
          { nombre: 'Placa · Plan de ahorro', inversion: 200_000, leads: 40 },
        ] },
        { nombre: 'Similares a clientes', anuncios: [
          { nombre: 'Video · SUV híbrido', inversion: 280_000, leads: 56 },
        ] },
      ],
    },
    {
      nombre: 'Formulario · Test drive', plataforma: 'Meta Ads', ventas: 1, busca: 'compradores',
      conjuntos: [
        { nombre: 'Test drive · MdP', anuncios: [
          { nombre: 'Placa · Reservá tu test drive', inversion: 240_000, leads: 40 },
        ] },
      ],
    },
    {
      nombre: 'Búsqueda · Pick-ups y utilitarios', plataforma: 'Google Ads', ventas: 2, busca: 'compradores',
      conjuntos: [
        { nombre: 'Pick-ups · Mar del Plata', anuncios: [
          { nombre: 'Texto · Pick-ups 0km', inversion: 360_000, leads: 24 },
        ] },
      ],
    },
  ],
};

const suma = <T>(xs: T[], f: (x: T) => number) => xs.reduce((a, x) => a + f(x), 0);
const invConjunto = (c: Conjunto) => suma(c.anuncios, (a) => a.inversion);
const leadsConjunto = (c: Conjunto) => suma(c.anuncios, (a) => a.leads);
const invCampana = (c: Campana) => suma(c.conjuntos, invConjunto);
const leadsCampana = (c: Campana) => suma(c.conjuntos, leadsConjunto);

/** Figura A: la tabla de anuncios de la app (Campaña → Conjunto → Anuncio), aplanada. */
export type FilaAnuncio = { nivel: 'campaña' | 'conjunto' | 'anuncio'; nombre: string; plataforma?: Plataforma; inversion: string; leads: number; cpl: string };
function filasAnuncios(r: RubroEj): FilaAnuncio[] {
  const fila = (nivel: FilaAnuncio['nivel'], nombre: string, inv: number, leads: number, plataforma?: Plataforma): FilaAnuncio =>
    ({ nivel, nombre, plataforma, inversion: pesos(inv), leads, cpl: leads ? pesos(inv / leads) : '—' });
  return CAMPANAS[r].flatMap((c) => [
    fila('campaña', c.nombre, invCampana(c), leadsCampana(c), c.plataforma),
    ...c.conjuntos.flatMap((j) => [
      fila('conjunto', j.nombre, invConjunto(j), leadsConjunto(j)),
      ...j.anuncios.map((a) => fila('anuncio', a.nombre, a.inversion, a.leads)),
    ]),
  ]);
}

/** Figura B: costo por venta por campaña, con el total (toda la inversión ÷ todas las ventas, como la app). */
function tablaVentas(r: RubroEj) {
  const cs = CAMPANAS[r];
  const conCpv = cs.map((c) => ({ c, cpv: c.ventas ? invCampana(c) / c.ventas : null }));
  const mejor = conCpv.filter((x) => x.cpv !== null).sort((a, b) => a.cpv! - b.cpv!)[0].c;
  const totInv = suma(cs, invCampana);
  const totVentas = suma(cs, (c) => c.ventas);
  return {
    filas: conCpv.map(({ c, cpv }) => ({
      nombre: c.nombre,
      inversion: pesos(invCampana(c)),
      ventas: c.ventas,
      cpv: cpv === null ? '—' : pesos(cpv),
      mejor: c === mejor,
    })),
    total: { inversion: pesos(totInv), ventas: totVentas, cpv: pesos(totInv / totVentas) },
    totInv,
    totVentas,
  };
}

/** Lo que se compara en el hero y en el bloque 4: la campaña de Google contra la primera de Meta que vendió. */
function comparacion(r: RubroEj) {
  const cs = CAMPANAS[r];
  const g = cs.find((c) => c.plataforma === 'Google Ads')!;
  const m = cs.find((c) => c.plataforma === 'Meta Ads' && c.ventas > 0)!;
  const lado = (c: Campana) => ({
    plataforma: c.plataforma,
    campana: c.nombre,
    leads: leadsCampana(c),
    ventas: c.ventas,
    cpc: invCampana(c) / leadsCampana(c),
    cpv: invCampana(c) / c.ventas,
  });
  return { google: lado(g), meta: lado(m) };
}

const VECES: Record<number, string> = { 2: 'el doble', 3: 'el triple', 4: 'el cuádruple' };

function textoLectura(r: RubroEj) {
  const { google: g, meta: m } = comparacion(r);
  const veces = g.cpc / m.cpc;
  const cuanto = VECES[veces] ?? `${veces.toLocaleString('es-AR', { maximumFractionDigits: 1 })} veces lo`;
  return `En el ejemplo, la consulta de Google cuesta ${cuanto} que la de Meta: ${pesos(g.cpc)} contra ${pesos(m.cpc)}. Pero de ${g.leads} consultas de Google salieron ${g.ventas} ventas, y de ${m.leads} de Meta, ${m.ventas}. La venta de Google sale ${pesos(g.cpv)}; la de Meta, ${pesos(m.cpv)}.`;
}

/** El total de la figura B contado de dos formas (solo tiene sentido si hay una campaña que no busca compradores). */
function dosFormas(r: RubroEj) {
  const t = tablaVentas(r);
  const compradores = CAMPANAS[r].filter((c) => c.busca === 'compradores');
  if (compradores.length === CAMPANAS[r].length) return null;
  const invComp = suma(compradores, invCampana);
  return `El total, de dos maneras. Con toda la inversión, como lo muestra Quasor: ${pesos(t.totInv)} ÷ ${t.totVentas} = ${pesos(t.totInv / t.totVentas)} por venta. Sin la campaña de captación, que trae propietarios: ${pesos(invComp)} ÷ ${t.totVentas} = ${pesos(invComp / t.totVentas)}.`;
}

export const ejemplos = Object.fromEntries(
  RUBROS_EJ.map(({ value: r }) => {
    const cmp = comparacion(r);
    return [r, {
      hero: [cmp.google, cmp.meta].map((x) => ({ ...x, cpcTxt: pesos(x.cpc), cpvTxt: pesos(x.cpv) })),
      mejorHero: cmp.google.cpv < cmp.meta.cpv ? 0 : 1,
      anuncios: filasAnuncios(r),
      ventas: tablaVentas(r),
      lectura: textoLectura(r),
      dosFormas: dosFormas(r),
    }];
  }),
) as Record<RubroEj, {
  hero: (ReturnType<typeof comparacion>['google'] & { cpcTxt: string; cpvTxt: string })[];
  mejorHero: number;
  anuncios: FilaAnuncio[];
  ventas: ReturnType<typeof tablaVentas>;
  lectura: string;
  dosFormas: string | null;
}>;

/* --------------------------------------------------------- 2 · cómo se mide */
export const comoSeMide = {
  title: 'Tres cosas que Quasor hace solo.',
  pasos: [
    {
      n: '01',
      title: 'El gasto entra todas las noches.',
      text: 'Con el día anterior. Revisa los últimos 8 días, por si la plataforma corrigió algo.',
    },
    {
      n: '02',
      title: 'Cada consulta, con su anuncio.',
      text: 'Los formularios de Meta y Google entran con su campaña, su conjunto y su anuncio.',
    },
    {
      n: '03',
      title: 'Cada venta, con su campaña.',
      text: 'La venta se le atribuye al anuncio de la oportunidad. Así sale el costo por venta de cada campaña.',
    },
  ],
};

/* ------------------------------------------------------ 3 · qué ves en cada nivel */
export const niveles = {
  title: 'Costo por consulta, por anuncio.',
  soft: 'Costo por venta, por campaña.',
  columnas: ['Nivel', 'Qué ves'],
  filas: [
    ['Anuncio', 'Inversión, impresiones, clics, consultas y costo por consulta'],
    ['Conjunto', 'Lo mismo, sumado'],
    ['Campaña', 'Lo mismo, más las ventas y el costo por venta'],
    ['Plataforma (Meta Ads, Google Ads)', 'Lo mismo, más las ventas y el costo por venta'],
    ['Propiedad (inmobiliarias)', 'Inversión, impresiones, consultas y costo por consulta'],
  ],
  figA: {
    titulo: 'Publicidad',
    // Etiquetas de la tabla de anuncios de la app. Se omiten Impresiones, Clicks, CTR y
    // Conversaciones para que entre en el celu.
    columnas: ['Plataforma', 'Nombre', 'Inversión', 'Leads', 'Costo por Lead'],
  },
  figB: {
    titulo: 'Costo por venta, por campaña',
    // Etiquetas del tablero por campaña de la app, sin «(CAC)»: el manual no usa la sigla con el dueño.
    columnas: ['Campaña', 'Inversión publicitaria', 'Ventas atribuidas', 'Costo por venta'],
  },
};

/* --------------------------------------------- 4 · la consulta más barata no vende */
export const loQueCambia = {
  title: 'Mirando el costo por consulta,',
  soft: 'cortarías la que vende más barato.',
  cierre: 'El costo por consulta te dice qué anuncio trae gente. El costo por venta, qué campaña trae compradores.',
};

/* ------------------------------------------------------------- 5 · calculadora */
export const calculadora = {
  title: '¿Cuánto te cuestan las consultas que nadie contesta?',
  bajada: 'Poné tus números. La cuenta se hace en tu navegador: no se guarda ni se manda a ningún lado.',
  rotuloDatos: 'Datos de ejemplo: poné los tuyos',
  campos: [
    { id: 'C', label: 'Consultas que te llegan por mes', ayuda: 'De todos los canales.', tipo: 'entero' },
    { id: 'I', label: 'Lo que invertís en publicidad por mes', ayuda: 'Meta, Google y lo que pagues por consultas.', tipo: 'pesos' },
    { id: 'p', label: 'De cada 100 consultas, ¿cuántas quedan sin contestar?', ayuda: 'Las que nadie contestó o se contestaron cuando ya era tarde.', tipo: 'decimal' },
    { id: 't', label: 'De cada 100 consultas que se atienden, ¿cuántas terminan en venta?', ayuda: 'Mirá cuántas ventas cerraste el mes pasado contra cuántas consultas atendiste.', tipo: 'decimal' },
    { id: 'M', label: 'Lo que te deja una venta', ayuda: 'Tu comisión, si sos inmobiliaria; tu margen, si sos concesionaria.', tipo: 'pesos' },
  ],
  ajustar: {
    resumen: 'Ajustar',
    campo: { id: 'q', label: 'Las que se pierden, ¿venden igual que las otras?', ayuda: '100 % es igual. Si creés que las que se pierden son las más flojas, bajalo.', tipo: 'porcentaje' },
  },
  cuenta1: { label: 'Cuenta 1 · Lo que ya pagaste', nota: 'el piso' },
  cuenta2: { label: 'Cuenta 2 · Lo que esas consultas podrían haber vendido', nota: 'el techo' },
  notas: [
    'Las dos cuentas no se suman: la 1 es plata que ya gastaste; la 2, ventas que podrías no estar haciendo.',
    'Si las consultas de publicidad se pierden más que las otras, la cuenta 1 se queda corta.',
    'Es una cuenta con tus supuestos, no una promesa. Quasor te muestra cuáles quedaron sin contestar y quién las tenía.',
  ],
  boton: 'Pedí una demo con esta cuenta',
} as const;

/* ------------------------------------------------------------ 6 · lo que no mide */
export const loQueNoMide = {
  title: 'Lo que mide y lo que no.',
  renglones: [
    { b: 'Gasto, solo de Meta Ads y Google Ads.', t: 'De Mercado Libre, Tokko y tu web ves consultas y ventas, sin inversión que cruzar.' },
    { b: 'El gasto llega hasta ayer.', t: 'Entra todas las noches, con el día anterior.' },
    { b: 'Anuncios que mandan a WhatsApp.', t: 'Sus conversaciones suman al costo por consulta, pero esas personas no entran solas a Quasor.' },
  ],
};

/* --------------------------------------------------------------- 7 · preguntas */
const busqueda = CAMPANAS.inmobiliaria.find((c) => c.plataforma === 'Google Ads')!;
export const preguntas: FaqItem[] = [
  {
    q: '¿De dónde saca Quasor lo que gasté?',
    a: 'De tus cuentas de Meta Ads y Google Ads, que conectamos en la puesta en marcha. Todas las noches trae el gasto del día anterior y revisa los últimos 8 días, por si la plataforma corrigió algo. Por eso el número llega hasta ayer, no hasta hoy. Si tenés varias cuentas de Meta, entran todas.',
  },
  {
    q: '¿Puedo ver el costo por venta de cada anuncio?',
    a: 'No. Por anuncio ves inversión, consultas y costo por consulta. El costo por venta lo ves por campaña y por plataforma. Cada venta igual queda con su anuncio de origen: en Ventas filtrás por campaña, conjunto o anuncio y ves cuáles vinieron de cada uno.',
  },
  {
    q: '¿Cómo se calcula el costo por venta?',
    a: `Es la inversión de la campaña dividida por las ventas que se le atribuyen. Una venta se atribuye al anuncio de la oportunidad que se vendió. En el ejemplo de esta página, ${pesos(invCampana(busqueda))} ÷ ${busqueda.ventas} ventas = ${pesos(invCampana(busqueda) / busqueda.ventas)} por venta. Si una campaña no tuvo ventas en el período, no hay costo por venta: aparece una raya.`,
  },
  {
    q: '¿Y si mis anuncios mandan a WhatsApp?',
    a: 'Meta informa las conversaciones iniciadas y Quasor las suma a las consultas para calcular el costo por consulta. Lo que no pasa es que esas personas entren solas a Quasor: la conversación queda en WhatsApp. Por eso, para medir hasta la venta, conviene que la campaña use formularios.',
  },
  {
    q: '¿Sirve con Mercado Libre y Tokko?',
    a: 'Para las consultas y las ventas, sí: entran con su canal y en el tablero ves las ventas por canal. El gasto no, porque Quasor trae la inversión solo de Meta Ads y Google Ads. De Mercado Libre y Tokko ves consultas y ventas, sin costo por consulta ni costo por venta.',
  },
  {
    q: '¿La calculadora guarda mis números?',
    a: 'No. La cuenta se hace en tu navegador con los números que pongas y no se guarda ni se manda a ningún lado. Solo si tocás «Pedí una demo con esta cuenta» se abre WhatsApp con un dato en el mensaje, las consultas sin contestar, y lo mandás vos.',
  },
];

/* ------------------------------------------------------------------ 8 · cierre */
export const cierre = {
  title: 'Miralo con una campaña,',
  soft: 'de la consulta a la venta.',
  text: `Son ${DEMO_MINUTOS} minutos. Te mostramos dónde se ve cada número de esta página.`,
  note: 'La demo no cuesta nada.',
};
