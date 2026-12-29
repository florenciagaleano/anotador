import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { armarSw, urlsParaGuardar } from './generar-sw.mjs';

describe('service worker de la web', () => {
  it('guarda las páginas con la dirección con la que se piden', () => {
    expect(urlsParaGuardar(['index.html', 'privacidad/index.html', 'truco/index.txt', '_next/static/a.js'])).toEqual([
      '/', '/_next/static/a.js', '/privacidad/', '/truco/index.txt',
    ]);
  });
  it('deja afuera lo que no sirve sin conexión', () => {
    expect(urlsParaGuardar(['sw.js', 'robots.txt', 'sitemap.xml', 'compartir.jpg', '404.html', '404/index.html', '_not-found/index.html'])).toEqual([]);
  });
  it('la plantilla queda completa y es JavaScript válido', () => {
    const sw = armarSw(readFileSync('scripts/sw-plantilla.js', 'utf8'), ['/'], 'abc');
    expect(sw).toContain("const VERSION = 'abc'");
    expect(sw).toContain('const ARCHIVOS = ["/"]');
    expect(() => new Function(sw)).not.toThrow();
  });
});
