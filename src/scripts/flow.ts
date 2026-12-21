// El flujo de consultas del hero (Canvas 2D, de la v3).
// Cada punto es una consulta: sale de la tarjeta de su canal (con el color del canal), pasa por el
// reparto y sale por el carril de un vendedor, según su porcentaje (round-robin
// ponderado, el mismo criterio que usa el CRM). Algunas terminan en venta (en ámbar).
// Con el mouse quieto (o un tap) muestra la consulta más cercana y se queda en ella hasta que
// te alejás. Con prefers-reduced-motion queda una foto fija en
// SVG con las pelotitas a mitad de camino. Se pausa sola fuera de pantalla y con la
// pestaña oculta, y tiene un botón visible de pausa.
// Arranca después del primer pintado (src/components/home/Hero.astro): no pesa en el LCP.

type Source = { label: string; color: string; n: number; dice: string[] };
type Vend = { name: string; reparto: number };

// Los canales (src/content/home.ts, FUENTES) llegan en data-fuentes: cada uno es una
// tarjeta con su logo a la izquierda (Hero.astro) y sus consultas salen del borde derecho
// de la tarjeta, con el color del canal. Ninguno es ámbar: el ámbar es la venta.
const FIRST = ['Valeria', 'Julián', 'Camila', 'Florencia', 'Santiago', 'Micaela', 'Federico', 'Carolina', 'Joaquín', 'Gonzalo', 'Belén', 'Facundo', 'Milagros', 'Lautaro', 'Natalia', 'Franco', 'Antonella', 'Ignacio', 'Romina', 'Leandro', 'Celeste', 'Mauro', 'Victoria', 'Esteban'];
const LAST_INITIAL = 'PDCVGLMRSTOBFAÁ';

const IN_SHARE = 0.46; // parte del recorrido que es «entrar» (el resto, el carril)
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const sstep = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hex = (h: string): [number, number, number] => { const n = parseInt(h.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const rng = (seed: number) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const INK: [number, number, number] = [0.11, 0.12, 0.15];
const AV_COLORS = ['#2F6BFF', '#12B76A', '#FF5A5F', '#00A3A3', '#14171C'];
const SALE = hex('#FF9100'); // la venta, en ámbar: lo que importa (capa viva, 2026-12-20)
const rgbStr = (c: number[]) => `rgb(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)})`;
const mix = (a: number[], b: number[], k: number) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

export function initFlow(host: HTMLElement) {
  const COARSE = matchMedia('(pointer: coarse)').matches;
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = host.querySelector<HTMLCanvasElement>('canvas')!;
  const labels = host.querySelector<HTMLElement>('.fl-labels')!;
  const tipEl = host.querySelector<HTMLElement>('.fl-tip')!;
  const coreEl = host.querySelector<HTMLElement>('.fl-core')!;
  const svgEl = host.querySelector<SVGSVGElement>('.fl-svg')!;
  const root = host.closest('figure')!;
  const pauseBtn = root.querySelector<HTMLButtonElement>('[data-flow-pause]');

  const vend: Vend[] = JSON.parse(host.dataset.vendedores || '[]');
  const SOURCES: Source[] = JSON.parse(host.dataset.fuentes || '[]');
  const INTEREST: string[] = JSON.parse(host.dataset.consultas || '["Consulta"]');
  const S = SOURCES.length;
  const srcEls = Array.from(host.querySelectorAll<HTMLElement>('.fl-s'));
  const leadEl = host.querySelector<HTMLElement>('.fl-lead');
  const qzEl = host.querySelector<HTMLElement>('.qz-core');
  const bubEl = qzEl?.querySelector<HTMLElement>('.qz-b') ?? null;
  // de dónde sale cada canal: borde derecho de su tarjeta (lo mide layout())
  const OX = new Float32Array(S), OY = new Float32Array(S), OH = new Float32Array(S);
  const VEND = vend.map((v) => v.name);
  const weights = vend.map((v) => v.reparto);
  const L = VEND.length;
  const credit = new Float64Array(L);
  const srcCol = SOURCES.map((s) => hex(s.color));

  /* ---------------- partículas ---------------- */
  const small = Math.min(innerWidth, screen.width || innerWidth) < 760;
  // Menos puntos y más grandes: cada uno se distingue y se puede señalar.
  const N = small || COARSE ? 240 : 460;
  const f = () => new Float32Array(N);
  const sA = f(), sB = f(), sC = f(), sD = f(), sE = f(), phase = f(), speed = f(), tscale = new Float32Array(N).fill(1);
  const lane = new Int8Array(N).fill(-1), src = new Uint8Array(N), isSale = new Uint8Array(N);
  const nameF = new Uint8Array(N), nameL = new Uint8Array(N), intr = new Uint8Array(N);
  const alp = f(), sx = f(), sy = f();
  {
    const R = rng(20261104);
    for (let i = 0; i < N; i++) {
      sA[i] = R(); sB[i] = R(); sC[i] = R(); sD[i] = R(); sE[i] = R();
      phase[i] = R(); speed[i] = 1 / (6.5 + R() * 4.5);
      isSale[i] = R() < 0.07 ? 1 : 0;
      nameF[i] = Math.floor(R() * FIRST.length); nameL[i] = Math.floor(R() * LAST_INITIAL.length); intr[i] = Math.floor(R() * INTEREST.length);
    }
  }

  // reparto: round-robin ponderado
  function swrr() {
    let tot = 0, best = 0;
    for (let v = 0; v < L; v++) { credit[v] += weights[v]; tot += weights[v]; }
    for (let v = 1; v < L; v++) if (credit[v] > credit[best]) best = v;
    credit[best] -= tot;
    return best;
  }
  {
    const tot = SOURCES.reduce((a, s) => a + s.n, 0);
    const cum: number[] = []; let c = 0; for (const s of SOURCES) { c += s.n / tot; cum.push(c); }
    for (let i = 0; i < N; i++) { let k = 0; while (k < cum.length - 1 && sE[i] > cum[k]) k++; src[i] = k; }
    const order = Array.from({ length: N }, (_, i) => i).filter((i) => phase[i] >= IN_SHARE).sort((a, b) => phase[b] - phase[a]);
    for (const i of order) lane[i] = swrr();
  }

  /* ---------------- geometría ---------------- */
  let W = 1, H = 1;
  const G = { cx: 0, cy: 0, laneLen: 1, laneGap: 1, bend: 1, turb: 20, laneEndX: 1, small: false, fadeL: 110 };
  function layout() {
    const sm = W < 560;
    // angosto (compus chicas, 1024 a 1279): tarjetas sin la segunda línea
    const narrow = !sm && W < 640;
    host.classList.toggle('is-narrow', narrow);
    const labelW = sm ? 92 : narrow ? 116 : 178;
    G.small = sm;
    const hr = host.getBoundingClientRect();
    let maxR = 0;
    srcEls.forEach((el, k) => {
      if (k >= S) return;
      const r = el.getBoundingClientRect();
      OX[k] = r.right - hr.left + (sm ? 6 : 4); OY[k] = r.top - hr.top + r.height / 2; OH[k] = Math.min(r.height, 40);
      maxR = Math.max(maxR, OX[k]);
    });
    G.cx = sm ? Math.max(W * 0.45, maxR + 96) : Math.max(W * 0.5, maxR + 150); G.cy = H * 0.5;
    G.laneEndX = W - labelW - (sm ? 6 : 12);
    G.laneLen = Math.max(60, G.laneEndX - G.cx);
    G.laneGap = Math.min(sm ? 46 : 62, (H * (sm ? 0.72 : 0.66)) / Math.max(1, L - 1));
    G.bend = G.laneLen * 0.42;
    G.turb = sm ? 16 : 24;
    G.fadeL = 12;
  }
  const laneY = (k: number) => G.cy + (k - (L - 1) / 2) * G.laneGap;

  // posición de la consulta i: x, y, tamaño, alpha, r, g, b
  const O = new Float32Array(7);
  let time = 0;
  function flow(i: number, t: number, o: Float32Array) {
    const ph = phase[i], s = src[i], c = srcCol[s];
    let x: number, y: number, a: number, sz = (G.small ? 3.8 : 4.8) + sB[i] * 2.8, r = c[0], g = c[1], b = c[2];
    if (ph < IN_SHARE) {
      const u0 = ph / IN_SHARE, u = Math.pow(u0, 1.2), iu = 1 - u;
      const x0 = OX[s] + sB[i] * 6, y0 = OY[s] + (sA[i] - 0.5) * OH[s] * 0.5;
      const bk = (sC[i] - 0.5) * 0.5;
      const kx = (x0 + G.cx) * 0.5 - (G.cy - y0) * bk * 0.4, ky = (y0 + G.cy) * 0.5 + (G.cx - x0) * bk * 0.6;
      x = iu * iu * x0 + 2 * iu * u * kx + u * u * G.cx;
      y = iu * iu * y0 + 2 * iu * u * ky + u * u * G.cy;
      const amp = G.turb * 0.8 * Math.sin(Math.PI * Math.min(1, u * 1.15)), tt = t * (0.5 + sD[i] * 0.9);
      x += amp * (Math.sin(tt + sA[i] * 40) + 0.5 * Math.sin(tt * 2.3 + sB[i] * 31));
      y += amp * (Math.cos(tt * 1.1 + sC[i] * 27) + 0.5 * Math.sin(tt * 1.9 + sD[i] * 17));
      a = sstep(0, 0.06, u0) * 0.92;
    } else {
      const v = (ph - IN_SHARE) / (1 - IN_SHARE);
      const ln = lane[i] < 0 ? i % L : lane[i];
      const offL = laneY(ln) - G.cy;
      const sale = isSale[i];
      const vv = sale ? Math.min(v / 0.82, 1) : v;
      const along = vv * G.laneLen;
      x = G.cx + along;
      y = G.cy + offL * sstep(0, G.bend, along);
      if (sale && v >= 0.82) { x -= 6 + sB[i] * 22; y += (sC[i] - 0.5) * 7; }
      const m = 0.42;
      r += (INK[0] - r) * m; g += (INK[1] - g) * m; b += (INK[2] - b) * m;
      if (sale) {
        const k = sstep(0.45, 0.82, v);
        r += (SALE[0] - r) * k; g += (SALE[1] - g) * k; b += (SALE[2] - b) * k;
        sz *= 1 + 0.6 * k;
        a = 0.96 * (1 - sstep(0.96, 1, v));
      } else {
        a = 0.62 * (1 - sstep(0.7, 0.97, v));
        sz *= 0.82;
      }
    }
    const dc = Math.hypot(x - G.cx, y - G.cy);
    a *= 0.25 + 0.75 * sstep(4, 34, dc);
    a *= sstep(0, G.fadeL, x) * sstep(0, 36, y) * sstep(0, 36, H - y);
    o[0] = x; o[1] = y; o[2] = sz; o[3] = a; o[4] = r; o[5] = g; o[6] = b;
  }

  /* ---------------- Canvas 2D ---------------- */
  let ctx: CanvasRenderingContext2D | null = null;
  let DPR = 1;
  let railPath: Path2D | null = null;
  const COLS = srcCol.map((c) => {
    const ln = mix(c, INK, 0.42);
    return { in: rgbStr(c), lane: rgbStr(ln), sale: Array.from({ length: 9 }, (_, k) => rgbStr(mix(ln, SALE, k / 8))) };
  });
  function buildRails() {
    railPath = new Path2D();
    for (let k = 0; k < L; k++) {
      const off0 = laneY(k) - G.cy;
      railPath.moveTo(G.cx, G.cy);
      for (let s = 1; s <= 48; s++) { const along = (s / 48) * G.laneLen; railPath.lineTo(G.cx + along, G.cy + off0 * sstep(0, G.bend, along)); }
    }
  }
  function colorOf(i: number) {
    const c = COLS[src[i]], ph = phase[i];
    if (ph < IN_SHARE) return c.in;
    if (!isSale[i]) return c.lane;
    const v = (ph - IN_SHARE) / (1 - IN_SHARE);
    return c.sale[Math.round(sstep(0.45, 0.82, v) * 8)];
  }
  // Un sprite por color (círculo suave dibujado una vez): drawImage es más rápido que arc() por punto.
  const SPR = new Map<string, HTMLCanvasElement>(), SPR_R = 8;
  function sprite(c: string) {
    let sp = SPR.get(c);
    if (sp) return sp;
    sp = document.createElement('canvas');
    const px = Math.ceil(SPR_R * 2 * DPR) + 2;
    sp.width = sp.height = px;
    const g = sp.getContext('2d')!, r = (px - 2) / 2;
    const grd = g.createRadialGradient(px / 2, px / 2, 0, px / 2, px / 2, r);
    grd.addColorStop(0, c); grd.addColorStop(0.78, c); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(0, 0, px, px);
    SPR.set(c, sp);
    return sp;
  }
  // La consulta señalada queda clavada donde estaba (hx, hy); al soltarla vuelve a su
  // recorrido de a poco (back), sin saltar.
  let hover = -1, hx = 0, hy = 0;
  let back = -1, bx = 0, by = 0, bk = 0;
  function draw() {
    if (!ctx) return;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (railPath) { ctx.globalAlpha = 1; ctx.strokeStyle = 'rgba(20,23,28,.1)'; ctx.lineWidth = 1; ctx.stroke(railPath); }
    for (let i = 0; i < N; i++) {
      flow(i, time, O);
      if (i === hover) { O[0] = hx; O[1] = hy; }
      else if (i === back) { O[0] += (bx - O[0]) * bk; O[1] += (by - O[1]) * bk; }
      sx[i] = O[0]; sy[i] = O[1]; alp[i] = O[3];
      if (O[3] < 0.012 || i === hover || i === hl) continue;
      const d = O[2], h = d / 2;
      ctx.globalAlpha = O[3];
      ctx.drawImage(sprite(colorOf(i)), O[0] - h, O[1] - h, d, d);
    }
    if (hl >= 0 && hl !== hover && alp[hl] > 0.05) {
      const x = sx[hl], y = sy[hl], TAU = Math.PI * 2;
      const c = phase[hl] < IN_SHARE ? SOURCES[src[hl]].color : colorOf(hl);
      ctx.globalAlpha = 1; ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, 5.5, 0, TAU); ctx.fill();
      ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    if (hover >= 0) {
      const x = sx[hover], y = sy[hover], c = colorOf(hover), TAU = Math.PI * 2;
      ctx.globalAlpha = 1; ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 12, 0, TAU); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------------- capas HTML: canales, reparto, vendedores ---------------- */
  const initials = (n: string) => n.replace('.', '').split(' ').map((p) => p[0]).slice(0, 2).join('');
  let vEls: HTMLElement[] = [], cntEls: HTMLElement[] = [], vtaEls: HTMLElement[] = [];
  // arranca con un día ya empezado, proporcional al reparto
  const vCnt = weights.map((w) => Math.round(w * 0.5));
  const vVta = weights.map((_, k) => [1, 2, 0, 1, 0][k] ?? 0);
  const BELL = '<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.6L4.3 15.5A1 1 0 0 0 5.2 17h13.6a1 1 0 0 0 .9-1.5L18 12.6V9a6 6 0 0 0-6-6zm0 19a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 22z"/></svg>';
  function buildOverlay() {
    // cada vendedor: el anillo es su parte del reparto, el número son las consultas que
    // le llegaron, el globito ámbar sus ventas; «le toca» y la campanita los maneja narrate()
    const vendLabels = VEND.map((v, k) => {
      const [first, ...rest] = v.split(' ');
      return `<div class="fl-v" style="top:${laneY(k).toFixed(1)}px;left:${(G.laneEndX + 10).toFixed(1)}px;--c:${AV_COLORS[k % AV_COLORS.length]};--p:${weights[k]}">`
        + `<span class="fl-toca">le toca</span>`
        + `<span class="fl-av"><span class="fl-ini">${initials(v)}</span><i class="fl-bell">${BELL}</i><b class="fl-vta"${vVta[k] ? '' : ' hidden'}>${vVta[k]}</b></span>`
        + `<span class="fl-nm"><b>${esc(first)}<span class="fl-ln"> ${esc(rest.join(' '))}</span></b>`
        + `<em><span class="fl-pc">${weights[k]} %</span><span class="fl-cn"> · <span class="fl-cnt">${vCnt[k]}</span> consultas</span></em></span></div>`;
    }).join('');
    labels.innerHTML = vendLabels;
    vEls = Array.from(labels.querySelectorAll<HTMLElement>('.fl-v'));
    cntEls = vEls.map((el) => el.querySelector<HTMLElement>('.fl-cnt')!);
    vtaEls = vEls.map((el) => el.querySelector<HTMLElement>('.fl-vta')!);
    if (hl >= 0 && hlV >= 0) vEls[hlV]?.classList.add('toca');
    coreEl.style.left = G.cx + 'px'; coreEl.style.top = G.cy + 'px';
    host.style.setProperty('--fl-cx', G.cx.toFixed(1) + 'px');
    host.style.setProperty('--fl-cy', G.cy.toFixed(1) + 'px');
  }

  /* ---------------- foto fija (movimiento reducido o sin canvas) ---------------- */
  function staticMode() {
    host.classList.add('is-static');
    const t = 3.2;
    let rails = '';
    for (let k = 0; k < L; k++) {
      const off0 = laneY(k) - G.cy; let d = `M${G.cx.toFixed(1)} ${G.cy.toFixed(1)}`;
      for (let s = 1; s <= 24; s++) { const along = (s / 24) * G.laneLen; d += ` L${(G.cx + along).toFixed(1)} ${(G.cy + off0 * sstep(0, G.bend, along)).toFixed(1)}`; }
      rails += `<path d="${d}" fill="none" stroke="#14171C" stroke-opacity=".1" stroke-width="1"/>`;
    }
    let dots = '';
    const M = Math.min(N, 520);
    for (let i = 0; i < M; i++) {
      if (phase[i] >= IN_SHARE && lane[i] < 0) lane[i] = i % L;
      flow(i, t, O);
      if (O[3] < 0.05 || O[0] < 0 || O[0] > W || O[1] < 0 || O[1] > H) continue;
      dots += `<circle cx="${O[0].toFixed(1)}" cy="${O[1].toFixed(1)}" r="${(O[2] / 2).toFixed(2)}" fill="${rgbStr([O[4], O[5], O[6]])}" fill-opacity="${O[3].toFixed(2)}"/>`;
    }
    svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svgEl.innerHTML = rails + dots;
  }

  /* ---------------- una consulta, contada por Quasor ---------------- */
  // Cada tanto una consulta se ilumina al salir de su canal (la tarjeta hace «+1»), viaja
  // con el nombre de quien consulta hasta Quasor, y Quasor dice de dónde vino y para quién
  // va («De Mercado Libre, para Martín.»). Cuando llega al vendedor, su avatar titila. Una de
  // cada cuatro es una venta: «¡Martín la vendió!».
  const ORDER = [1, 0, 2, 1, 0, 3]; // Meta, Mercado Libre, Google, Meta, Mercado Libre, tu web
  const META = SOURCES.findIndex((s) => s.label === 'Meta Ads');
  // La venta vuelve a Meta (API de Conversiones): una chispa
  // ámbar sale del vendedor y vuela hasta la tarjeta de Meta, que hace «+1 venta».
  const spark = document.createElement('span');
  spark.className = 'fl-spark';
  spark.setAttribute('aria-hidden', 'true');
  host.append(spark);
  function backToMeta(v: number) {
    const card = srcEls[META], ve = vEls[v];
    if (!card || !ve) return;
    const hr = host.getBoundingClientRect(), a = ve.querySelector('.fl-av')!.getBoundingClientRect(), m = card.getBoundingClientRect();
    const x0 = a.left - hr.left + a.width / 2, y0 = a.top - hr.top + a.height / 2;
    const x1 = m.right - hr.left, y1 = m.top - hr.top + m.height / 2;
    const top = Math.max(6, Math.min(y0, y1) - 120);
    spark.style.offsetPath = `path('M ${x0.toFixed(1)} ${y0.toFixed(1)} C ${(x0 - 40).toFixed(1)} ${top.toFixed(1)}, ${(x1 + 90).toFixed(1)} ${top.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}')`;
    const an = spark.animate([{ offsetDistance: '0%', opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)', offset: 0.1 },
      { opacity: 1, offset: 0.9 }, { offsetDistance: '100%', opacity: 0, transform: 'scale(.8)' }], { duration: 1300, easing: 'cubic-bezier(.45,.05,.3,1)' });
    an.onfinish = () => {
      const plus = card.querySelector<HTMLElement>('.fl-plus');
      if (plus) plus.textContent = '+1 venta';
      card.classList.add('venta');
      restart(card, 'ping');
      setTimeout(() => { card.classList.remove('venta'); if (plus) plus.textContent = '+1'; }, 1400);
    };
  }
  let hl = -1, hlV = -1, hlStage = 0, nextPick = 2.6, picks = 0, hlSale = false;
  // el resto del día, de fondo: cada tanto entra una consulta más a quien le toque
  const credit2 = new Float64Array(L);
  let nextTick = 1.2;
  function swrr2() {
    let tot = 0, best = 0;
    for (let v = 0; v < L; v++) { credit2[v] += weights[v]; tot += weights[v]; }
    for (let v = 1; v < L; v++) if (credit2[v] > credit2[best]) best = v;
    credit2[best] -= tot;
    return best;
  }
  function bump(v: number, ring: boolean) {
    vCnt[v]++;
    if (cntEls[v]) cntEls[v].textContent = String(vCnt[v]);
    if (vEls[v]) restart(vEls[v], ring ? 'ping' : 'tick');
  }
  function sale(v: number) {
    vVta[v]++;
    const b = vtaEls[v];
    if (b) { b.textContent = String(vVta[v]); b.hidden = false; }
    if (vEls[v]) restart(vEls[v], 'vende');
  }
  const restart = (el: Element, cls: string) => { el.classList.remove(cls); void (el as HTMLElement).offsetWidth; el.classList.add(cls); };
  function say(text: string) {
    if (!bubEl) return;
    const t = document.createElement('span');
    t.className = 'qz-bt';
    t.textContent = text;
    bubEl.style.setProperty('--n', String(text.length));
    bubEl.querySelector('.qz-bt')?.replaceWith(t);
    restart(bubEl, 'qz-dice');
  }
  function narrate() {
    if (time >= nextTick) {
      nextTick = time + 1.5 + Math.random() * 0.9;
      const v = swrr2();
      if (v !== hlV) bump(v, false);
    }
    if (hl < 0) {
      if (time < nextPick) return;
      hlSale = picks % 4 === 3;
      const k = hlSale && META >= 0 ? META : ORDER[picks % ORDER.length] % S;
      let best = -1;
      for (let i = 0; i < N; i++) {
        if (src[i] !== k || phase[i] > 0.05 || (hlSale && !isSale[i]) || i === hover) continue;
        if (best < 0 || phase[i] < phase[best]) best = i;
      }
      if (best < 0) { nextPick = time + 0.3; return; }
      picks++;
      hl = best; hlStage = 0; tscale[hl] = 1.75;
      hlV = swrr(); lane[hl] = hlV;
      vEls[hlV]?.classList.add('toca');
      const card = srcEls[k];
      if (card) restart(card, 'ping');
      if (leadEl && !G.small) {
        leadEl.style.setProperty('--c', SOURCES[k].color);
        leadEl.innerHTML = `<i></i>${esc(FIRST[nameF[hl]])} ${LAST_INITIAL[nameL[hl]]}. <em>${esc(INTEREST[intr[hl]].split(' · ')[0])}</em>`;
        leadEl.classList.add('on');
      }
      return;
    }
    const ph = phase[hl];
    if (hlStage === 0) {
      if (leadEl && !G.small) {
        leadEl.style.transform = `translate3d(${(sx[hl] + 12).toFixed(1)}px,${(sy[hl] - 30).toFixed(1)}px,0)`;
        // se apaga antes de llegar: no queda detrás de Quasor
        if (ph > IN_SHARE * 0.7) leadEl.classList.remove('on');
      }
      if (ph >= IN_SHARE && lane[hl] >= 0) {
        hlStage = 1;
        leadEl?.classList.remove('on');
        const s = SOURCES[src[hl]];
        const quien = VEND[lane[hl]].split(' ')[0];
        say(`De ${s.dice[hl % s.dice.length]}, para ${quien}.`);
        if (qzEl) restart(qzEl, 'qz-atrapa');
      }
    } else if (ph >= IN_SHARE + (1 - IN_SHARE) * (hlSale ? 0.8 : 0.72) || ph < IN_SHARE) {
      const v = lane[hl] >= 0 ? lane[hl] : hlV;
      vEls[hlV]?.classList.remove('toca');
      if (v >= 0) {
        bump(v, true);
        if (hlSale) {
          sale(v); say(`¡${VEND[v].split(' ')[0]} la vendió!`);
          setTimeout(() => { if (!running) return; say('Le aviso a Meta.'); backToMeta(v); }, 1300);
        }
      }
      tscale[hl] = 1; hl = -1; hlV = -1; nextPick = time + (hlSale ? 3.4 : 0.9);
    }
  }

  /* ---------------- cuadro ---------------- */
  // En pantallas táctiles (celulares) dibuja a 30 cuadros por segundo: se ve igual y gasta
  // la mitad de batería.
  let running = false, visible = false, manual = false, raf = 0, last = 0, tipUntil = 0, odd = false;
  function frame(now: number) {
    raf = 0;
    if (!running) return;
    if (COARSE && (odd = !odd)) { raf = requestAnimationFrame(frame); return; }
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    time += dt;
    if (back >= 0 && (bk = Math.max(0, bk - dt * 1.6)) === 0) back = -1;
    for (let i = 0; i < N; i++) {
      phase[i] += dt * speed[i] * tscale[i];
      if (phase[i] >= 1) { phase[i] -= 1; lane[i] = -1; }
      if (lane[i] < 0 && phase[i] >= IN_SHARE) lane[i] = swrr();
    }
    narrate();
    draw();
    if (hover >= 0) placeTip();
    if (hover >= 0 && COARSE && performance.now() > tipUntil) setHover(-1);
    raf = requestAnimationFrame(frame);
  }
  function setPaused(p: boolean) {
    root.classList.toggle('is-paused', p);
    if (pauseBtn && pauseBtn.dataset.manual !== String(manual)) {
      pauseBtn.dataset.manual = String(manual);
      pauseBtn.setAttribute('aria-pressed', String(manual));
      pauseBtn.setAttribute('aria-label', manual ? 'Reproducir la animación' : 'Pausar la animación');
    }
  }
  function start() {
    if (running || !ctx || manual || REDUCED) return;
    running = true; last = performance.now(); raf = requestAnimationFrame(frame);
    setPaused(false);
  }
  function stop() {
    running = false; if (raf) cancelAnimationFrame(raf); raf = 0;
    if (ctx) setPaused(true);
  }
  function apply() { (visible && !document.hidden && !manual) ? start() : stop(); }

  /* ---------------- tamaño ---------------- */
  function resize() {
    const r = host.getBoundingClientRect();
    const nW = Math.max(1, Math.round(r.width)), nH = Math.max(1, Math.round(r.height));
    if (nW === W && nH === H && railPath) return;
    W = nW; H = nH;
    layout();
    buildOverlay();
    if (ctx) {
      const nd = Math.min(window.devicePixelRatio || 1, 2);
      if (nd !== DPR) SPR.clear();
      DPR = nd;
      canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      buildRails();
      draw();
    } else staticMode();
  }

  /* ---------------- consulta bajo el mouse o el dedo ---------------- */
  function pick(x: number, y: number, rad: number) {
    let best = -1, bd = rad * rad;
    // la que va contando Quasor no: ya lleva su nombre al lado
    for (let i = 0; i < N; i++) { if (alp[i] < 0.3 || i === hl) continue; const dx = sx[i] - x, dy = sy[i] - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } }
    return best;
  }
  function info(i: number) {
    const s = SOURCES[src[i]];
    const via = s.dice.length > 1 ? `${s.dice[i % s.dice.length]} · ${s.label}` : s.label;
    const out = { src: via, color: s.color, name: `${FIRST[nameF[i]]} ${LAST_INITIAL[nameL[i]]}.`, what: INTEREST[intr[i]], extra: '' };
    if (phase[i] >= IN_SHARE && lane[i] >= 0) {
      const v = VEND[lane[i]];
      out.extra = isSale[i] && phase[i] > IN_SHARE + (1 - IN_SHARE) * 0.7 ? `Venta concretada · ${v}` : `Asignada a ${v} · ${weights[lane[i]]} % del reparto`;
    } else out.extra = 'Entrando · todavía sin asignar';
    return out;
  }
  function setHover(i: number) {
    if (i === hover) return;
    if (hover >= 0) { tscale[hover] = 1; back = hover; bx = hx; by = hy; bk = 1; }
    hover = i;
    if (i < 0) { tipEl.classList.remove('on'); return; }
    if (back === i) back = -1;
    hx = sx[i]; hy = sy[i]; tscale[i] = 0;
    const d = info(i);
    tipEl.style.setProperty('--c', d.color);
    tipEl.innerHTML = `<div class="fl-tip-src"><i></i>${esc(d.src)}</div><div class="fl-tip-name">${esc(d.name)}</div><div class="fl-tip-what">${esc(d.what)}</div><div class="fl-tip-x">${esc(d.extra)}</div>`;
    tipEl.classList.add('on');
    placeTip();
  }
  function placeTip() {
    const x = sx[hover], y = sy[hover];
    const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    let tx = x + 16, ty = y - h - 12;
    // de este lado de Quasor, la ficha va abajo del punto y sin taparlo a él
    if (x < G.cx && !G.small) { tx = Math.min(x - w / 2, G.cx - 70 - w); ty = y + 20; if (ty + h > H - 4) ty = y - h - 16; }
    if (tx + w > W - 4) tx = x - w - 16;
    if (ty < 4) ty = y + 16;
    tipEl.style.transform = `translate3d(${Math.max(4, tx).toFixed(1)}px,${ty.toFixed(1)}px,0)`;
  }
  // Con el mouse, una consulta por vez: aparece cuando el mouse frena (QUIETO ms sin moverse más
  // de 5 px) y queda hasta que te alejás SUELTA px de ella. Pasar por encima de otros puntos no
  // la cambia.
  const QUIETO = 110, SUELTA = 64, CERCA = 30;
  function bindPointer() {
    let mx = 0, my = 0, ax = 0, ay = 0, timer = 0;
    const buscar = () => {
      timer = 0;
      if (hover >= 0) return;
      setHover(pick(mx, my, CERCA));
      if (!running) draw();
      // con el mouse quieto, espera a que pase una cerca
      if (hover < 0 && running) timer = window.setTimeout(buscar, 160);
    };
    host.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = host.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      if (hover >= 0) {
        if (Math.hypot(mx - sx[hover], my - sy[hover]) <= SUELTA) return;
        setHover(-1);
        if (!running) draw();
      }
      if (timer && Math.hypot(mx - ax, my - ay) < 5) return;
      ax = mx; ay = my;
      clearTimeout(timer); timer = window.setTimeout(buscar, QUIETO);
    });
    host.addEventListener('pointerleave', () => { clearTimeout(timer); timer = 0; setHover(-1); if (!running) draw(); });
    host.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      const r = host.getBoundingClientRect();
      const i = pick(e.clientX - r.left, e.clientY - r.top, 28);
      if (i >= 0) { setHover(i); tipUntil = performance.now() + 3400; }
    }, { passive: true });
  }

  /* ---------------- arranque ---------------- */
  if (!REDUCED) {
    try { ctx = canvas.getContext('2d', { alpha: true }); } catch { ctx = null; }
  }
  if (!ctx) host.classList.add('is-static');
  resize();
  host.classList.add('is-ready');
  if (!ctx) {
    root.classList.add('is-paused');
    if (pauseBtn) pauseBtn.hidden = true;
    new ResizeObserver(() => resize()).observe(host);
    return;
  }
  bindPointer();
  new ResizeObserver(() => resize()).observe(host);
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; apply(); }, { threshold: 0.05 }).observe(host);
  document.addEventListener('visibilitychange', apply);
  pauseBtn?.addEventListener('click', () => {
    manual = !manual;
    apply(); setPaused(!running);
  });
}
