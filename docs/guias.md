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
| `como-vender-planes-de-ahorro` | como vender planes de ahorro, como vender planes de ahorro de autos, vendedor de planes de ahorro, cuota pura plan de ahorro, licitar plan de ahorro |
| `seguimiento-de-leads-de-autos` | seguimiento de leads, como hacer seguimiento de leads, crm seguimiento de leads, seguimiento de leads excel, mensajes de seguimiento a clientes whatsapp ejemplos, embudo de ventas automotriz |
| `asignacion-de-leads` | asignacion de leads, distribucion de leads, round robin leads |

### Por qué se sumaron las tres últimas (2026-12-24)

Las nueve primeras cubrían todo el mapa del 2026-12-20, así que hubo que buscar búsquedas
nuevas. Se priorizaron las de concesionarias, que tenían dos guías contra cinco de
inmobiliarias. Cada candidata se probó en el autocompletado de Google para Argentina el
2026-12-24: que aparezca dice que la búsqueda existe, no cuánto volumen tiene.

| Guía | Por qué esa búsqueda |
|---|---|
| `como-vender-planes-de-ahorro` | «como vender planes de ahorro» y «como vender planes de ahorro de autos» aparecen tal cual, con «vendedor de planes de ahorro», «como calcular la cuota pura de un plan de ahorro» y «que significa licitar en un plan de ahorro» alrededor. Es del rubro y el presupuesto con plan de ahorro responde justo esa parte |
| `seguimiento-de-leads-de-autos` | «seguimiento de leads» es la que más variantes devuelve (crm, sistema, plantilla, «como hacer seguimiento de leads»). Se le dio el ángulo de autos, con «embudo de ventas automotriz» y «mensajes de seguimiento a clientes whatsapp ejemplos» adentro, para no competir con las guías genéricas de marketing |
| `asignacion-de-leads` | «asignacion de leads» y «distribucion de leads» aparecen; «reparto de leads» y «como repartir leads» no devuelven nada, por eso el título lleva «asignación» y el texto usa «repartir». Sirve a los dos rubros |

Probadas y descartadas por ahora:

- «whatsapp para concesionarias», «leads 0km», «leads concesionaria» y «crm plan de ahorro»: el autocompletado no devuelve nada.
- «crm con whatsapp»: Quasor no tiene integración con WhatsApp, así que la guía no podría responder lo que se busca. Los mensajes de seguimiento por WhatsApp quedaron como una sección de `seguimiento-de-leads-de-autos`.
- «tiempo de respuesta a leads»: aparece, pero pide cifras de la industria, que van solo con el link a la fuente.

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
