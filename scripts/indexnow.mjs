// Avisa a los buscadores que usan IndexNow (Bing, Yandex, Seznam, Naver…) que cambiaron
// páginas de quasor.io. Google no usa IndexNow: para Google está el sitemap en Search Console.
// Uso, después de publicar:  node scripts/indexnow.mjs            (todas las URLs del sitemap)
//                             node scripts/indexnow.mjs /guias /x   (solo esas rutas)
// La clave es pública a propósito: Bing la lee en https://quasor.io/41c958c7592aeebbbb3c3522c2304dba.txt
const KEY = '41c958c7592aeebbbb3c3522c2304dba';
const HOST = 'quasor.io';
const rutas = process.argv.slice(2);
let urls;
if (rutas.length) urls = rutas.map((r) => `https://${HOST}${r.startsWith('/') ? r : '/' + r}`);
else {
  const xml = await (await fetch(`https://${HOST}/sitemap-0.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${r.status} ${r.statusText} · ${urls.length} URLs`);
