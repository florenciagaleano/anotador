import { describe, expect, it } from 'vitest';
import manifest from '@/app/manifest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { RUTAS } from '@/lib/seo';
import { existsSync, readFileSync } from 'node:fs';

describe('buscadores, compartir e instalar', () => {
  it('el sitemap tiene las páginas publicadas, con /privacidad/ en la dirección que revisa Google', () => {
    const urls = sitemap().map((p) => p.url);
    expect(urls).toContain('https://anotador-truco-generala.netlify.app/');
    expect(urls).toContain('https://anotador-truco-generala.netlify.app/privacidad/');
    expect(robots().sitemap).toBe('https://anotador-truco-generala.netlify.app/sitemap.xml');
  });
  it('cada ruta del sitemap tiene su página, con título propio', () => {
    const titulos = RUTAS.map((r) => {
      const codigo = readFileSync(r === '/' ? 'src/lib/seo.ts' : `src/app${r}page.tsx`, 'utf8');
      return /(?:TITULO_INICIO = |titulo: |title: )'([^']+)'/.exec(codigo)?.[1];
    });
    expect(titulos).not.toContain(undefined);
    expect(new Set(titulos).size).toBe(RUTAS.length);
  });
  it('los íconos y la imagen para compartir existen', () => {
    for (const i of manifest().icons ?? []) expect(existsSync(`public${i.src}`), i.src).toBe(true);
    for (const f of ['compartir.jpg', 'iconos/apple-touch-icon.png', 'iconos/favicon-48.png']) expect(existsSync(`public/${f}`), f).toBe(true);
  });
});
