import { describe, expect, it } from 'vitest';
import {
  CADA_PARTIDAS,
  FRECUENCIA_INICIAL,
  IDS_PRUEBA,
  PAUSA_GRANDE_MS,
  type Frecuencia,
  elegirFuente,
  idsAnuncios,
  leerFrecuencia,
  registrarPartida,
} from './anuncios-config';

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

describe('elegirFuente', () => {
  it('sin IDs reales siempre muestra el anuncio propio (nunca los de prueba de AdMob)', () => {
    expect(elegirFuente({ idsReales: false, admobListo: true })).toBe('propio');
    expect(elegirFuente({ idsReales: false, admobListo: false })).toBe('propio');
  });
  it('con IDs reales va AdMob primero y el propio queda de respaldo', () => {
    expect(elegirFuente({ idsReales: true, admobListo: true })).toBe('admob');
    expect(elegirFuente({ idsReales: true, admobListo: false })).toBe('propio');
  });
});

describe('registrarPartida (anuncio grande)', () => {
  const t0 = 1_000_000_000;
  const min = 60 * 1000;

  it('la regla es cada 3 partidas y como mucho uno cada 10 minutos', () => {
    expect(CADA_PARTIDAS).toBe(3);
    expect(PAUSA_GRANDE_MS).toBe(10 * min);
  });

  it('muestra recién en la tercera partida', () => {
    let f = FRECUENCIA_INICIAL;
    const r1 = registrarPartida(f, t0);
    expect(r1.mostrar).toBe(false);
    const r2 = registrarPartida(r1.frecuencia, t0 + min);
    expect(r2.mostrar).toBe(false);
    const r3 = registrarPartida(r2.frecuencia, t0 + 2 * min);
    expect(r3.mostrar).toBe(true);
    expect(r3.frecuencia).toEqual({ partidas: 0, ultimo: t0 + 2 * min });
    f = r3.frecuencia;
    expect(f.partidas).toBe(0);
  });

  it('aunque pasen 3 partidas, espera 10 minutos desde el último', () => {
    let f: Frecuencia = { partidas: 0, ultimo: t0 };
    for (let i = 1; i <= 5; i++) {
      const r = registrarPartida(f, t0 + i * min);
      expect(r.mostrar).toBe(false);
      f = r.frecuencia;
    }
    expect(f.partidas).toBe(5);
    expect(registrarPartida(f, t0 + 10 * min - 1).mostrar).toBe(false);
    const r = registrarPartida(f, t0 + 10 * min);
    expect(r.mostrar).toBe(true);
    expect(r.frecuencia).toEqual({ partidas: 0, ultimo: t0 + 10 * min });
  });

  it('aunque pasen 10 minutos, espera a la tercera partida', () => {
    const f = { partidas: 1, ultimo: t0 };
    const r = registrarPartida(f, t0 + 60 * min);
    expect(r.mostrar).toBe(false);
    expect(registrarPartida(r.frecuencia, t0 + 61 * min).mostrar).toBe(true);
  });

  it('si el reloj volvió para atrás, no muestra', () => {
    expect(registrarPartida({ partidas: 2, ultimo: t0 }, t0 - 1000).mostrar).toBe(false);
  });
});

describe('leerFrecuencia', () => {
  it('lo guardado roto o ausente vuelve al inicio', () => {
    expect(leerFrecuencia(null)).toEqual(FRECUENCIA_INICIAL);
    expect(leerFrecuencia('no es json')).toEqual(FRECUENCIA_INICIAL);
    expect(leerFrecuencia('{"partidas":-1,"ultimo":null}')).toEqual(FRECUENCIA_INICIAL);
    expect(leerFrecuencia('{"partidas":1.5,"ultimo":null}')).toEqual(FRECUENCIA_INICIAL);
    expect(leerFrecuencia('{"partidas":1,"ultimo":"ayer"}')).toEqual(FRECUENCIA_INICIAL);
    expect(leerFrecuencia('[]')).toEqual(FRECUENCIA_INICIAL);
  });
  it('lee lo guardado válido', () => {
    expect(leerFrecuencia('{"partidas":2,"ultimo":123}')).toEqual({ partidas: 2, ultimo: 123 });
    expect(leerFrecuencia('{"partidas":0,"ultimo":null}')).toEqual({ partidas: 0, ultimo: null });
  });
  it('un contador gigante se acota', () => {
    expect(leerFrecuencia('{"partidas":99999,"ultimo":null}').partidas).toBe(CADA_PARTIDAS);
  });
});
