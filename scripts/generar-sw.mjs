#!/usr/bin/env node
// Después de `next build`: arma out/sw.js con la lista de archivos que se guardan para usar la web sin conexión.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** Archivos que no hacen falta sin conexión. */
const AFUERA = /^(sw\.js|robots\.txt|sitemap\.xml|compartir\.jpg|google[0-9a-f]+\.html|_not-found(\/|\.).*|404(\/|\.).*|.*\.map)$/;

/** Rutas dentro de out/ (con /) → URLs a guardar. `x/index.html` se pide como `x/`. */
export function urlsParaGuardar(rutas) {
  return rutas
    .filter((r) => !AFUERA.test(r))
    .map((r) => `/${r.replace(/(^|\/)index\.html$/, '$1')}`)
    .sort();
}

export function armarSw(plantilla, urls, version) {
  return plantilla.replace('__VERSION__', () => version).replace('__ARCHIVOS__', () => JSON.stringify(urls));
}

function archivos(dir, base = '') {
  return readdirSync(join(dir, base), { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? archivos(dir, `${base}${d.name}/`) : [`${base}${d.name}`],
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const raiz = join(import.meta.dirname, '..');
  const rutas = archivos(join(raiz, 'out')).sort();
  const urls = urlsParaGuardar(rutas);
  if (!urls.includes('/')) throw new Error('No encontré out/index.html: corré `next build` antes.');
  const plantilla = readFileSync(join(raiz, 'scripts/sw-plantilla.js'), 'utf8');
  const hash = createHash('sha256').update(plantilla);
  for (const r of rutas) if (r !== 'sw.js') hash.update(r).update(readFileSync(join(raiz, 'out', r)));
  writeFileSync(join(raiz, 'out/sw.js'), armarSw(plantilla, urls, hash.digest('hex').slice(0, 12)));
  console.log(`OK: out/sw.js guarda ${urls.length} archivos para usar sin conexión`);
}
