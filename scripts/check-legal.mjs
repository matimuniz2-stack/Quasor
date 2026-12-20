// Verifica, SIN modificarlos, que los 6 documentos de legal/ tengan lo que necesita
// src/pages/legal/[...slug].astro: <main id="doc">, <title> y meta description.
// Corre antes de `astro build` (npm run build) para cortar con un mensaje claro.
import { existsSync, readFileSync } from 'node:fs';
import { LEGAL_DOCS } from '../src/site.js';

const hrefs = LEGAL_DOCS.flatMap((d) => [d.es.href, d.en.href]);
const errors = [];
for (const href of hrefs) {
  const file = `legal/${href.replace(/^\/legal\//, '')}.html`;
  if (!existsSync(file)) { errors.push(`${file}: no existe`); continue; }
  const src = readFileSync(file, 'utf8');
  if (!/<main id="doc">[\s\S]*?<\/main>/.test(src)) errors.push(`${file}: falta <main id="doc">…</main>`);
  if (!/<title>[^<]+<\/title>/.test(src)) errors.push(`${file}: falta <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(src)) errors.push(`${file}: falta la meta description`);
}
if (errors.length) {
  console.error('check-legal: hay problemas en legal/\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log(`check-legal: ${hrefs.length} documentos legales OK`);
