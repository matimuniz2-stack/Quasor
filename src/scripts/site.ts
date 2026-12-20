// JS de todas las páginas (≈3 KB): la hoja de «Pedí una demo», la barra del celu, el
// filete de la barra al scrollear y los gestos que pasan una sola vez al entrar en
// pantalla. Nada de esto esconde contenido: sin JS, todo se ve y los botones son links
// directos a WhatsApp.
import { RUBROS, calculadoraMessage, demoMessage, shortMessage, waUrl, type Rubro, type Vendedores } from '../lib/demo';

type Props = Record<string, string>;
declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Props }) => void;
  }
}

const track = (event: string, props: Props) => window.plausible?.(event, { props });
const pagina = () => location.pathname.replace(/\.html$/, '') || '/';

/* ------------------------------------------------------------ hoja demo --- */
function initDemoSheet() {
  const dlg = document.getElementById('demo-hoja') as HTMLDialogElement | null;
  if (!dlg || typeof dlg.showModal !== 'function') return; // sin <dialog>: queda el link
  const q = <T extends Element>(sel: string) => dlg.querySelector<T>(sel)!;
  const pasoRubro = q<HTMLFieldSetElement>('[data-hoja-paso="rubro"]');
  const pasoVend = q<HTMLFieldSetElement>('[data-hoja-paso="vendedores"]');
  const rubroTxt = q<HTMLElement>('[data-hoja-rubro]');
  const saltear = q<HTMLAnchorElement>('[data-hoja-saltear]');

  const st: { rubro: Rubro | null; lugar: string; trigger: HTMLElement | null; sin: number } = { rubro: null, lugar: '', trigger: null, sin: 0 };

  function show(paso: 'rubro' | 'vendedores') {
    pasoRubro.hidden = paso !== 'rubro';
    pasoVend.hidden = paso !== 'vendedores';
    if (paso === 'vendedores' && st.rubro) rubroTxt.textContent = RUBROS.find((r) => r.value === st.rubro)!.label;
    (paso === 'rubro' ? pasoRubro : pasoVend).querySelector<HTMLButtonElement>('.opt')?.focus();
  }

  function go(url: string) {
    // Igual que tocar un link: pestaña nueva en la compu, la app de WhatsApp en el celu.
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  }

  function open(trigger: HTMLElement) {
    const r = (trigger.dataset.rubro || document.body.dataset.rubro || '') as Rubro | '';
    st.rubro = r || null;
    st.lugar = trigger.dataset.lugar || 'sin-lugar';
    st.trigger = trigger;
    // Si el botón está en el menú del celu: se cierra el menú y, al cerrar la hoja, el
    // foco vuelve a «Menú» (el botón del menú ya no se ve).
    const pop = trigger.closest<HTMLElement>('[popover]');
    if (pop?.matches(':popover-open')) {
      pop.hidePopover();
      st.trigger = document.querySelector<HTMLElement>(`[popovertarget="${pop.id}"]`) ?? trigger;
    }
    // «Prefiero escribir sin completar esto»: el mensaje de la página, o el de la cuenta
    // si viene de la calculadora (con las consultas sin responder).
    const sin = Number(trigger.dataset.sinResponder || 0);
    st.sin = sin;
    saltear.href = waUrl(sin > 0 ? calculadoraMessage(sin) : shortMessage(location.pathname));
    dlg!.showModal();
    show(st.rubro ? 'vendedores' : 'rubro');
    track('Demo abrió hoja', { lugar: st.lugar, pagina: pagina() });
  }

  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-demo]');
    if (!el || e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // abrir en otra pestaña: link directo
    e.preventDefault();
    open(el);
  });

  pasoRubro.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('.opt');
    if (!b) return;
    st.rubro = b.dataset.valor as Rubro;
    show('vendedores');
  });

  pasoVend.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('.opt');
    if (!b || !st.rubro) return;
    const vendedores = b.dataset.valor as Vendedores;
    const sin = Number(st.sin || 0);
    track('Demo web', { rubro: st.rubro, vendedores, lugar: st.lugar, pagina: pagina(), ...(sin > 0 ? { sin_responder: String(sin) } : {}) });
    go(waUrl(sin > 0 ? calculadoraMessage(sin, st.rubro, vendedores) : demoMessage(location.pathname, st.rubro, vendedores)));
    dlg!.close();
  });

  q<HTMLButtonElement>('[data-hoja-cambiar]').addEventListener('click', () => show('rubro'));

  saltear.addEventListener('click', () => {
    track('Demo web', { rubro: 'sin-dato', vendedores: 'sin-dato', lugar: st.lugar, pagina: pagina(), ...(st.sin > 0 ? { sin_responder: String(st.sin) } : {}) });
    dlg!.close();
  });

  q<HTMLButtonElement>('[data-hoja-cerrar]').addEventListener('click', () => dlg!.close());
  // Tocar el fondo oscuro cierra (el clic cae en el <dialog> mismo, no en su contenido).
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('hoja-abierta');
    st.trigger?.focus({ preventScroll: true });
  });
  dlg.addEventListener('toggle', () => document.documentElement.classList.toggle('hoja-abierta', dlg.open));
  // El <dialog> modal ya deja inerte la página; además, Tab y Mayús+Tab dan la vuelta
  // adentro de la hoja en vez de irse a la barra del navegador.
  dlg.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const items = [...dlg.querySelectorAll<HTMLElement>('button, a[href]')].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

/* ------------------------------------------------------------- ingresar --- */
function initIngresar() {
  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-ingresar]');
    if (el) track('Ingresar', { lugar: el.dataset.ingresar || 'sin-lugar' });
  });
}

/* -------------------------------------------------- barra y barra del celu --- */
function initScroll() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const bar = document.querySelector<HTMLElement>('[data-barra-celu]');
  // El botón de referencia: el primero de demo dentro del <main> (el del hero).
  const hero = document.querySelector<HTMLElement>('main [data-demo], main [data-medida]');
  const cierre = document.querySelector<HTMLElement>('[data-cierre]');
  let raf = 0;
  const update = () => {
    raf = 0;
    nav?.classList.toggle('is-scrolled', scrollY > 8);
    if (!bar) return;
    const vh = innerHeight;
    const pasoHero = hero ? hero.getBoundingClientRect().bottom < 0 : scrollY > vh * 0.6;
    const llegoCierre = cierre ? cierre.getBoundingClientRect().top < vh : false;
    bar.classList.toggle('is-on', pasoHero && !llegoCierre);
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  update();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
}

/* ------------------------------------------------- gestos de una sola vez --- */
// [data-gesto] recibe .in la primera vez que se ve (líneas que se dibujan, el pulso
// que recorre la fila, barras que crecen). Con movimiento reducido, ya está .in.
function initGestos() {
  const els = document.querySelectorAll<HTMLElement>('[data-gesto]');
  if (!els.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }),
    { threshold: 0.35 },
  );
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------- tablas que scrollean de costado --- */
// .desborda si la tabla no entra en su panel (primera columna fija) y .hay-mas mientras
// queda algo a la derecha (el borde se desvanece). Los estilos, en global.css.
function initScrollX() {
  const els = document.querySelectorAll<HTMLElement>('.scroll');
  if (!els.length) return;
  const upd = (el: HTMLElement) => {
    const max = el.scrollWidth - el.clientWidth;
    el.classList.toggle('desborda', max > 1);
    el.classList.toggle('hay-mas', max > 1 && el.scrollLeft < max - 4);
  };
  const ro = 'ResizeObserver' in window ? new ResizeObserver((es) => es.forEach((e) => upd(e.target as HTMLElement))) : null;
  els.forEach((el) => {
    upd(el);
    el.addEventListener('scroll', () => upd(el), { passive: true });
    ro?.observe(el);
  });
}

initDemoSheet();
initIngresar();
initScrollX();
initScroll();
initGestos();
