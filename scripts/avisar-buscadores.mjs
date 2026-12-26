/*
 * Avisa a Bing (y a los demás buscadores de IndexNow) qué páginas tiene el blog publicado.
 * Se corre después de publicar algo nuevo: node scripts/avisar-buscadores.mjs
 * La clave no es secreta: el buscador la lee en /blog/<clave>.txt para saber que el sitio es nuestro.
 */
const CLAVE = 'f1c967a910a30829f2f065e9e350261b';
const BLOG = 'https://sponsorship.com.ar/blog';

const mapa = await fetch(BLOG + '/sitemap.xml');
if (!mapa.ok) throw new Error('No se pudo leer el mapa del sitio: ' + mapa.status);
// La clave vive dentro de /blog/, así que solo vale para lo que cuelga de ahí (la portada queda afuera).
const paginas = [...(await mapa.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => u.startsWith(BLOG + '/'));

const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: 'sponsorship.com.ar',
    key: CLAVE,
    keyLocation: BLOG + '/' + CLAVE + '.txt',
    urlList: paginas,
  }),
});
// 200: aceptado. 202: recibido, falta que el buscador valide la clave.
console.log(paginas.length + ' páginas, respuesta ' + r.status + ' ' + (await r.text()));
if (!r.ok) process.exitCode = 1;
