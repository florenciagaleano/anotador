// Service worker de la web: permite usar el Anotador sin conexión. No se registra en la app de Android (src/lib/web.ts).
// scripts/generar-sw.mjs reemplaza VERSION y ARCHIVOS después de `next build` y lo deja en out/sw.js.
const VERSION = '__VERSION__';
const ARCHIVOS = __ARCHIVOS__;
const PREFIJO = 'anotador-web-';
const CACHE = PREFIJO + VERSION;
/** Con mala señal, cuánto se espera a la red antes de usar la copia guardada. */
const ESPERA_MS = 3000;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIJO) && k !== CACHE).map((k) => caches.delete(k)))),
  );
});

async function guardado(url) {
  const c = await caches.open(CACHE);
  // Next agrega ?_rsc=… a algunos pedidos: el contenido es el mismo.
  return (await c.match(url.pathname, { ignoreSearch: true })) ?? (await c.match(`${url.pathname}/`));
}

/** Páginas: primero la red, para ver siempre lo último publicado; sin conexión, la copia. */
async function redPrimero(pedido, url) {
  const copia = await guardado(url);
  if (!copia) return fetch(pedido);
  if (!navigator.onLine) return copia;
  const red = fetch(pedido);
  red.catch(() => undefined); // Si gana la copia, el error de red no importa.
  const espera = new Promise((r) => setTimeout(r, ESPERA_MS, null));
  try {
    return (await Promise.race([red, espera])) ?? copia;
  } catch {
    return copia;
  }
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Páginas y los .txt con los que Next navega entre ellas: primero la red.
  if (e.request.mode === 'navigate' || url.pathname.endsWith('.txt')) {
    e.respondWith(redPrimero(e.request, url));
    return;
  }
  // Código, estilos e imágenes: primero la copia. Si cambian, cambia VERSION y se guardan de nuevo.
  e.respondWith(guardado(url).then((r) => r ?? fetch(e.request)));
});
