import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { planillaDeEjemplo } from '@/components/portada/ejemplo';
import { CATEGORIAS, resultado, total } from './generala';
import { SCRIPT_PORTADA } from './portada';

vi.mock('@/components/portada/fuente', () => ({ archivo: { variable: 'fuente' } }));

function esApp({ android = false, instalada = false }) {
  let marcada = false;
  new Function('window', 'matchMedia', 'document', SCRIPT_PORTADA)(
    android ? { androidBridge: {} } : {},
    () => ({ matches: instalada }),
    { documentElement: { setAttribute: (n: string) => { marcada = n === 'data-app'; } } },
  );
  return marcada;
}

describe('portada: solo en el navegador', () => {
  it('la app de Android y la instalada quedan marcadas; el navegador no', () => {
    expect(esApp({ android: true })).toBe(true);
    expect(esApp({ instalada: true })).toBe(true);
    expect(esApp({})).toBe(false);
  });
  it('lo nuevo está oculto salvo en la web, y hay un solo H1', async () => {
    const { default: Home } = await import('@/app/page');
    const html = renderToStaticMarkup(createElement(Home));
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toMatch(/<h1[^>]*>Anotador de Truco y Generala<\/h1>/);
    expect(html).toMatch(/<header class="[^"]*hidden [^"]*web:block">/);
    expect(html).toMatch(/<div class="hidden web:block[^"]*"><section aria-labelledby="prueba"/);
    expect(html).toMatch(/<div class="hidden web:block"><section aria-labelledby="suma-sola"/);
  });
  it('la planilla de muestra va por la mitad y los totales dan', () => {
    const s = planillaDeEjemplo();
    expect(s.planilla.map(total)).toEqual([113, 119, 130, 89]);
    expect(s.planilla.map((f) => CATEGORIAS.filter((c) => f[c] !== null).length)).toEqual([6, 6, 6, 6]);
    expect(resultado(s).terminada).toBe(false);
  });
  it('probar el tablero no toca las partidas guardadas', async () => {
    const { readFile } = await import('node:fs/promises');
    const codigo = await readFile('src/components/portada/Prueba.tsx', 'utf8');
    expect(codigo).not.toMatch(/usePartida|storage/i);
  });
});
