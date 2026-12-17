import { describe, expect, it } from 'vitest';
import { PROMOS, type Promo, elegirPromo, linkPromo, promosPara } from './promos';

const otra: Promo = { ...PROMOS[0], app: 'futbol5', nombre: 'Fútbol 5' };
const propia: Promo = { ...PROMOS[0], app: 'anotador', nombre: 'Anotador' };

describe('catálogo', () => {
  it('hoy promociona Garpa Amigo con su link y UTM del Anotador', () => {
    const g = PROMOS.find((p) => p.app === 'garpa-amigo');
    expect(g).toBeDefined();
    expect(linkPromo(g!, 'anotador')).toBe('https://garpa-amigo.netlify.app/?utm_source=anotador&utm_medium=promo');
  });
  it('todos los links son https y las imágenes son locales', () => {
    for (const p of PROMOS) {
      expect(new URL(p.url).protocol).toBe('https:');
      expect(p.marca.startsWith('/promos/')).toBe(true);
      expect(p.foto.startsWith('/promos/')).toBe(true);
    }
  });
});

describe('promosPara', () => {
  it('una app nunca se promociona a sí misma', () => {
    const lista = promosPara('anotador', [propia, ...PROMOS, otra]);
    expect(lista.some((p) => p.app === 'anotador')).toBe(false);
    expect(lista.map((p) => p.app)).toEqual(['garpa-amigo', 'futbol5']);
  });
  it('si solo está la propia, no hay nada para mostrar', () => {
    expect(promosPara('anotador', [propia])).toEqual([]);
    expect(elegirPromo('anotador', 0, [propia])).toBeNull();
  });
});

describe('elegirPromo', () => {
  it('rota entre las promos de otras apps', () => {
    const cat = [propia, PROMOS[0], otra];
    expect(elegirPromo('anotador', 0, cat)?.app).toBe('garpa-amigo');
    expect(elegirPromo('anotador', 1, cat)?.app).toBe('futbol5');
    expect(elegirPromo('anotador', 2, cat)?.app).toBe('garpa-amigo');
  });
  it('un índice raro no rompe', () => {
    const cat = [PROMOS[0], otra];
    expect(elegirPromo('anotador', -1, cat)?.app).toBeDefined();
    expect(elegirPromo('anotador', Number.NaN, cat)?.app).toBe('garpa-amigo');
  });
});

describe('linkPromo', () => {
  it('reemplaza utm previos en vez de duplicarlos', () => {
    const p = { ...PROMOS[0], url: 'https://ejemplo.com/x?utm_source=viejo&a=1' };
    const u = new URL(linkPromo(p, 'anotador'));
    expect(u.searchParams.getAll('utm_source')).toEqual(['anotador']);
    expect(u.searchParams.get('utm_medium')).toBe('promo');
    expect(u.searchParams.get('a')).toBe('1');
  });
});
