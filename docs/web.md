# La web de quasor.io

Astro estático + Tailwind v4 (plugin de Vite) + componentes `.astro` y JS sin framework.
Para correrla: [`CORRER_LOCAL.md`](../CORRER_LOCAL.md). Antes de abrir un PR, `npm run build` y `npm run check`
tienen que pasar sin errores.

## Dónde está cada cosa

| Ruta | Qué es |
|---|---|
| `src/pages/index.astro` | La home: solo ordena las 9 secciones de `src/components/home/` |
| `src/pages/404.astro` | La 404 (`noindex`) |
| `src/pages/legal/[...slug].astro` | Las 6 legales: toma el `<main id="doc">` de `legal/*.html` **sin cambiarlo** y le pone la barra y el pie |
| `src/pages/_plantilla.astro` | Página interna de ejemplo. Los archivos con `_` no se publican |
| `src/layouts/Base.astro` | `<head>` (SEO, OG, JSON-LD, Plausible), barra, pie, hoja de la demo y barra del celu |
| `src/layouts/Pagina.astro` | Plantilla de página interna: migas, hero, tu contenido y cierre oscuro |
| `src/components/` | Las piezas del sistema (abajo) |
| `src/content/` | Los textos. `home.ts` tiene los de la home y los datos de ejemplo calculados; `novedades.json`, «Lo último que salió» (sin fechas, versiones ni cantidades) |
| `src/lib/` | `demo.ts` (mensajes de WhatsApp), `schema.ts` (JSON-LD), `legal.ts` (lector de las legales) |
| `src/scripts/` | `site.ts` (hoja, eventos, barra del celu, gestos) y `flow.ts` (el reparto animado del hero) |
| `src/site.js` | Contacto, barra, columnas del pie y lista de legales. Lo usan también los scripts de Node |
| `src/styles/global.css` | Tokens (`@theme`) y clases base: `.wrap`, `.sec`, `.h1`, `.h2`, `.btn`, `.panel`, `.meta`… |
| `public/` | Lo que se sirve tal cual: `ig.html`, `webs.html`, fuentes, favicons, `og.png`, `robots.txt`, `llms.txt` |

## Cómo se arma una página interna

1. Copiá `src/pages/_plantilla.astro` a la ruta final, sin el guion bajo: `src/pages/concesionarias.astro`
   sirve `/concesionarias`, y `src/pages/integraciones/tokko.astro` sirve `/integraciones/tokko`.
2. Si la página tiene mucho texto, ponelo en `src/content/<nombre>.ts` y la página solo lo ordena (como la home).
3. Completá las props de `<Pagina>`:

| Prop | Para qué |
|---|---|
| `title` | `<title>` y OG. Formato: «Qué es · Quasor» |
| `description` | 140 a 155 caracteres |
| `crumbs` | Migas después de «Inicio»: `[{ label: 'Integraciones', href: '/integraciones' }, { label: 'Tokko' }]`. La última es la página y no lleva `href`. Arma también el `BreadcrumbList` |
| `slug` | Prefijo del `lugar` de los eventos: `concesionarias` da `concesionarias-hero` y `concesionarias-cierre` |
| `rubro` | `'inmobiliaria'` o `'concesionaria'`: la hoja de la demo saltea la primera pregunta |
| `label`, `h1`, `h1Soft`, `lead` | Hero: rótulo, titular a dos tonos (la segunda mitad va en gris) y bajada de hasta 20 palabras |
| `secondary` | Botón secundario opcional: `{ href: '#como-funciona', label: 'Cómo funciona' }` |
| `schema` | JSON-LD extra. Organization y WebSite ya van en todas las páginas. Para una página de producto, `softwareApplication({ url, audience })`; para un servicio, `service(...)` |
| `closing` | El cierre oscuro. Si no lo pasás, va el de la home; con `false` no se pone |
| `noindex` | Para páginas que no tienen que aparecer en Google |
| slot `figure` | Lo que va a la derecha del hero, por ejemplo un `<Panel>` con un fragmento del producto |

4. Cada sección va así: `<section class="sec"><div class="wrap"><div class="sec-in">…</div></div></section>`.
   Lleva un filete arriba y la separación estándar.
5. Si la página tiene preguntas visibles, usá `<Faq items={…} />`. Pone las preguntas y el `FAQPage` con el
   mismo texto. Nunca pongas un `FAQPage` sin las preguntas a la vista.
6. Si la página tiene un mensaje propio de WhatsApp («vi la página de …»), sumalo en `DE_DONDE` de `src/lib/demo.ts`.
7. El sitemap la toma sola. Si querés que tenga `lastmod`, sumá su archivo fuente en `SOURCES` de `astro.config.mjs`.
8. `npm run build`, `npm run check` y mirala a 1440 y a 390 de ancho.

## Componentes

| Componente | Uso |
|---|---|
| `SectionHead` | Titular de sección: `label` (mono, minúscula), `title` y `soft` (en gris). El slot va a la derecha (columnas 9 a 12) |
| `Panel` | Marco blanco del producto: `caption` (mono, «inmobiliaria · datos de ejemplo»), `fade` (`r`, `b` o `rb`, para recortar hacia un borde) y `stage` (fondo apagado) |
| `DemoButton` | El «Pedí una demo». Props: `lugar` (obligatorio, va al evento), `rubro`, `variant` (`primary` ámbar, `dark` o `ghost`) |
| `Faq` | Preguntas en `<details>` + `FAQPage` |
| `Closing` | Cierre oscuro con su `DemoButton` ámbar |
| `Breadcrumbs`, `Wordmark` | Migas y logo de texto |

## Reglas de diseño

- **Un solo ámbar por pantalla**, sin contar el punto del logo. Si en la pantalla ya hay un botón ámbar, los
  demás «Pedí una demo» van `dark` (la barra y la barra del celu ya lo son). El ámbar sirve para la acción
  principal o para marcar un dato, nunca para decorar. Para texto ámbar sobre claro, `--amber-text` (#A8560A).
- **Tipografía:** Schibsted Grotesk para todo y JetBrains Mono solo en rótulos y datos chicos, siempre en
  minúscula. La mayúscula en mono queda solo para encabezados de tabla (`.th`). No se usan serif ni cursiva.
- **Titulares a dos tonos:** la primera mitad en tinta y la segunda en gris (`h1Soft`, `soft`). Terminan en punto.
- **Prohibido:** brillos (glow), degradados decorativos, contadores que suben, parallax, marquesinas,
  sombras grandes y animaciones que se repiten. Los gestos (`data-gesto`) pasan **una vez** al entrar en
  pantalla y respetan «reducir movimiento».
- **Datos de ejemplo:** nombre de pila con inicial (Lucía F.), barrios y no direcciones, sin fechas fijas,
  y los números calculados, no escritos a mano (CPL = inversión / consultas; CPV = inversión / ventas).
  Al lado de cada figura va «datos de ejemplo».
- **Nada interno:** ni fechas de alta de clientes, ni números de versión, ni cuántos cambios salieron. Contamos qué
  puede hacer el que lo usa.
- **Una sola tabla en la home**, la de publicidad. Lo demás se cuenta con tarjetas o dibujos.
- **Las animaciones no cambian el alto de su sección:** lo que aparece y desaparece va encimado en la misma celda
  (`visibility`, no `display: none`). Si cambia, se mueve todo lo que está abajo.
- **Nombres de afuera:** Zonaprop y Argenprop solo «a través de Tokko». No decimos integración con WhatsApp
  ni con portales. El gasto de Meta y Google entra todas las noches con el día anterior; en tiempo real
  entran las consultas de Meta.
- **Medidas:** los botones miden 44 px de alto (48 en el celu) y todo lo que se toca mide 40 px o más. El foco
  se ve siempre (contorno de 2 px). En el celu no puede haber scroll horizontal; las tablas anchas scrollean
  adentro de su panel.
- **JS:** solo el que hace falta, sin frameworks. La home tiene que pesar menos de 50 KB de JS con gzip.
  Todo tiene que funcionar sin JS (el «Pedí una demo» es un link directo a WhatsApp).

## Imágenes

- **Archivos con URL fija** (los que se enlazan desde afuera o desde los `.html` de `public/`: `og.png`,
  favicons, `logo.png`, lo de `/webs`) van en `public/` y se sirven tal cual.
- **Todo lo demás** va en `src/assets/` y se usa con `<Image>` de `astro:assets`. Así sale en WebP, con su
  `width` y `height` y con 1x y 2x. Ejemplo: los logos de clientes (`src/components/home/Clients.astro`).
- Nunca capturas del CRM real, datos de clientes ni imágenes hechas con IA que se presenten como reales. El
  repo es público.

## La hoja de la demo y los eventos

Cualquier `<a data-demo data-lugar="…">` abre la hoja de 2 toques (`src/components/DemoSheet.astro`):
¿qué vendés? y ¿cuántos vendedores? Con el segundo toque abre WhatsApp con el mensaje armado, que empieza con
«DEMO.». Si el JS no carga, el link va directo a `wa.me` con el mensaje corto.

| Evento de Plausible | Cuándo | Props |
|---|---|---|
| `Demo abrió hoja` | Se abre la hoja | `lugar`, `pagina` |
| `Demo web` | Se abre WhatsApp desde la hoja | `rubro`, `vendedores` (`sin-dato` si se saltea), `lugar`, `pagina` |
| `Ingresar` | Clic en «Ingresar» | `lugar` |

## Legales

Los textos viven en `legal/*.html` y **no se editan desde la web**: la página toma el `<main id="doc">`, el
`<title>`, la descripción y el `hreflang` de cada archivo. `npm run build` corre antes
`scripts/check-legal.mjs`, que corta el build si a alguno le falta una de esas piezas. Para sumar una legal:
el archivo en `legal/` y su fila en `LEGAL_DOCS` de `src/site.js`.

## `/ig` y `/webs`

Son HTML sueltos en `public/` y se sirven tal cual (con `cleanUrls` de Vercel quedan `/ig` y `/webs`). Usan
las mismas fuentes locales (`/fonts/fonts.css`). `/ig` está fuera del sitemap a propósito.
