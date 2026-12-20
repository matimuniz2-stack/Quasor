// Fechas de las figuras de ejemplo, calculadas contra el día de la visita (regla de los
// datos de ejemplo: ninguna fecha fija). Sin JS queda el texto relativo del HTML.
//   <span data-fecha-dias="15">en 15 días</span>        → «03/01/2027»
//   <span data-rango="mes-anterior">mes anterior</span> → «1 al 30 de noviembre de 2026»
//   <span data-rango="mes-en-curso">este mes</span>     → «1 al 19 de diciembre de 2026»
// `data-prefijo` va delante de la fecha calculada («Vence el »), y no en el texto sin JS.
// Mismos formatos que la app: dd/MM/aaaa y «d al d de mes de aaaa». Se carga con
// `<script>import './fechas';</script>` en cada figura que lo usa: corre una sola vez por página.
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const dd = (n: number) => String(n).padStart(2, '0');

function rango(desde: Date, hasta: Date): string {
  return `${desde.getDate()} al ${hasta.getDate()} de ${MESES[hasta.getMonth()]} de ${hasta.getFullYear()}`;
}

function initFechas(): void {
  const hoy = new Date();
  document.querySelectorAll<HTMLElement>('[data-fecha-dias]').forEach((el) => {
    const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + Number(el.dataset.fechaDias));
    el.textContent = `${el.dataset.prefijo ?? ''}${dd(d.getDate())}/${dd(d.getMonth() + 1)}/${d.getFullYear()}`;
  });
  document.querySelectorAll<HTMLElement>('[data-rango]').forEach((el) => {
    const y = hoy.getFullYear(), m = hoy.getMonth();
    el.textContent = (el.dataset.prefijo ?? '') + (el.dataset.rango === 'mes-anterior'
      ? rango(new Date(y, m - 1, 1), new Date(y, m, 0))
      : rango(new Date(y, m, 1), hoy));
  });
}

initFechas();
