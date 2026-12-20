# Correr la web en local

Web estática **Astro 7 + Tailwind v4** (sin React). No necesita variables de entorno ni backend.
Cómo se arma una página y las reglas de diseño: [`docs/web.md`](docs/web.md).

Con Node 24 instalado alcanza con `npm ci`, `npm run dev` (http://localhost:4321) y
`npm run build && npm run preview` (http://localhost:4173). Si no querés instalar Node, todo corre en Docker:

## Puertos

Elegidos para **no chocar** con la Quasor app (el devcontainer del `main_app_repo`):

| Servicio | Quasor app (no tocar) | Esta landing |
|---|---|---|
| Frontend / dev | `5173` | **`5180`** |
| Preview (build) | — | **`4180`** |
| Backend | `3001` | — |
| Debug node | `9229` | — |
| Postgres | `5433` | — |

## Uso rápido

Desde la carpeta del repo:

```bash
# Levantar el dev server con hot-reload
docker compose up -d dev

# Ver logs
docker compose logs -f dev

# Parar
docker compose down
```

Abrir 👉 **http://localhost:5180**

El código está montado como volumen, así que **el hot-reload funciona**: editás los archivos y se reflejan solo.

## Build de producción / preview

```bash
# Compila y sirve el build real (perfil "preview")
docker compose --profile preview up preview
```

Abrir 👉 **http://localhost:4180**

Para solo generar el `dist/` sin servirlo:

```bash
docker compose run --rm dev npm run build
```

## Detalles

- La primera vez, el contenedor corre `npm ci` automáticamente si no existe `node_modules`.
- Usamos el **mismo puerto adentro y afuera** del contenedor (`5180:5180`) a propósito: así el websocket de recarga de Astro apunta al puerto correcto y no al server del main app en el 5173.
- Imagen base: `node:24` (Astro 7 pide Node 22.23.4 o más nuevo).
- `npm run build` primero valida las 6 legales (`scripts/check-legal.mjs`) y después corre `astro build`.

### Comandos sueltos (sin compose)

```bash
# Instalar deps manualmente
docker run --rm -v "$PWD":/app -w /app node:24 npm ci

# Agregar una dependencia (mantiene el lockfile en sync)
docker run --rm -v "$PWD":/app -w /app node:24 npm install <paquete>
```
