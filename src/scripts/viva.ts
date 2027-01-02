// Capa «viva» (ver src/styles/viva.css): apariciones al entrar, titulares palabra por
// palabra, cifras que cuentan y la barra de avance.
// Con movimiento reducido no hace nada: todo queda visible y quieto.

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HAS_IO = 'IntersectionObserver' in window;

/* --------------------------------------------------------- titulares --- */
// Envuelve cada palabra en <span class="wd"><span>…</span></span>; respeta el <span class="soft">.
function splitWords(el: HTMLElement) {
  let i = 0;
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent || '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); continue; }
          const outer = document.createElement('span');
          outer.className = 'wd';
          const inner = document.createElement('span');
          inner.textContent = part;
          inner.style.setProperty('--i', String(i++));
          outer.append(inner);
          frag.append(outer);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    }
  };
  walk(el);
  el.classList.add('words');
}

/* ------------------------------------------------------------ cifras --- */
// «$180.000», «42 h», «1.380.000»: cuenta desde 0 hasta el número, con puntos de miles.
function countUp(el: HTMLElement) {
  const text = el.textContent || '';
  const m = text.match(/^(\D*?)(\d[\d.]*)(.*)$/s);
  if (!m) return;
  const [, pre, digits, post] = m;
  const target = Number(digits.replace(/\./g, ''));
  if (!Number.isFinite(target) || target === 0) return;
  const fmt = new Intl.NumberFormat('es-AR');
  const dur = 1300;
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = `${pre}${fmt.format(Math.round(target * e))}${post}`;
    if (k < 1) requestAnimationFrame(tick);
    else el.textContent = text;
  };
  el.textContent = `${pre}0${post}`;
  requestAnimationFrame(tick);
}

/* ------------------------------------------------ el personaje, vivo --- */
// Se inclina hacia el mouse (desde los pies, como alguien que se asoma), salta si le
// pasás por encima y da una vuelta si lo tocás.
function initQuasor(list: HTMLElement[]) {
  if (REDUCED) return;
  const fine = matchMedia('(pointer: fine)').matches;
  list.forEach((qz) => {
    const img = qz.querySelector('img');
    if (!img) return;
    const play = (cls: string, ms: number) => {
      if (qz.classList.contains('qz-vuelta')) return;
      qz.classList.remove('qz-hop', 'qz-vuelta');
      void qz.offsetWidth;
      qz.classList.add(cls);
      setTimeout(() => qz.classList.remove(cls), ms);
    };
    if (fine) img.addEventListener('pointerenter', () => play('qz-hop', 650));
    img.addEventListener('click', () => play('qz-vuelta', 950));
  });

  if (!fine || !HAS_IO) return;
  const vis = new Set<HTMLElement>();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const q = e.target as HTMLElement;
    if (e.isIntersecting) vis.add(q); else vis.delete(q);
  }));
  list.forEach((q) => io.observe(q));
  let mx = 0, my = 0, raf = 0;
  const lean = () => {
    raf = 0;
    vis.forEach((q) => {
      const r = q.getBoundingClientRect();
      const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height * 0.4);
      const d = Math.hypot(dx, dy);
      const near = d < 520 ? 1 : Math.max(0, 1 - (d - 520) / 520);
      const k = Math.max(-1, Math.min(1, dx / 380));
      q.style.setProperty('--qz-lean', `${(k * 8 * near).toFixed(2)}deg`);
    });
  };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    if (!raf) raf = requestAnimationFrame(lean);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => vis.forEach((q) => q.style.setProperty('--qz-lean', '0deg')));
}

/* ------------------------------------------------------- apariciones --- */
const REVEAL = [
  '.sec .sh-x', '.sec .stage', '.sec .card', '.steps .step', '#novedades li', '.sec details',
  '.lectura > *', '.dato > *', '#precio .sec-in > *:not(.sh):not(.qz)', '.giama', '.usan',
  '#gerencia .vd', '.sec .frag > *', '.integ-row', '.sec table.stackable tbody tr',
].join(',');

function initViva() {
  const io = HAS_IO && !REDUCED
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement;
        el.classList.add('in');
        io!.unobserve(el);
        if (el.dataset.count !== undefined) countUp(el);
      }), { threshold: 0.2, rootMargin: '0px 0px -6% 0px' })
    : null;

  const show = (el: HTMLElement) => { if (io) io.observe(el); else el.classList.add('in'); };

  // el personaje
  const qzs = Array.from(document.querySelectorAll<HTMLElement>('[data-qz]'));
  qzs.forEach(show);
  initQuasor(qzs);

  if (!io) return;

  // titulares de sección
  document.querySelectorAll<HTMLElement>('main .h2').forEach((h) => { splitWords(h); show(h); });

  // bloques, escalonados entre hermanos
  const seen = new Map<Element, number>();
  document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
    if (el.closest('.hero') || el.classList.contains('rv')) return;
    const parent = el.parentElement!;
    const i = seen.get(parent) ?? 0;
    seen.set(parent, i + 1);
    el.classList.add('rv');
    el.style.setProperty('--i', String(Math.min(i, 8)));
    show(el);
  });

  // cifras grandes
  document.querySelectorAll<HTMLElement>('#publicidad .cifra, #gerencia .cifra').forEach((el) => {
    el.dataset.count = '';
    show(el);
  });

  // barra de avance
  const bar = document.createElement('div');
  bar.className = 'vprog';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);
  let raf = 0;
  const upd = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', String(max > 0 ? Math.min(1, scrollY / max) : 0));
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  upd();
}

/* ------------------------------------------- saltos dentro de la página --- */
// Al tocar un link a una sección (#como-funciona), esa sección y lo que queda en la
// pantalla de llegada se muestran ya, sin la aparición: si no, se llega a un blanco.
function mostrarDestino(hash: string) {
  if (REDUCED || hash.length < 2) return;
  const destino = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!destino) return;
  const desde = destino.getBoundingClientRect().top;
  const hasta = desde + innerHeight * 1.2;
  document.querySelectorAll<HTMLElement>('.rv:not(.in), .words:not(.in), [data-qz]:not(.in)').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < desde - 100 || r.top > hasta) return;
    el.classList.add('ya', 'in');
  });
}
function initSaltos() {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
    if (a && a.origin === location.origin && a.pathname === location.pathname) mostrarDestino(a.hash);
  });
  if (location.hash) mostrarDestino(location.hash);
}

initViva();
initSaltos();
