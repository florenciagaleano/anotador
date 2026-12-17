import { describe, expect, it } from 'vitest';
import { IDS_PRUEBA, idsAnuncios, puedeMostrarIntersticial, PAUSA_INTERSTICIAL_MS } from './anuncios-config';

describe('idsAnuncios', () => {
  it('sin configuración usa los IDs de prueba oficiales de Google', () => {
    expect(idsAnuncios({})).toEqual({ ...IDS_PRUEBA, prueba: true });
    expect(IDS_PRUEBA.banner).toBe('ca-app-pub-3940256099942544/9214589741');
    expect(IDS_PRUEBA.intersticial).toBe('ca-app-pub-3940256099942544/1033173712');
  });
  it('usa los IDs reales solo si vienen los dos y tienen formato válido', () => {
    const reales = { banner: 'ca-app-pub-1234567890123456/1111111111', intersticial: 'ca-app-pub-1234567890123456/2222222222' };
    expect(idsAnuncios(reales)).toEqual({ ...reales, prueba: false });
    expect(idsAnuncios({ banner: reales.banner })).toEqual({ ...IDS_PRUEBA, prueba: true });
    expect(idsAnuncios({ banner: 'cualquier cosa', intersticial: reales.intersticial })).toEqual({ ...IDS_PRUEBA, prueba: true });
    // un ID de app (con ~) no es un ID de bloque
    expect(idsAnuncios({ banner: 'ca-app-pub-1234567890123456~1111111111', intersticial: reales.intersticial }).prueba).toBe(true);
  });
});

describe('puedeMostrarIntersticial', () => {
  const t0 = 1_000_000_000;
  it('la primera vez sí', () => {
    expect(puedeMostrarIntersticial(t0, null)).toBe(true);
  });
  it('respeta la pausa mínima entre intersticiales', () => {
    expect(PAUSA_INTERSTICIAL_MS).toBe(3 * 60 * 1000);
    expect(puedeMostrarIntersticial(t0 + PAUSA_INTERSTICIAL_MS - 1, t0)).toBe(false);
    expect(puedeMostrarIntersticial(t0 + PAUSA_INTERSTICIAL_MS, t0)).toBe(true);
  });
  it('si el reloj volvió para atrás, no muestra', () => {
    expect(puedeMostrarIntersticial(t0 - 1000, t0)).toBe(false);
  });
  it('un valor guardado roto cuenta como "nunca"', () => {
    expect(puedeMostrarIntersticial(t0, Number.NaN)).toBe(true);
  });
});
