import { describe, expect, it } from 'vitest';
import {
  crearTruco,
  deshacer,
  estado,
  ganador,
  palitos,
  restar,
  sumar,
  type TrucoState,
} from './truco';

function sumarVarias(s: TrucoState, equipo: 0 | 1, veces: number): TrucoState {
  for (let i = 0; i < veces; i++) s = sumar(s, equipo);
  return s;
}

describe('crearTruco', () => {
  it('arranca en cero con nombres por defecto', () => {
    const s = crearTruco({ limite: 30 });
    expect(s.puntos).toEqual([0, 0]);
    expect(s.nombres).toEqual(['Nosotros', 'Ellos']);
    expect(s.limite).toBe(30);
    expect(ganador(s)).toBeNull();
  });
  it('limpia nombres vacíos o con espacios y los corta a 20 caracteres', () => {
    const s = crearTruco({ limite: 15, nombres: ['  ', ' Los Pibes '] });
    expect(s.nombres).toEqual(['Nosotros', 'Los Pibes']);
    expect(crearTruco({ limite: 15, nombres: ['a'.repeat(40), 'b'] }).nombres[0]).toHaveLength(20);
  });
  it('rechaza límites que no son 15 ni 30', () => {
    expect(() => crearTruco({ limite: 20 as 15 })).toThrow();
  });
});

describe('sumar y restar', () => {
  it('suma de a uno o de a varios', () => {
    let s = crearTruco({ limite: 30 });
    s = sumar(s, 0);
    s = sumar(s, 1, 3);
    expect(s.puntos).toEqual([1, 3]);
  });
  it('no se pasa del límite', () => {
    let s = sumarVarias(crearTruco({ limite: 15 }), 0, 13);
    s = sumar(s, 0, 4); // un vale cuatro cuando faltan 2
    expect(s.puntos[0]).toBe(15);
  });
  it('no suma nada cuando la partida terminó', () => {
    let s = sumar(crearTruco({ limite: 15 }), 0, 15);
    expect(ganador(s)).toBe(0);
    const antes = s;
    s = sumar(s, 1, 2);
    expect(s).toBe(antes);
  });
  it('resta sin bajar de cero', () => {
    let s = sumar(crearTruco({ limite: 30 }), 1, 2);
    s = restar(s, 1, 5);
    expect(s.puntos[1]).toBe(0);
    expect(restar(crearTruco({ limite: 30 }), 0)).toEqual(crearTruco({ limite: 30 }));
  });
  it('restar después de terminar reabre la partida (para corregir un error)', () => {
    let s = sumar(crearTruco({ limite: 30 }), 0, 30);
    expect(ganador(s)).toBe(0);
    s = restar(s, 0);
    expect(ganador(s)).toBeNull();
    expect(s.puntos[0]).toBe(29);
  });
  it('ignora cantidades inválidas', () => {
    const s = crearTruco({ limite: 30 });
    expect(sumar(s, 0, 0)).toBe(s);
    expect(sumar(s, 0, -2)).toBe(s);
    expect(sumar(s, 0, 1.5)).toBe(s);
    expect(sumar(s, 0, Number.NaN)).toBe(s);
    expect(restar(s, 0, 0)).toBe(s);
  });
  it('no modifica el estado original (inmutable)', () => {
    const s = crearTruco({ limite: 30 });
    sumar(s, 0, 3);
    expect(s.puntos).toEqual([0, 0]);
  });
});

describe('deshacer', () => {
  it('vuelve atrás paso por paso', () => {
    let s = crearTruco({ limite: 30 });
    s = sumar(s, 0, 2);
    s = sumar(s, 1, 3);
    s = restar(s, 0);
    s = deshacer(s);
    expect(s.puntos).toEqual([2, 3]);
    s = deshacer(s);
    expect(s.puntos).toEqual([2, 0]);
    s = deshacer(s);
    expect(s.puntos).toEqual([0, 0]);
  });
  it('sin historial no hace nada', () => {
    const s = crearTruco({ limite: 15 });
    expect(deshacer(s)).toBe(s);
  });
  it('deshace el punto ganador', () => {
    let s = sumar(crearTruco({ limite: 15 }), 1, 14);
    s = sumar(s, 1);
    expect(ganador(s)).toBe(1);
    s = deshacer(s);
    expect(ganador(s)).toBeNull();
    expect(s.puntos[1]).toBe(14);
  });
  it('una suma que no cambia nada (tope) no ensucia el historial', () => {
    let s = sumar(crearTruco({ limite: 15 }), 0, 15);
    const largo = s.historial.length;
    s = sumar(s, 0);
    expect(s.historial).toHaveLength(largo);
    s = restar(crearTruco({ limite: 15 }), 0);
    expect(s.historial).toHaveLength(0);
  });
  it('el historial tiene tope (no crece sin fin)', () => {
    let s = crearTruco({ limite: 30 });
    for (let i = 0; i < 500; i++) s = restar(sumar(s, 0), 0);
    expect(s.historial.length).toBeLessThanOrEqual(200);
  });
});

describe('estado (malas y buenas)', () => {
  it('a 30: hasta 15 son malas, después buenas', () => {
    expect(estado(0, 30)).toEqual({ tramo: 'malas', enTramo: 0 });
    expect(estado(14, 30)).toEqual({ tramo: 'malas', enTramo: 14 });
    expect(estado(15, 30)).toEqual({ tramo: 'malas', enTramo: 15 });
    expect(estado(16, 30)).toEqual({ tramo: 'buenas', enTramo: 1 });
    expect(estado(30, 30)).toEqual({ tramo: 'buenas', enTramo: 15 });
  });
  it('a 15 no hay malas ni buenas', () => {
    expect(estado(0, 15)).toEqual({ tramo: null, enTramo: 0 });
    expect(estado(15, 15)).toEqual({ tramo: null, enTramo: 15 });
  });
});

describe('ganador', () => {
  it('gana el primero que llega al límite', () => {
    let s = crearTruco({ limite: 30 });
    s = sumar(s, 1, 29);
    s = sumar(s, 0, 29);
    expect(ganador(s)).toBeNull();
    s = sumar(s, 0);
    expect(ganador(s)).toBe(0);
  });
});

describe('palitos', () => {
  it('agrupa de a 5', () => {
    expect(palitos(0)).toEqual([]);
    expect(palitos(1)).toEqual([1]);
    expect(palitos(4)).toEqual([4]);
    expect(palitos(5)).toEqual([5]);
    expect(palitos(7)).toEqual([5, 2]);
    expect(palitos(15)).toEqual([5, 5, 5]);
  });
  it('tolera valores raros', () => {
    expect(palitos(-3)).toEqual([]);
    expect(palitos(2.7)).toEqual([2]);
  });
});
