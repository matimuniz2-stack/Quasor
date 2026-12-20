// Textos de /a-medida (contenido/a-medida.md). «**texto**» va en negrita.
//
// Reglas: es «la puerta abierta, nunca el titular». Sin nombres de trabajos hechos ni
// capturas: los ejemplos van sin nombre. El bot de WhatsApp es un desarrollo aparte,
// nunca una función de Quasor: sin logo de WhatsApp ni su verde, y fuera de cualquier
// fragmento del CRM. Sin precios.
import type { FaqItem } from '../lib/schema';

/** El mensaje propio de esta página: la hoja de la demo (rubro y vendedores) no aplica acá. */
export const MENSAJE_A_MEDIDA = 'A MEDIDA. Hola, quiero consultar por un desarrollo a medida.';
/** Evento de Plausible del botón «Contanos qué necesitás» (props: lugar). */
export const EVENTO_A_MEDIDA = 'WhatsApp a medida';

export const meta = {
  title: 'A medida: webs, tableros, bots y automatizaciones · Quasor',
  description: 'Webs conectadas a tu CRM, tableros, automatizaciones y bots de WhatsApp, hechos para tu negocio por el equipo de Quasor, en Mar del Plata.',
  serviceName: 'Desarrollos a medida',
};

export const hero = {
  h1: 'Lo que el CRM no trae,',
  h1Soft: 'lo hacemos.',
  lead: 'Webs, tableros, automatizaciones y bots de WhatsApp para negocios que necesitan algo propio. Los hace el equipo de Quasor.',
  boton: 'Contanos qué necesitás',
  rubros: [
    { id: 'webs', label: 'Webs' },
    { id: 'tableros', label: 'Tableros' },
    { id: 'automatizaciones', label: 'Automatizaciones' },
    { id: 'bot', label: 'Bots de WhatsApp' },
  ],
};

export const webs = {
  title: 'Una web que manda las consultas a tu CRM.',
  paras: [
    'La web de tu inmobiliaria, tu concesionaria o tu marca, con tu catálogo. Si usás Quasor, cada formulario entra como consulta, con su campaña.',
    'Para un comercio o un consultorio, la web está lista en 7 días, con boceto sin cargo.',
  ],
  ejemplosLabel: 'Ejemplos',
  ejemplos: [
    'La web de una inmobiliaria de Mar del Plata, con las propiedades al día desde el CRM.',
    'Las webs de dos marcas de un grupo automotor, con catálogo de 0 km, ficha técnica y formularios que entran a Quasor.',
  ],
  link: { href: '/webs', label: 'Webs para negocios, lista en 7 días' },
  esquema: {
    form: 'Formulario de tu web',
    quasor: 'Quasor',
    vendedor: 'Vendedor',
    catalogo: 'Catálogo de tu web',
    vuelta: 'cuando cambia una unidad',
  },
};

export const filas = [
  {
    id: 'tableros',
    label: 'Tableros',
    title: 'Los números de tu negocio, en una pantalla.',
    paras: [
      'El tablero que mirás cada semana: ventas, publicidad o cobranzas, con los datos de donde estén, en un enlace.',
      'Si ya está en Quasor, primero te mostramos **Gerencia**. Muchas veces alcanza.',
    ],
  },
  {
    id: 'automatizaciones',
    label: 'Automatizaciones',
    title: 'Lo que hoy pasás a mano.',
    paras: [
      'Que el catálogo se actualice solo, que los datos pasen de un sistema a otro, que te llegue un aviso. Lo armamos y lo dejamos andando.',
    ],
  },
];

export const bot = {
  label: 'Bot de WhatsApp · desarrollo aparte',
  title: 'Un bot que contesta tu WhatsApp al instante.',
  paras: [
    'Lo armamos para tu WhatsApp Business. Contesta con lo que le cargás y le pasa la charla a una persona de tu equipo, con un resumen.',
    'Es un desarrollo aparte. No viene incluido en Quasor.',
  ],
  // Ejemplo inventado; el horario de la noche del sábado muestra el «al instante» sin prometer funciones.
  charla: [
    { quien: 'cliente', cuando: 'sábado, 23:14', texto: 'Hola, ¿el depto de 2 ambientes sigue disponible?' },
    { quien: 'bot', cuando: '23:14', texto: 'Hola, sí. Está a 4 cuadras del mar, tiene balcón y se entrega en marzo. ¿Lo buscás para vivir o para invertir?' },
  ],
};

export const comoTrabajamos = {
  title: 'Charlamos, te mostramos un boceto',
  soft: 'y recién ahí el precio.',
  pasos: [
    { title: 'Charlamos.', text: 'Qué necesitás, con qué trabajás hoy y qué tiene que pasar.' },
    { title: 'Te mostramos cómo queda.', text: 'Un boceto o una primera versión, antes de que decidas.' },
    { title: 'Lo dejamos andando.', text: 'Lo publicamos, lo conectamos y te explicamos cómo usarlo.' },
  ],
  cierre: 'El precio depende de cada trabajo. Te lo pasamos junto con el boceto.',
};

export const cierre = {
  title: '¿Lo que buscás no está en ningún sistema?',
  text: 'Contanos por WhatsApp. Si lo podemos hacer, te decimos cómo y cuándo. Si no, también.',
  crm: '¿Buscás un CRM para tu inmobiliaria o concesionaria?',
  links: [
    { href: '/inmobiliarias', label: 'Inmobiliarias' },
    { href: '/concesionarias', label: 'Concesionarias' },
  ],
};

export const preguntas: FaqItem[] = [
  { q: '¿El bot de WhatsApp viene incluido en Quasor?', a: 'No. Quasor es el CRM: ordena las consultas, las asigna y mide la publicidad. El bot es un desarrollo aparte que armamos para tu número de WhatsApp Business. Contesta al instante con la información que le cargás y le pasa la charla a una persona de tu equipo con un resumen.' },
  { q: '¿Puedo pedir una web sin contratar el CRM?', a: 'Sí. Las webs para comercios, consultorios y servicios se hacen sin Quasor: con tus fotos, lo que ofrecés, el mapa y un botón de WhatsApp, lista en 7 días desde que tenemos tus fotos y textos. El boceto no cuesta nada y lo ves antes de decidir.' },
  { q: 'Si ya uso Quasor, ¿la web le manda las consultas?', a: 'Sí. Instalamos en tu web un script de Quasor que registra el formulario solo cuando el visitante lo envía. La consulta entra con la fuente Sitio Web y, si el visitante llegó desde un anuncio, con su campaña. Después se reparte entre tus vendedores como cualquier otra consulta.' },
  { q: '¿Cuánto cuesta un desarrollo a medida?', a: 'Depende de lo que haga falta, por eso no hay una lista de precios. Primero charlamos qué necesitás. Después te mostramos un boceto o una primera versión, y el precio va junto con eso, antes de que decidas. El boceto de una web para negocios no tiene cargo.' },
  { q: '¿Pueden conectar Quasor con otro sistema que ya uso?', a: 'Depende del sistema. Hoy Quasor se conecta con Meta, Google Ads, Tokko, Mercado Libre y los formularios de tu web, y le avisa a tu web cuando cambia una unidad. Para otra conexión, la vemos en una charla: si es un desarrollo de días, la sumamos; si no, te lo decimos.' },
];
