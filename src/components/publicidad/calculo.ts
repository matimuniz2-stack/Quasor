// Calculadora de consultas sin responder (/medir-publicidad, bloque 5). Las mismas
// funciones arman el ejemplo resuelto del HTML (sin JS) y recalculan en el navegador:
// lo que se ve sin JS es exactamente lo que da la cuenta con los datos de ejemplo.
//
// Reglas (contenido/medir-publicidad.md § 5.3):
// · sin_contestar = C × p ÷ 100            → «unas N»; si da menos de 1, «menos de 1»
// · costo_por_consulta = I ÷ C              → redondeado a peso al mostrar
// · cuenta1 = sin_contestar × (I ÷ C)       → sin redondear en el medio (= I × p ÷ 100)
// · ventas = sin_contestar × t ÷ 100 × q ÷ 100 → 2 decimales; si da 0, «0», y si da más de 0
//   pero menos de 0,01, «menos de 0,01» (la cuenta 2 usa las ventas sin redondear y con «0»
//   el titular diría «hasta 0 ventas: hasta $15.000»)
// · cuenta2 = ventas × M                    → redondeado a peso
// Las fórmulas se muestran con los números de la persona. Si un número intermedio se
// redondea para mostrarlo, va con «≈» y la cuenta se muestra también entera, para que
// los números a la vista siempre cierren.

export type Campo = 'C' | 'I' | 'p' | 't' | 'M' | 'q';
export type Datos = Record<Campo, number | null>;

export const EJEMPLO: Record<Campo, number> = { C: 200, I: 1_380_000, p: 25, t: 2.5, M: 2_000_000, q: 100 };

/** Límites de cada campo. `dec`: decimales que admite (los montos y C son enteros). */
export const LIMITES: Record<Campo, { min: number; max: number; dec: number }> = {
  C: { min: 0, max: 100_000, dec: 0 },
  I: { min: 0, max: 1_000_000_000, dec: 0 },
  p: { min: 0, max: 100, dec: 1 },
  t: { min: 0, max: 100, dec: 1 },
  M: { min: 0, max: 10_000_000_000, dec: 0 },
  q: { min: 0, max: 100, dec: 1 },
};

const fmt = (min: number, max: number) => new Intl.NumberFormat('es-AR', { minimumFractionDigits: min, maximumFractionDigits: max });
const F0 = fmt(0, 0);
const F4 = fmt(0, 4);
const F2 = fmt(0, 2);

/** «$1.380.000»: punto de miles, sin decimales. */
export const pesos = (n: number) => '$' + F0.format(Math.round(n));
/** Número en una fórmula: hasta 4 decimales, coma decimal («2,5», «0,175»). */
export const num = (n: number) => F4.format(n);
/** Para volver a escribir el campo al salir: «1.380.000» o «2,5». */
export const enCampo = (n: number, dec: number) => (dec ? fmt(0, dec) : F0).format(n);

const exacto = (a: number, b: number) => Math.abs(a - b) < 1e-9;

/**
 * Lee lo que escribió la persona. Los enteros aceptan puntos o comas de miles y
 * un «$» delante («1.380.000», «$ 1380000»); si al final hay una coma con 1 o 2
 * decimales («1.380.000,50»), se descartan. Los porcentajes aceptan coma o punto
 * decimal («2,5» o «2.5»). Vacío → null. Lo que no es número → NaN.
 */
export function leer(raw: string, dec: number): number | null {
  let s = raw.trim().replace(/[$%\s]/g, '');
  if (!s) return null;
  // Un «-» delante se lee, para poder decir «No puede ser negativo.» en vez de «solo números».
  const signo = s.startsWith('-') ? -1 : 1;
  if (signo < 0) s = s.slice(1);
  if (dec) {
    s = s.replace(',', '.');
    if (!/^\d*\.?\d*$/.test(s) || s === '.' || !s) return NaN;
    const n = Number(s);
    const f = 10 ** dec;
    return (signo * Math.round(n * f)) / f;
  }
  s = s.replace(/,\d{1,2}$/, '');
  if (!/^[\d.,]+$/.test(s)) return NaN;
  return signo * Number(s.replace(/[.,]/g, ''));
}

/** Error del campo, o null si está bien. Vacío no es error (cuenta como 0). */
export function errorCampo(c: Campo, v: number | null): string | null {
  if (v === null) return null;
  const { max } = LIMITES[c];
  if (!Number.isFinite(v)) return 'Poné solo números.';
  if (v < 0) return 'No puede ser negativo.';
  if (v > max) return `Hasta ${c === 'I' || c === 'M' ? pesos(max) : F0.format(max)}.`;
  return null;
}

export type Partes = { pre: string; b: string; post: string };
export type Resultado =
  | { estado: 'aviso'; aviso: string }
  | {
      estado: 'ok';
      sinContestar: number; // redondeado, para el mensaje de WhatsApp
      sin: Partes;
      sinF: string;
      c1: Partes | null; // null → c1Aviso
      c1Aviso: string | null;
      c1F: string[];
      c2: Partes;
      c2F: string[];
    };

export const AVISOS = {
  sinC: 'Poné cuántas consultas te llegan por mes.',
  revisar: 'Revisá el dato marcado.',
  p0: 'Con 0 no queda ninguna sin contestar. En la demo te mostramos cómo medirlo con tus datos.',
  i0: '$0. Si no pagás publicidad, mirá la cuenta 2.',
};

export function calcular(d: Datos): Resultado {
  const campos = Object.keys(LIMITES) as Campo[];
  if (campos.some((c) => errorCampo(c, d[c]) !== null)) return { estado: 'aviso', aviso: AVISOS.revisar };
  const C = d.C ?? 0;
  if (!C) return { estado: 'aviso', aviso: AVISOS.sinC };
  const p = d.p ?? 0;
  if (!p) return { estado: 'aviso', aviso: AVISOS.p0 };
  const I = d.I ?? 0, t = d.t ?? 0, M = d.M ?? 0, q = d.q ?? 0;

  // Primero: cuántas quedan sin contestar.
  const sin = (C * p) / 100;
  const sinR = Math.round(sin);
  const sinTxt: Partes = sin < 1
    ? { pre: 'Se te queda sin contestar ', b: 'menos de 1 consulta', post: ' por mes.' }
    : sinR === 1
      ? { pre: 'Se te queda sin contestar ', b: 'más o menos 1 consulta', post: ' por mes.' }
      : { pre: 'Se te quedan sin contestar ', b: `unas ${F0.format(sinR)} consultas`, post: ' por mes.' };
  const sinF = `Consultas sin contestar = C × p ÷ 100 = ${num(C)} × ${num(p)} ÷ 100 = ${num(sin)}`;

  // Cuenta 1 · lo que ya pagaste (el piso).
  const cpc = I / C;
  const cpcAprox = !exacto(cpc, Math.round(cpc));
  const c1 = sin * cpc; // = I × p ÷ 100
  const c1F = [
    `Costo por consulta = I ÷ C = ${pesos(I)} ÷ ${num(C)} ${cpcAprox ? '≈' : '='} ${pesos(cpc)}`,
    `Pagado por consultas sin contestar = ${num(sin)} × ${pesos(cpc)} ${cpcAprox ? '≈' : '='} ${pesos(c1)}`,
    `Es lo mismo que I × p ÷ 100 = ${pesos(I)} × ${num(p)} ÷ 100 = ${pesos((I * p) / 100)}`,
  ];

  // Cuenta 2 · lo que esas consultas podrían haber vendido (el techo).
  const ventas = (sin * t * q) / 10_000;
  const ventasR = Math.round(ventas * 100) / 100;
  const ventasAprox = !exacto(ventas, ventasR);
  const ventasTxt = ventas === 0 ? '0' : ventas < 0.005 ? 'menos de 0,01' : F2.format(ventasR);
  const c2 = ventas * M;
  const unaVenta = ventasTxt === '1';
  const menos = ventasTxt.startsWith('menos');
  const c2Txt: Partes = {
    pre: menos ? '' : 'Hasta ',
    b: menos ? 'Menos de 0,01 ventas por mes' : `${ventasTxt} ${unaVenta ? 'venta' : 'ventas'} por mes`,
    post: `: hasta ${pesos(c2)}.`,
  };
  // Con 100 % (venden igual) el factor no cambia nada: no se muestra.
  const factor = q === 100 ? '' : ` × ${num(q)} % de ajuste`;
  const c2F = [
    menos
      ? `Ventas posibles = ${num(sin)} × ${num(t)} %${factor} ${exacto(ventas, Math.round(ventas * 1e4) / 1e4) ? '=' : '≈'} ${num(ventas)}`
      : `Ventas posibles = ${num(sin)} × ${num(t)} %${factor} ${ventasAprox ? '≈' : '='} ${ventasTxt}`,
    ventasAprox
      ? `Lo que dejarían = ${num(sin)} × ${num(t)} %${factor} × ${pesos(M)} = ${pesos(c2)}`
      : `Lo que dejarían = ${ventasTxt} × ${pesos(M)} = ${pesos(c2)}`,
  ];

  return {
    estado: 'ok',
    sinContestar: Math.max(sinR, sin > 0 ? 1 : 0),
    sin: sinTxt,
    sinF,
    c1: I ? { pre: '', b: `${pesos(c1)} por mes`, post: ' de publicidad se van en consultas que nadie trabajó.' } : null,
    c1Aviso: I ? null : AVISOS.i0,
    c1F: I ? c1F : [],
    c2: c2Txt,
    c2F,
  };
}
