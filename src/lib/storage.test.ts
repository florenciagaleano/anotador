import { describe, expect, it } from 'vitest';
import { borrar, cargar, guardar, type Almacen } from './storage';
import { crearTruco, sumar } from './truco';
import { anotar, crearGenerala } from './generala';
import { esGenerala, esTruco } from './storage';

function memoria(): Almacen & { datos: Map<string, string> } {
  const datos = new Map<string, string>();
  return {
    datos,
    getItem: (k) => datos.get(k) ?? null,
    setItem: (k, v) => void datos.set(k, v),
    removeItem: (k) => void datos.delete(k),
  };
}

describe('guardar y cargar', () => {
  it('ida y vuelta de una partida de truco', () => {
    const m = memoria();
    const s = sumar(crearTruco({ limite: 30, nombres: ['A', 'B'] }), 0, 7);
    guardar('truco', s, m);
    expect(m.datos.has('anotador:v1:truco')).toBe(true);
    expect(cargar('truco', esTruco, m)).toEqual(s);
  });
  it('ida y vuelta de una partida de generala', () => {
    const m = memoria();
    const s = anotar(crearGenerala({ jugadores: ['A', 'B', 'C'] }), 1, 'full', 35, true);
    guardar('generala', s, m);
    expect(cargar('generala', esGenerala, m)).toEqual(s);
  });
  it('conserva la generala servida de 55 y las partidas viejas donde la servida gana', () => {
    const m = memoria();
    const nueva = anotar(crearGenerala({ jugadores: ['A', 'B'] }), 0, 'generala', 55, true);
    guardar('generala', nueva, m);
    expect(cargar('generala', esGenerala, m)).toEqual(nueva);
    const vieja = anotar(crearGenerala({ jugadores: ['A', 'B'], config: { generalaServidaGana: true } }), 0, 'generala', 50, true);
    guardar('generala', vieja, m);
    expect(cargar('generala', esGenerala, m)).toEqual(vieja);
  });
  it('devuelve null si no hay nada, si está roto o si no tiene la forma esperada', () => {
    const m = memoria();
    expect(cargar('truco', esTruco, m)).toBeNull();
    m.datos.set('anotador:v1:truco', '{roto');
    expect(cargar('truco', esTruco, m)).toBeNull();
    m.datos.set('anotador:v1:truco', JSON.stringify({ limite: 30, puntos: [1] }));
    expect(cargar('truco', esTruco, m)).toBeNull();
    m.datos.set('anotador:v1:truco', JSON.stringify({ ...crearTruco({ limite: 30 }), puntos: [99, 0] }));
    expect(cargar('truco', esTruco, m)).toBeNull();
    m.datos.set('anotador:v1:generala', JSON.stringify({ jugadores: ['A'], planilla: [] }));
    expect(cargar('generala', esGenerala, m)).toBeNull();
  });
  it('rechaza nombres demasiado largos o historial gigante', () => {
    const m = memoria();
    m.datos.set('anotador:v1:truco', JSON.stringify({ ...crearTruco({ limite: 15 }), nombres: ['x'.repeat(21), 'B'] }));
    expect(cargar('truco', esTruco, m)).toBeNull();
    m.datos.set('anotador:v1:truco', JSON.stringify({ ...crearTruco({ limite: 15 }), historial: Array(201).fill([0, 0]) }));
    expect(cargar('truco', esTruco, m)).toBeNull();
  });
  it('rechaza una planilla de generala con valores imposibles', () => {
    const m = memoria();
    const s = crearGenerala({ jugadores: ['A', 'B'] });
    const mala = { ...s, planilla: [{ ...s.planilla[0], '3': 10 }, s.planilla[1]] };
    m.datos.set('anotador:v1:generala', JSON.stringify(mala));
    expect(cargar('generala', esGenerala, m)).toBeNull();
  });
  it('borrar saca la partida', () => {
    const m = memoria();
    guardar('truco', crearTruco({ limite: 15 }), m);
    borrar('truco', m);
    expect(cargar('truco', esTruco, m)).toBeNull();
  });
  it('si el almacenamiento falla (lleno, bloqueado), no rompe', () => {
    const roto: Almacen = {
      getItem: () => { throw new Error('x'); },
      setItem: () => { throw new Error('x'); },
      removeItem: () => { throw new Error('x'); },
    };
    expect(() => guardar('truco', crearTruco({ limite: 15 }), roto)).not.toThrow();
    expect(cargar('truco', esTruco, roto)).toBeNull();
    expect(() => borrar('truco', roto)).not.toThrow();
  });
  it('sin almacenamiento disponible (prerender) devuelve null', () => {
    expect(cargar('truco', esTruco, null)).toBeNull();
  });
});
