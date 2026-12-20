// Ayudas de /guias: el nombre del rubro, la fecha en castellano y el tiempo de lectura.
export const RUBRO_LABEL = { inmobiliaria: 'Inmobiliarias', concesionaria: 'Concesionarias', ambos: 'Inmobiliarias y concesionarias' } as const;

/** «20 de diciembre de 2026». Se arma en UTC: la fecha del archivo es un día, sin hora. */
export const fechaLarga = (d: Date) =>
  new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);

/** Palabras del texto (sin la sintaxis de Markdown ni los links). */
export const palabras = (md: string) =>
  md.replace(/\]\([^)]*\)/g, ']').replace(/[#*_>|`\-\[\]]/g, ' ').split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;

/** Minutos de lectura, a 220 palabras por minuto. */
export const minutos = (n: number) => Math.max(1, Math.round(n / 220));
