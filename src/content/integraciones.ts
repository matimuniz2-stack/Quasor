// Textos de /integraciones y de sus cuatro páginas (contenido/integraciones.md).
// «**texto**» va en negrita (src/components/integraciones/texto.ts).
//
// Reglas (docs/web.md y contenido/integraciones.md):
// · Zonaprop y Argenprop solo en texto y siempre «a través de Tokko», sin logos. Sin
//   logo de WhatsApp. No decimos integración con WhatsApp ni con portales.
// · El gasto de Meta y Google entra todas las noches, con el día anterior.
// · Datos de ejemplo: nombre de pila con inicial, barrios, sin fechas fijas, y las
//   cuentas calculadas (CPL = inversión ÷ consultas; costo por venta = inversión ÷ ventas).
import type { FaqItem } from '../lib/schema';
import { pesos } from '../components/publicidad/calculo';

export type Link = { href: string; label: string };
export type Seccion = { id?: string; label: string; title?: string; soft?: string; paras: string[]; link?: Link };
export type Cliente = 'zamboni' | 'mg' | 'chery' | 'fiat' | 'senderos';

export const LINKS = {
  inmobiliarias: { href: '/inmobiliarias', label: 'Quasor para inmobiliarias' },
  concesionarias: { href: '/concesionarias', label: 'Quasor para concesionarias' },
  medir: { href: '/medir-publicidad', label: 'Cómo se mide la publicidad' },
  tokko: { href: '/integraciones/tokko', label: 'Tokko + Quasor' },
  meta: { href: '/integraciones/meta', label: 'Meta Lead Ads + Quasor' },
  mercadoLibre: { href: '/integraciones/mercado-libre', label: 'Mercado Libre + Quasor' },
  googleAds: { href: '/integraciones/google-ads', label: 'Google Ads + Quasor' },
  todas: { href: '/integraciones', label: 'Todas las integraciones' },
} satisfies Record<string, Link>;

/* =================================================================== índice */
export const indice = {
  title: 'Integraciones: Meta, Tokko, Mercado Libre y Google · Quasor',
  description: 'Las consultas entran solas a Quasor desde Meta, Tokko, Mercado Libre, Google Ads y tu web. Qué trae cada integración y cada cuánto se actualiza.',
  h1: 'Las consultas entran solas,',
  h1Soft: 'desde donde ya trabajás.',
  lead: 'Conectamos tus cuentas en la puesta en marcha. Desde ese día, cada consulta entra sola, con su origen.',
  lista: {
    columnas: ['Integración', 'Qué trae', 'Cada cuánto', 'Rubro'],
    filas: [
      { nombre: 'Meta Lead Ads', logo: 'meta', href: '/integraciones/meta', trae: 'Los formularios de Facebook e Instagram, con su anuncio. Y el gasto de cada anuncio', cuando: 'Consultas, en el momento. Gasto, cada noche', rubro: 'Los dos' },
      { nombre: 'Tokko Broker', logo: 'tokko', href: '/integraciones/tokko', trae: 'Las consultas de Tokko, con su agente. Y tus propiedades', cuando: 'Consultas cada 30 minutos. Propiedades cada hora', rubro: 'Inmobiliarias' },
      { nombre: 'Mercado Libre', logo: 'mercadolibre', href: '/integraciones/mercado-libre', trae: 'Los contactos de tus avisos, atados a la unidad', cuando: 'En el momento, con respaldo cada 10 minutos. Inmobiliarias con Tokko: por Tokko, cada 30', rubro: 'Los dos' },
      { nombre: 'Google Ads', logo: 'google', href: '/integraciones/google-ads', trae: 'Los formularios de tus anuncios de Google. Y el gasto de cada campaña', cuando: 'En el momento o cada 15 minutos, según cómo quede el formulario. Gasto, cada noche', rubro: 'Los dos' },
      { nombre: 'Formularios de tu web', logo: null, href: null, trae: 'Los formularios de tu sitio, con la campaña que trajo al visitante', cuando: 'Cuando se envía el formulario', rubro: 'Los dos' },
    ],
    nota: 'Zonaprop y Argenprop entran a través de Tokko, con su origen marcado. No hay integración directa con portales.',
  },
  enlaces: [LINKS.inmobiliarias, LINKS.concesionarias, LINKS.medir],
  cierre: {
    title: '¿Usás algo que no está en la lista?',
    text: 'Contanos en la demo. Si es un desarrollo de días, lo sumamos. Si no, te decimos que no.',
  },
  preguntas: [
    { q: '¿Cuánto tarda en entrar una consulta de un anuncio de Meta?', a: 'Entra en el momento en que la persona envía el formulario: Meta le avisa a Quasor y la consulta se crea con su oportunidad, su anuncio de origen y su vendedor. Si un aviso de Meta queda a medias, Quasor lo retoma solo cada 10 minutos, así que no se pierde.' },
    { q: '¿Quasor se conecta con Zonaprop y Argenprop?', a: 'No de forma directa. Si tu inmobiliaria usa Tokko Broker, las consultas que te llegan de Zonaprop y de Argenprop entran a Quasor a través de Tokko, cada 30 minutos, con el portal marcado como origen. Así sabés de dónde vino cada consulta sin cargar nada a mano.' },
    { q: '¿Se integra con WhatsApp?', a: 'No como canal de entrada. Desde cada consulta abrís el WhatsApp del cliente con el mensaje armado, y eso la marca como contactada. Los mensajes siguen en tu WhatsApp: Quasor no los lee. Si querés un bot que conteste tu WhatsApp, lo hacemos como desarrollo a medida.' },
    { q: '¿Quién conecta las cuentas?', a: 'Nosotros, en la puesta en marcha, con el acceso que nos des. Conectás tus cuentas de Meta, Google y Mercado Libre una vez y elegís cuáles sincronizar. Si después Meta o Google cortan el acceso, Quasor avisa por la app, por push y por mail.' },
    { q: '¿Tienen una API para conectar otros sistemas?', a: 'Hoy no hay una API pública. Lo que sí hay es un aviso automático que manda tus propiedades a la web de tu inmobiliaria cada vez que cambian, y la exportación a CSV de cualquier lista, hasta 20.000 consultas por descarga. Si necesitás otra conexión, la vemos como desarrollo a medida.' },
  ] as FaqItem[],
};

/* ==================================================================== Tokko */
export const tokko = {
  title: 'Tokko + Quasor: las consultas de Tokko, en tu CRM',
  description: 'Seguí publicando con Tokko Broker. Las consultas entran a Quasor cada 30 minutos, le llegan al agente que corresponde y se miden hasta la venta.',
  crumb: 'Tokko + Quasor',
  label: 'Para inmobiliarias',
  h1: 'Tokko + Quasor.',
  h1Soft: 'Vos publicás, Quasor ordena.',
  lead: 'Tokko difunde tus propiedades. Quasor reparte las consultas, las sigue hasta la venta y te dice qué publicidad vendió.',
  // Figura del hero: la tarjeta de la integración (etiquetas de la app) y dos leads con su fuente.
  figura: {
    tarjeta: { nombre: 'Tokko Broker', estado: 'Conectado', descripcion: 'Sincroniza tus propiedades desde Tokko Broker.', sync: 'Última sincronización: hoy, 10:15', botones: ['Desconectar', 'Actualizar clave API'] },
    leads: [
      { nombre: 'Valeria O.', fuente: 'Zonaprop', interes: 'Depto 2 amb. en Plaza Mitre' },
      { nombre: 'Ricardo P.', fuente: 'Tokko Broker', interes: 'PH 3 amb. en La Perla' },
    ],
  },
  cadaUno: {
    title: 'Tokko publica.',
    soft: 'Quasor reparte, sigue y mide.',
    columnas: ['Con Tokko seguís', 'Con Quasor sumás'],
    filas: [
      ['Cargando y difundiendo tus propiedades.', 'Cada consulta asignada a su agente, con aviso al celular.'],
      ['Publicando en los portales que tengas contratados.', 'El tablero de oportunidades, con etapas y tareas.'],
      ['Tu red y tus colegas.', 'El gasto de Meta atado a cada consulta y el costo por venta por campaña.'],
    ],
  },
  sincronizacion: {
    title: 'Las consultas, cada 30 minutos.',
    soft: 'Las propiedades, cada hora.',
    paras: [
      'Entran las consultas que en Tokko tienen un agente asignado y un email o un teléfono. No entran los propietarios ni los contactos cerrados en Tokko.',
      'Las propiedades se actualizan solas cada hora. Si necesitás un cambio ya, **Sincronizar con Tokko** lo trae en el momento.',
      'El primer día trae las consultas de los últimos 30 días.',
    ],
  },
  filas: [
    {
      label: 'Reparto',
      title: 'Al mismo agente que en Tokko.',
      paras: [
        'La consulta va al usuario de Quasor que tiene el mismo email que su agente en Tokko. Si el cliente ya tiene una oportunidad abierta, se suma ahí y sigue con esa persona. Si el agente no tiene usuario en Quasor, vuelve con quien atendió antes al cliente o va al reparto.',
      ],
    },
    {
      label: 'Portales',
      title: 'Sabés de qué portal vino cada consulta.',
      paras: [
        'Zonaprop y Argenprop entran a través de Tokko, con el portal marcado. Las consultas de Mercado Libre también llegan por Tokko; la conexión directa vincula tus publicaciones.',
      ],
      link: LINKS.mercadoLibre,
    },
    {
      label: 'Conexión',
      title: 'Con la clave de API de Tokko, una sola vez.',
      paras: ['La clave está en Tokko Broker, en **Mi Empresa › Permisos**. La pegamos en Quasor en la puesta en marcha.'],
    },
  ] as Seccion[],
  usan: { label: 'Ya lo usan', texto: 'Zamboni Negocios Inmobiliarios, en Mar del Plata, trabaja con Tokko y Quasor juntos.', clientes: ['zamboni'] as Cliente[] },
  enlaces: [LINKS.inmobiliarias, LINKS.medir, LINKS.mercadoLibre],
  preguntas: [
    { q: '¿Tengo que dejar Tokko para usar Quasor?', a: 'No. Seguís cargando y publicando tus propiedades en Tokko, como hoy. Quasor toma las consultas cada 30 minutos, se las pasa al agente con el mismo email y las sigue hasta la venta. Las propiedades se copian solas cada hora, así no cargás nada dos veces.' },
    { q: '¿Cada cuánto se actualiza?', a: 'Las consultas entran cada 30 minutos y las propiedades se actualizan una vez por hora, a los 15 minutos de cada hora. Si cambiaste un precio y lo necesitás ya en Quasor, el botón Sincronizar con Tokko trae las propiedades en el momento. El primer día se traen las consultas de los últimos 30 días.' },
    { q: '¿Cómo sé si una consulta vino de Zonaprop o de Argenprop?', a: 'Quasor lee la etiqueta de origen que Tokko le pone a cada contacto. Las consultas de Zonaprop y de Argenprop quedan marcadas con su portal como fuente, y las podés filtrar o contar en tus tableros. Las de otros portales quedan con la etiqueta que traen desde Tokko.' },
    { q: '¿Qué pasa si el agente de Tokko no tiene usuario en Quasor?', a: 'La consulta no se pierde. Si el cliente ya tenía una oportunidad abierta, se suma ahí. Si no, vuelve con quien lo atendió antes, dentro de los días que definas, o con quien le vendió. Si no hay nadie, va al reparto automático entre tus vendedores.' },
    { q: '¿Sirve para concesionarias?', a: 'No. Tokko Broker es un sistema para inmobiliarias y la integración solo se ofrece en ese rubro. En una concesionaria, las consultas entran desde Meta, Mercado Libre, Google Ads, tu web y los QR del salón, y se reparten igual entre tus vendedores.' },
  ] as FaqItem[],
};

/* ===================================================================== Meta */
// La campaña del ejemplo (la misma en /integraciones/meta y /integraciones/google-ads).
const META_CAMPANA = { nombre: 'Ventas · Deptos 2 amb', inversion: 1_260_000, leads: 84, ventas: 3 };
const GOOGLE_PLATAFORMA = { inversion: 540_000, leads: 27 };

export const meta = {
  title: 'Meta Lead Ads + Quasor: cada consulta, a su vendedor',
  description: 'Los formularios de Facebook e Instagram entran a Quasor en el momento, con su anuncio, y le llegan al vendedor que le toca. El gasto entra cada noche.',
  crumb: 'Meta',
  h1: 'Formularios de Meta,',
  h1Soft: 'directo al vendedor.',
  lead: 'Cada formulario de Facebook e Instagram entra a Quasor en el momento, con su anuncio, y le suena al vendedor.',
  // Figura del hero (inmobiliaria): la tarjeta «Datos» de la ficha del lead, con el
  // anuncio de origen y su camino, y el aviso «Nuevo lead asignado».
  figura: {
    lead: 'Florencia A.',
    fuente: 'Meta Ads',
    anuncio: 'Depto 2 amb. con balcón',
    conjunto: 'Centro 30-55',
    campana: META_CAMPANA.nombre,
    responsable: 'Lucía F.',
    aviso: { app: 'Quasor', cuando: 'ahora', titulo: 'Nuevo lead asignado', cuerpo: 'Florencia A. · Depto 2 amb. con balcón · Meta Ads' },
  },
  filas: [
    {
      label: 'Entrada',
      title: 'Cada consulta, con su anuncio, su oportunidad y su vendedor.',
      paras: [
        'Entra con su oportunidad creada y su anuncio de origen: campaña, conjunto y anuncio. Se reparte con tus porcentajes o con responsables por campaña o anuncio.',
        'Si el cliente ya existía, se suma a su ficha: se lo reconoce por el teléfono o el email.',
      ],
    },
  ] as Seccion[],
  gasto: {
    title: 'Sabés cuánto te cuesta cada consulta',
    soft: 'y cada venta.',
    paras: [
      'El gasto de tus campañas entra solo, todas las noches, con el día anterior.',
      'Por anuncio ves el costo por consulta. Por campaña, además, las ventas y el costo por venta.',
    ],
    link: { href: '/medir-publicidad', label: 'Cómo se calcula el costo por venta' },
    columnas: ['Campaña', 'Inversión', 'Leads', 'Costo por Lead', 'Ventas atribuidas', 'Costo por venta'],
    fila: [
      META_CAMPANA.nombre,
      pesos(META_CAMPANA.inversion),
      META_CAMPANA.leads,
      pesos(META_CAMPANA.inversion / META_CAMPANA.leads),
      META_CAMPANA.ventas,
      pesos(META_CAMPANA.inversion / META_CAMPANA.ventas),
    ],
  },
  filas2: [
    {
      label: 'Cuentas y páginas',
      title: 'Dos sucursales, la misma página de Facebook.',
      paras: [
        'Conectás todas tus cuentas y páginas. Si dos empresas del grupo comparten página, cada consulta va a una u otra según una palabra del formulario, como el nombre de la sucursal.',
      ],
    },
    {
      label: 'Sin sorpresas',
      title: 'Si Meta corta el acceso, te avisa.',
      paras: [
        'Quasor revisa las conexiones todos los días y, además, se da cuenta apenas falla una consulta o la carga del gasto. Avisa en la app, por push y por mail.',
        'Al volver a conectar, las consultas que quedaron esperando entran solas con su fecha original.',
      ],
    },
  ] as Seccion[],
  usan: { label: 'Ya lo usan', texto: 'Así entran hoy las consultas de Meta de Zamboni Negocios Inmobiliarios y de MG y Chery, del Grupo Giama.', clientes: ['zamboni', 'mg', 'chery'] as Cliente[] },
  enlaces: [LINKS.medir, LINKS.inmobiliarias, LINKS.concesionarias],
  preguntas: [
    { q: '¿Cuánto tarda en llegarle la consulta al vendedor?', a: 'Llega en el momento en que la persona envía el formulario. Meta le avisa a Quasor, la consulta se crea con su oportunidad y su anuncio, y el vendedor recibe el aviso «Nuevo lead asignado», también en el celular. Si algo queda a medias, Quasor lo retoma solo cada 10 minutos.' },
    { q: '¿Puedo ver el costo por venta de cada anuncio?', a: 'Por anuncio ves la inversión, las consultas y el costo por consulta. Las ventas y el costo por venta se ven por campaña y por plataforma, porque una venta tarda semanas y pasa por varios anuncios. La venta se le asigna al anuncio de la oportunidad que se vendió.' },
    { q: '¿Cada cuánto se actualiza el gasto?', a: 'Todas las noches. Quasor trae de Meta el gasto del día anterior y repasa la última semana, porque Meta corrige sus números durante varios días. Por eso, en un período que llega a hoy, la inversión y el costo por consulta cuentan hasta ayer, y así lo indica la tarjeta.' },
    { q: '¿Y los anuncios que llevan a WhatsApp?', a: 'Esas charlas no crean consultas en Quasor: siguen en tu WhatsApp. Lo que sí entra es su gasto, y Meta informa cuántas conversaciones se iniciaron, que cuentan en el costo por consulta. Para que cada interesado quede registrado y asignado, conviene usar formularios de Meta.' },
    { q: '¿Sirve si tengo dos sucursales que publican con la misma página?', a: 'Sí. La página se comparte entre las dos empresas. Cada consulta nueva va a la sucursal cuya palabra aparece en las respuestas del formulario, por ejemplo su nombre; si no aparece ninguna, queda en la dueña de la página. La palabra la aprueba la dueña y se cambia cuando quieras.' },
  ] as FaqItem[],
};

/* ============================================================ Mercado Libre */
export const mercadoLibre = {
  title: 'Mercado Libre + Quasor: los contactos de tus avisos',
  description: 'Quien toca WhatsApp o pide el teléfono en tu aviso de Mercado Libre entra a Quasor con nombre, teléfono y la unidad del aviso, y le llega a un vendedor.',
  crumb: 'Mercado Libre',
  h1: 'Mercado Libre,',
  h1Soft: 'cada contacto con dueño.',
  lead: 'Quien toca WhatsApp o pide el teléfono en tu aviso entra como consulta, con la unidad y su vendedor.',
  // Figura del hero (concesionaria): la tarjeta del lead y el comentario de sistema que
  // queda en la Actividad, armado como lo arma la app. Unidad genérica, sin marca de
  // terceros ni patente; el monto con el formato de la app («ARS 41.500.000»).
  figura: {
    lead: 'Javier R.',
    fuente: 'Mercado Libre',
    unidad: 'Pick-up doble cabina 4x4 2022',
    publicacion: 'Pick-up doble cabina 4x4 2022',
    precio: 41_500_000,
    accion: 'apretó el botón de WhatsApp',
    chip: 'Ver publicación',
  },
  filas: [
    {
      label: 'Entrada',
      title: 'Cada contacto del aviso, en el momento.',
      paras: [
        'Entran los contactos que deja el comprador: WhatsApp, teléfono, pedido de contacto, visita o cotización. Como respaldo, Quasor revisa cada cuenta cada 10 minutos.',
        'Si vuelve a consultar pasadas 24 horas, o por otra publicación, al vendedor le llega la notificación **Volvió a consultar**.',
      ],
    },
    {
      label: 'Publicaciones',
      title: 'Cada aviso, vinculado a su auto o a su propiedad.',
      paras: [
        'Quasor vincula solo cada publicación con su ficha. En autos, por patente o por VIN. En propiedades, por código de referencia o, si no hay, por dirección, precio y superficie. Si duda, te deja la sugerencia.',
        'Las publicaciones se vuelven a leer cada 6 horas.',
      ],
    },
    {
      label: 'Reparto',
      title: 'Al vendedor del aviso, o al que le toca.',
      paras: ['Si el cliente ya tiene una oportunidad abierta, sigue con esa persona. Si no, va al vendedor de la publicación o de la ficha. Si no hay ninguno, al reparto.'],
    },
    {
      label: 'Cuentas',
      title: 'Una cuenta de Mercado Libre para todo el grupo.',
      paras: ['Una misma cuenta puede servir a varias empresas, una por marca: cada publicación va a su empresa.'],
    },
    {
      label: 'Inmobiliarias con Tokko',
      title: 'Las consultas llegan por Tokko.',
      paras: ['La conexión con Mercado Libre se usa para vincular tus publicaciones con cada propiedad.'],
      link: LINKS.tokko,
    },
  ] as Seccion[],
  usan: { label: 'Ya lo usan', texto: 'Lo usan MG, Chery y Senderos, del Grupo Giama.', clientes: ['mg', 'chery', 'senderos'] as Cliente[] },
  enlaces: [LINKS.concesionarias, LINKS.inmobiliarias, LINKS.tokko],
  preguntas: [
    { q: '¿Qué contactos de Mercado Libre entran a Quasor?', a: 'Los que deja el comprador en tu aviso: cuando aprieta el botón de WhatsApp, pide ver el teléfono, pide que lo contacten, coordina una visita o pide una cotización. Cada uno entra como consulta con nombre, teléfono y la publicación, y en la actividad queda qué hizo el comprador.' },
    { q: '¿Cuánto tarda en entrar?', a: 'Entra en el momento: Mercado Libre le avisa a Quasor apenas el comprador deja el contacto. Como respaldo, Quasor revisa cada cuenta conectada cada 10 minutos. Si la conexión se corta, la tarjeta pide reconectar y, al hacerlo, entran solas las consultas que llegaron durante el corte.' },
    { q: '¿Por qué un contacto no entró?', a: 'Si Mercado Libre no informa ni el email ni el teléfono del comprador, por ejemplo porque no inició sesión, no se puede crear la consulta. También puede pasar que la cuenta necesite reconectarse. Si el comprador ya estaba cargado, no se duplica: el contacto se suma a su ficha.' },
    { q: '¿Cómo sabe Quasor de qué auto es el aviso?', a: 'Vincula cada publicación con la unidad de tu inventario. En autos busca primero la misma patente, después el VIN y por último una sola unidad con la misma marca, modelo y año. Si no está seguro, deja la publicación pendiente con una sugerencia para que la confirmes vos.' },
    { q: 'Tengo varias marcas con una sola cuenta de Mercado Libre. ¿Sirve?', a: 'Sí. Una misma cuenta puede servir a varias empresas de Quasor. La segunda empresa que la conecta pide acceso y la primera lo aprueba. Cada publicación va a una sola empresa, que Quasor elige por el SKU, el vendedor o la marca del auto, y sus consultas entran ahí.' },
  ] as FaqItem[],
};

/* =============================================================== Google Ads */
export const googleAds = {
  title: 'Google Ads + Quasor: formularios y gasto, en un lugar',
  description: 'Las consultas de tus formularios de Google Ads entran a Quasor con su campaña y el gasto se carga cada noche. Costo por consulta y por venta, junto a Meta.',
  crumb: 'Google Ads',
  h1: 'Google Ads,',
  h1Soft: 'consultas y gasto juntos.',
  lead: 'Los formularios entran solos, con su campaña, y el gasto, cada noche. Google y Meta, en el mismo tablero.',
  // Figura del hero: una fila por plataforma, mismo período (etiquetas de la tabla de anuncios de la app).
  figura: {
    columnas: ['Plataforma', 'Inversión', 'Leads', 'Costo por Lead'],
    filas: [
      ['Meta', pesos(META_CAMPANA.inversion), META_CAMPANA.leads, pesos(META_CAMPANA.inversion / META_CAMPANA.leads)],
      ['Google', pesos(GOOGLE_PLATAFORMA.inversion), GOOGLE_PLATAFORMA.leads, pesos(GOOGLE_PLATAFORMA.inversion / GOOGLE_PLATAFORMA.leads)],
    ],
  },
  filas: [
    {
      label: 'Entrada y gasto',
      title: 'Formularios de clientes potenciales y gasto por campaña.',
      paras: [
        'Entran los formularios de Búsqueda, Display y YouTube: en el momento o cada 15 minutos, según cómo quede configurado el formulario. El gasto, todas las noches.',
        'Los formularios de tu web también quedan atados a su campaña de Google.',
      ],
    },
    {
      label: 'Resultados',
      title: 'Google y Meta, con la misma vara.',
      paras: ['Costo por consulta de cada plataforma y campaña. Y por campaña, el costo por venta.'],
      link: LINKS.medir,
    },
    {
      label: 'Lista para conectar',
      title: 'Google ya aprobó a Quasor.',
      paras: ['Si pautás en Google, la dejamos andando en la puesta en marcha.'],
    },
  ] as Seccion[],
  enlaces: [LINKS.medir, LINKS.meta],
  preguntas: [
    { q: '¿Hace falta configurar algo en Google Ads?', a: 'Sí, un paso por formulario. Quasor te da una URL y una clave para pegar en cada formulario de clientes potenciales. Con eso, las consultas entran en el momento. Si falta en algún formulario, igual llegan, pero por una revisión de respaldo cada 15 minutos que mira las últimas 24 horas.' },
    { q: '¿Cada cuánto se actualiza el gasto de Google?', a: 'Todas las noches. Quasor trae el gasto del día anterior de cada campaña y repasa la última semana por si Google corrigió algún número. En un período que llega a hoy, la inversión y el costo por consulta cuentan hasta ayer, y la tarjeta del tablero lo aclara.' },
    { q: '¿Puedo comparar Google con Meta?', a: 'Sí. En el mismo tablero ves la inversión, las consultas y el costo por consulta de cada plataforma, y bajás a cada campaña. Por campaña ves también las ventas y el costo por venta. Así sabés en cuál de las dos te conviene poner el próximo peso.' },
    { q: '¿Entran las llamadas que salen del anuncio?', a: 'No. Quasor toma los formularios de clientes potenciales y el gasto. Las llamadas que salen de un anuncio de Google no se registran solas, porque Quasor no se conecta con la telefonía. Si el vendedor atiende una, la carga en un minuto y marca el resultado con el botón Llamé.' },
  ] as FaqItem[],
};
