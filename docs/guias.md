# Guías (/guias)

Las guías traen visitas desde Google por búsquedas reales de quien maneja una inmobiliaria o
una concesionaria en Argentina. Cada una responde una búsqueda y enlaza a la página de
producto que corresponde.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| El texto de cada guía | `src/guias/<slug>.md` (la URL es `/guias/<slug>`) |
| Qué campos lleva y sus límites | `src/content.config.ts` |
| La página de una guía | `src/pages/guias/[slug].astro` (índice al costado, preguntas, relacionadas, cierre) |
| La lista | `src/pages/guias/index.astro` (filtro por rubro) |
| Las guías en las páginas de producto | `src/components/GuiasRubro.astro` (antes de las preguntas) |
| JSON-LD | `Article` + `BreadcrumbList`, y `FAQPage` si tiene preguntas |

## Mapa de búsquedas (autocompletado de Google para Argentina, 2026-12-20)

| Guía | Búsquedas a las que apunta |
|---|---|
| `que-es-un-crm-inmobiliario` | crm inmobiliario, crm inmobiliario que significa, sistema crm para inmobiliarias |
| `como-elegir-un-crm-inmobiliario` | mejor crm inmobiliario, cuál es el mejor crm inmobiliario en argentina, crm inmobiliario gratis |
| `tokko-broker-y-crm` | tokko crm, crm tokko broker, software inmobiliario tokko broker |
| `crm-para-concesionarias` | crm para concesionarias, crm automotriz, crm para automotoras, software para concesionarias de autos |
| `leads-de-autos` | leads autos, crm para agencia de autos |
| `crm-inmobiliario-con-ia` | crm inmobiliario con ia, software inmobiliario con ia |
| `leads-inmobiliarios` | leads inmobiliarios, conseguir leads inmobiliarios |
| `meta-ads-para-inmobiliarias` | meta ads para inmobiliarias, meta ads inmobiliaria |
| `costo-por-consulta-y-costo-por-venta` | costo por venta marketing, costo por lead inmobiliario |

## Reglas para escribir una guía

- Arranca con la respuesta directa en 2 o 3 frases (es lo que muestran Google y las IA).
- Todo lo que se dice de Quasor sale de `docs/que-hace-quasor.md` o de `src/content/*.ts`.
- Sin cifras inventadas: un número de la industria va solo con el link a la fuente; los de
  un ejemplo dicen «ejemplo».
- Sin nombres de clientes, de personas ni de otros CRM.
- Un solo llamado: el cierre de la página («Pedí una demo»). Nada de «probá gratis».
- Voseo, frases cortas, sin guiones largos.

## Después de publicar una guía nueva

1. `node scripts/indexnow.mjs /guias/<slug> /guias` avisa a Bing y compañía.
2. En Search Console: Inspección de URLs → la URL nueva → «Solicitar indexación».
3. Sumarla a `public/llms.txt`, sección «Guías».
