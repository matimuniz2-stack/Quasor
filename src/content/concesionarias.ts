// Textos y datos de ejemplo de /concesionarias. La fuente es
// QUASOR/documentacion/web-2026-12/contenido/concesionarias.md (textos verificados contra el CRM).
// La página (src/pages/concesionarias.astro) solo ordena lo que hay acá. Los **asteriscos**
// marcan negrita (los convierte src/components/rubro/md.ts).
//
// Reglas de los datos de ejemplo (docs/web.md e informe 03 §6.3):
// · Personas: nombre y la inicial del apellido. Sin fechas fijas: las de las figuras se
//   calculan en el navegador contra el día de la visita.
// · Autos: unidades genéricas («pick-up usada 2022»), sin marcas que no sean de clientes con
//   permiso, sin patentes y sin precios de lista reales.
// · Las cuentas cierran: totales, saldos, cuotas y sumas se CALCULAN abajo, no se escriben.
// · Nunca se habla de comisiones en esta página: en autos no hay reparto.
import { DEMO_MINUTOS } from '../lib/demo';
import type { FaqItem } from '../lib/schema';

export const meta = {
  title: 'CRM para concesionarias y agencias de autos · Quasor',
  description:
    'CRM automotor para concesionarias: cada consulta al vendedor que le toca, presupuesto que avisa cuando lo abren, permuta, boleto y el reporte para la terminal.',
  url: 'https://quasor.io/concesionarias',
  audience: 'Concesionarias y agencias de autos',
};

/** «$ 32.400.000», como la app en pesos. */
export const pesos = (n: number) => '$ ' + Math.round(n).toLocaleString('es-AR');
/** Lo que se descuenta: «− $ 900.000». */
const menos = (n: number) => '− ' + pesos(n);

// Las unidades del ejemplo (genéricas, ver arriba).
const AUTO_0KM = 'Hatchback 1.6 AT 0 km';
const SUV_0KM = 'SUV híbrido 0 km';
const PICKUP = 'Pick-up V6 usada 2022';
const USADO = { titulo: 'Hatchback usado 2017', km: 98_000 };

/* ------------------------------------------------------------------ 1 · hero */
export const hero = {
  h1: 'CRM para concesionarias.',
  h1Soft: 'De la consulta al boleto.',
  lead: 'Las consultas de tus anuncios, Mercado Libre, tu web y el salón le llegan solas al vendedor que le toca.',
  // Un pedazo del tablero Oportunidades: etapas de fábrica de una concesionaria y, en cada
  // tarjeta, lo que muestra la real (lead, fuente, vehículo, responsable y temperatura).
  tablero: [
    {
      etapa: 'Interesado',
      tarjetas: [
        { lead: 'Romina C.', fuente: 'Meta Ads', auto: AUTO_0KM, responsable: 'Paula G.', temperatura: 'Caliente' },
        { lead: 'Javier R.', fuente: 'Mercado Libre', auto: PICKUP, responsable: 'Lucas R.', temperatura: 'Medio' },
      ],
    },
    {
      etapa: 'Test drive agendado',
      tarjetas: [{ lead: 'Martín S.', fuente: 'Sitio Web', auto: SUV_0KM, responsable: 'Diego H.', temperatura: 'Caliente' }],
    },
    {
      etapa: 'Hizo una oferta',
      tarjetas: [{ lead: 'Carolina D.', fuente: 'Salón', auto: AUTO_0KM, responsable: 'Paula G.', temperatura: 'Medio' }],
    },
  ],
};

/* ----------------------------------------------------------- 2 · entrada y reparto */
export const entrada = {
  title: 'Cada consulta,',
  soft: 'al vendedor que le toca.',
  texto: [
    'Los formularios de Facebook e Instagram, los avisos de Mercado Libre, tu web y los QR del salón entran en el momento. Se reparten por sucursal y por vendedor, con los porcentajes que definís.',
    'Si el vendedor no la contacta en el plazo que fijaste, pasa al siguiente. Abrir el WhatsApp o tocar **Llamé** la marca como contactada (salvo «Número inexistente»).',
    'Cada consulta queda en la empresa, con su historial. Si un vendedor se va, sus clientes se quedan.',
  ],
  // El reparto en vivo (datos de ejemplo): por dónde entra cada consulta y qué parte le toca a cada vendedor.
  reparto: {
    canales: ['Meta Ads', 'Mercado Libre', 'Tu web', 'QR del salón'],
    vendedores: [
      { nombre: 'Paula G.', pct: 40 },
      { nombre: 'Lucas R.', pct: 30 },
      { nombre: 'Diego H.', pct: 30 },
    ],
    consultas: [
      { nombre: 'Valeria P.', canal: 0 }, { nombre: 'Jorge M.', canal: 1 }, { nombre: 'Ana S.', canal: 2 },
      { nombre: 'Nicolás B.', canal: 3 }, { nombre: 'Sofía L.', canal: 0 }, { nombre: 'Tomás G.', canal: 1 },
      { nombre: 'Camila R.', canal: 0 }, { nombre: 'Federico A.', canal: 2 }, { nombre: 'Julieta V.', canal: 3 },
      { nombre: 'Ramiro D.', canal: 0 },
    ],
  },
  links: [
    { href: '/integraciones/meta', label: 'Cómo entran las consultas de Meta' },
    { href: '/integraciones/mercado-libre', label: 'Cómo entran las de Mercado Libre' },
  ],
};

/* -------------------------------------------------------------- 4 · presupuestos */
// El presupuesto del ejemplo: total y saldo salen de acá (como la app: precio + patentamiento
// − bonificación = total; total − entrega − permuta = saldo).
const PRECIO = 32_400_000;
const PATENTAMIENTO = 1_150_000;
const BONIFICACION = 900_000;
const TOTAL = PRECIO + PATENTAMIENTO - BONIFICACION;
const ENTREGA = 8_000_000;
const PERMUTA = 9_500_000;
const SALDO = TOTAL - ENTREGA - PERMUTA;

// Plan de ahorro 70/30 en 84 cuotas: el 70 % del valor móvil en cuotas puras y el 30 % al adjudicar.
const VALOR_MOVIL = 31_500_000;
const PLAN_CUOTAS = 84;
const PLAN_EN_CUOTAS = 70;
const CUOTA_PURA = (VALOR_MOVIL * PLAN_EN_CUOTAS) / 100 / PLAN_CUOTAS;
const LICITACION_CUOTAS = 12;
const LICITACION = LICITACION_CUOTAS * CUOTA_PURA;

// Leasing con los números del broker: valor del bien y cuota sin IVA; anticipo e IVA se calculan.
const LEASING = { meses: 36, valorBien: 26_000_000, anticipoPct: 10, cuota: 820_000, iva: 21 };
const conIva = (n: number) => n * (1 + LEASING.iva / 100);
const LEASING_CANONES = LEASING.meses - 1; // mensual: una cuota por mes después del anticipo
const LEASING_ANTICIPO = (LEASING.valorBien * LEASING.anticipoPct) / 100;

const NUMERO = '#0148';
const VISITAS = 3;

export const presupuesto = {
  title: 'Mandás el presupuesto.',
  soft: 'Te avisa cuando lo abren.',
  texto: [
    'Cotizás hasta 3 autos, con el usado en parte de pago y hasta 4 formas de financiarlo, plan de ahorro y leasing incluidos.',
    'El cliente lo abre sin registrarse. En ese momento, al vendedor le llega el aviso: llamás en el momento justo, no tres días después.',
    'La lista de planes de cada administradora se sube en Excel y la IA la lee. Quasor estima la licitación y el pago al adjudicar.',
  ],
  // La notificación de la app cuando el lead vuelve a abrir el presupuesto.
  aviso: {
    app: 'Quasor',
    cuando: 'ahora',
    titulo: `Romina C. volvió a abrir el presupuesto ${NUMERO}`,
    cuerpo: `${VISITAS} visitas · la anterior hace 1 día`,
  },
  ficha: {
    numero: NUMERO,
    estado: 'Vigente',
    lead: 'Romina C.',
    vendedor: 'Paula G.',
    vigenciaDias: 15,
    visitas: `${VISITAS} visitas`,
    ultimaVez: 'Última vez recién',
    auto: AUTO_0KM,
    desglose: [
      { label: 'Precio', valor: pesos(PRECIO) },
      { label: 'Patentamiento', valor: pesos(PATENTAMIENTO) },
      { label: 'Bonificación', valor: menos(BONIFICACION) },
      { label: 'Total', valor: pesos(TOTAL), fuerte: true },
      { label: 'Entrega en efectivo', valor: menos(ENTREGA) },
      { label: `Permuta · ${USADO.titulo} · ${USADO.km.toLocaleString('es-AR')} km`, valor: menos(PERMUTA) },
      { label: 'Saldo', valor: pesos(SALDO), fuerte: true },
    ],
    plan: {
      titulo: `Plan de ahorro · Plan ${PLAN_EN_CUOTAS}/${100 - PLAN_EN_CUOTAS} en ${PLAN_CUOTAS} cuotas`,
      celdas: [
        { label: 'Valor móvil', valor: pesos(VALOR_MOVIL) },
        { label: `${100 - PLAN_EN_CUOTAS} % al adjudicar`, valor: pesos((VALOR_MOVIL * (100 - PLAN_EN_CUOTAS)) / 100) },
        { label: 'Cuota pura', valor: pesos(CUOTA_PURA) },
      ],
      licitacionTitulo: 'Licitación (estimado)',
      licitacion: { label: `${LICITACION_CUOTAS} cuotas puras × ${pesos(CUOTA_PURA)}`, valor: pesos(LICITACION) },
      licitacionNota: `Equivale al ${Math.round((LICITACION / VALOR_MOVIL) * 100)} % del valor móvil.`,
    },
    leasing: {
      titulo: 'Leasing',
      resumen: `Mensual · ${LEASING.meses} meses · IVA ${LEASING.iva} %`,
      filas: [
        { label: 'Cuota', valor: `${pesos(conIva(LEASING.cuota))} con IVA` },
        { label: 'Cánones', valor: String(LEASING_CANONES) },
        { label: `Anticipo (${LEASING.anticipoPct} %)`, valor: `${pesos(conIva(LEASING_ANTICIPO))} con IVA` },
      ],
    },
  },
};

/* ------------------------------------------------------ 4 · permuta, boleto y venta */
export const permuta = {
  title: 'Permuta, boleto y venta,',
  soft: 'en la misma oportunidad.',
  columnas: [
    {
      titulo: 'Permuta',
      texto: ['El usado queda con su tasación, el peritaje y las fotos. En la venta se descuenta.'],
    },
    {
      titulo: 'Boleto de reserva',
      texto: ['Sale numerado, con el logo y las cuentas de la marca que cobra. Se imprime o va por WhatsApp.'],
    },
    {
      titulo: 'Venta',
      texto: ['Bonificación de fábrica, chasis, motor y patentamiento. Si el descuento pasa tu techo, queda pendiente de aprobación.'],
    },
  ],
};

/* ------------------------------------------------------------------ 5 · gerencia */
// La vista Terminal del período: las ventas son las de plan más las convencionales; las
// financiadas salen de las convencionales. Los leads (digitales + salón) son los del tablero.
const T = { digitales: 142, salon: 21, testDrives: 17, ventasPlan: 3, ventasConvencionales: 10, financiadas: 5, presupuestos: 46 };

export const gerencia = {
  title: 'Ves quién no contestó.',
  soft: 'La terminal, en un clic.',
  texto: [
    '**Gerencia** muestra por vendedor cuántas consultas tuvo, cuántas contactó, cuánto tardó en la primera respuesta y cuántas se le pasaron a otro. Con filtro por sucursal.',
    'En **Terminal** están las cifras que te pide la marca, listas para mandar en PDF, imagen o enlace.',
  ],
  terminal: {
    titulo: 'Terminal',
    compartir: 'Compartir',
    kpis: [
      { label: 'Leads digitales', valor: T.digitales },
      { label: 'Leads de salón', valor: T.salon },
      { label: 'Test drives', valor: T.testDrives },
      { label: 'Ventas', valor: T.ventasPlan + T.ventasConvencionales },
      { label: 'Ventas de plan', valor: T.ventasPlan },
      { label: 'Ventas financiadas', valor: T.financiadas },
      { label: 'Presupuestos emitidos', valor: T.presupuestos },
    ],
  },
  link: { href: '/medir-publicidad', label: 'Cuánto te cuesta vender por campaña' },
};

/* ------------------------------------------------------- 6 · para tu concesionaria */
export const tipos = {
  title: 'Una sucursal o un grupo con varias marcas.',
  columnas: [
    {
      titulo: 'Concesionaria oficial',
      texto: ['Test drive, plan de ahorro, boleto, reporte para la terminal y **Modo evento** para lanzamientos. Un curso en video forma a tus vendedores.'],
    },
    {
      titulo: 'Grupo multimarca',
      texto: ['Cada marca con su razón social, logo, cuentas y talonario. Reparto por sucursal. Cada persona entra con su usuario a todas las marcas del grupo.'],
    },
    {
      titulo: 'Agencia de usados',
      texto: ['Cada unidad con VIN, patente y kilómetros. Los avisos de Mercado Libre se vinculan solos por patente o VIN.'],
    },
  ],
};

/* ------------------------------------------------- clientes (dentro del bloque 6) */
export const clientes = {
  label: 'Ya lo usan',
  text: 'Lo usa el Grupo Giama en sus concesionarias MG, Chery y Fiat, y en Senderos, su local multimarca.',
  clientes: ['mg', 'chery', 'fiat', 'senderos'] as ('mg' | 'chery' | 'fiat' | 'senderos')[],
};

/* --------------------------------------------------------------- preguntas */
export const preguntas: FaqItem[] = [
  {
    q: '¿Quasor hace postventa, taller o turnos de servicio?',
    a: 'No. Quasor es para el salón de ventas: consultas, test drive, presupuestos, permutas, boletos y ventas de 0 km, usados y plan de ahorro. No maneja taller, turnos de servicio, repuestos ni garantías, y no reemplaza tu sistema de gestión. Si hoy usás uno para eso, lo seguís usando.',
  },
  {
    q: '¿Sirve para vender plan de ahorro?',
    a: 'Sí. El presupuesto lleva uno o más planes por auto, con la licitación estimada y el pago al adjudicar. La lista de cada administradora se importa con IA desde su Excel. Las consultas de plan pueden tener su propio reparto, y las ventas de plan cuentan aparte en Gerencia. No gestiona la cartera de ahorristas.',
  },
  {
    q: '¿Qué pasa si un vendedor no contesta una consulta?',
    a: 'Si prendés la reasignación, la consulta pasa al siguiente vendedor del reparto cuando vence el plazo. El plazo va de 1 a 120 horas hábiles, con uno general y otro por vendedor si querés. Antes de que venza, el vendedor recibe un aviso. En Gerencia ves cuántas se le pasaron a cada uno.',
  },
  {
    q: '¿Funciona para un grupo con varias marcas y sucursales?',
    a: 'Sí. Cada marca tiene su razón social, logo, cuentas y talonario, y el boleto sale con la marca del 0 km. El reparto va primero por sucursal y después por vendedor. Los gerentes de sucursal ven solo a su gente. Con un usuario pasás de una empresa del grupo a otra.',
  },
  {
    q: '¿Se conecta con el sistema de la terminal o con mi sistema de gestión?',
    a: 'Hoy no hay conexión directa. Lo que sí tenés es el reporte para la terminal: leads digitales y de salón, test drives, ventas, ventas de plan, ventas financiadas y presupuestos emitidos del período, en PDF, en imagen o con un enlace. Y cualquier lista se exporta a CSV para tu sistema.',
  },
  {
    q: '¿Puedo traer los clientes que tengo en otro sistema?',
    a: 'Sí. Importás una planilla de Excel o un CSV en tres pasos: archivo, columnas y revisión, hasta 1.000 filas por vez, y nada se crea hasta el último paso. En la puesta en marcha lo hacemos nosotros con vos. En general, en 1 o 2 semanas tu equipo ya lo está usando; con personalizaciones, hasta 4.',
  },
  {
    q: '¿El presupuesto calcula el leasing?',
    a: 'Sí. En el leasing cargás los números del broker y Quasor muestra los cánones, el IVA, la tasa directa y las deducciones de Ganancias y Bienes Personales. Cada auto puede ir a la vez con su precio, uno o más planes de ahorro y uno o más leasings.',
  },
  {
    q: '¿Qué hace Quasor IA?',
    a: 'Contesta preguntas sobre tus datos y te abre la lista con los filtros puestos. También carga lo que le contás, pero lo guarda recién cuando confirmás. Ve lo mismo que tu usuario, nada más. Se activa por empresa.',
  },
];

/* ------------------------------------------------------------------ cierre */
export const cierre = {
  title: 'Miralo con tus autos.',
  text: `Una llamada de ${DEMO_MINUTOS} minutos. La demo no cuesta nada.`,
};
