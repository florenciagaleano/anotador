import { describe, expect, it } from 'vitest';
import {
  CATEGORIAS,
  anotar,
  crearGenerala,
  deshacer,
  opciones,
  renombrar,
  resultado,
  tachar,
  total,
  type Categoria,
  type GeneralaState,
} from './generala';

const dos = () => crearGenerala({ jugadores: ['Ana', 'Beto'] });
/** Con la regla opcional "la servida gana la partida". */
const dosServidaGana = () => crearGenerala({ jugadores: ['Ana', 'Beto'], config: { generalaServidaGana: true } });

/** Llena toda la planilla de un jugador con 0 salvo lo indicado. */
function llenar(s: GeneralaState, j: number, valores: Partial<Record<Categoria, number>> = {}): GeneralaState {
  for (const c of CATEGORIAS) {
    if (s.planilla[j][c] !== null) continue;
    const v = valores[c];
    const servida = (c === 'escalera' || c === 'full' || c === 'poker' || c === 'generala') && v !== undefined && v % 10 === 5;
    s = v === undefined ? tachar(s, j, c) : anotar(s, j, c, v, servida);
  }
  return s;
}

describe('crearGenerala', () => {
  it('acepta de 2 a 6 jugadores', () => {
    expect(() => crearGenerala({ jugadores: ['A'] })).toThrow();
    expect(() => crearGenerala({ jugadores: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] })).toThrow();
    expect(crearGenerala({ jugadores: ['A', 'B', 'C', 'D', 'E', 'F'] }).jugadores).toHaveLength(6);
  });
  it('nombres vacíos pasan a "Jugador N" y se cortan a 20 caracteres', () => {
    const s = crearGenerala({ jugadores: [' ', 'x'.repeat(30), 'Caro'] });
    expect(s.jugadores).toEqual(['Jugador 1', 'x'.repeat(20), 'Caro']);
  });
  it('planilla vacía con las 11 categorías', () => {
    const s = dos();
    expect(CATEGORIAS).toHaveLength(11);
    for (const fila of s.planilla) for (const c of CATEGORIAS) expect(fila[c]).toBeNull();
    expect(s.config).toEqual({ generalaServidaGana: false, dobleRequiereGenerala: true });
  });
});

describe('opciones por categoría', () => {
  it('números: múltiplos del 1 al 5', () => {
    expect(opciones(dos(), 0, '1').map((o) => o.valor)).toEqual([1, 2, 3, 4, 5]);
    expect(opciones(dos(), 0, '4').map((o) => o.valor)).toEqual([4, 8, 12, 16, 20]);
    expect(opciones(dos(), 0, '6').map((o) => o.valor)).toEqual([6, 12, 18, 24, 30]);
  });
  it('juegos: armado y servido (+5)', () => {
    expect(opciones(dos(), 0, 'escalera')).toEqual([
      { valor: 20, servida: false, etiqueta: '20' },
      { valor: 25, servida: true, etiqueta: '25 servida' },
    ]);
    expect(opciones(dos(), 0, 'full').map((o) => o.valor)).toEqual([30, 35]);
    expect(opciones(dos(), 0, 'poker').map((o) => o.valor)).toEqual([40, 45]);
  });
  it('generala: 50, o 55 servida', () => {
    expect(opciones(dos(), 0, 'generala')).toEqual([
      { valor: 50, servida: false, etiqueta: '50' },
      { valor: 55, servida: true, etiqueta: '55 servida' },
    ]);
  });
  it('si se elige que la servida gana, la opción es ganar y no 55', () => {
    expect(opciones(dosServidaGana(), 0, 'generala')).toEqual([
      { valor: 50, servida: false, etiqueta: '50' },
      { valor: 50, servida: true, etiqueta: 'Servida (gana)' },
    ]);
  });
  it('generala doble: 100, solo si ya tiene la generala anotada', () => {
    let s = dos();
    expect(opciones(s, 0, 'doble')).toEqual([]);
    s = anotar(s, 0, 'generala', 50);
    expect(opciones(s, 0, 'doble').map((o) => o.valor)).toEqual([100]);
    s = tachar(dos(), 0, 'generala');
    expect(opciones(s, 0, 'doble')).toEqual([]);
  });
  it('con dobleRequiereGenerala apagado, la doble se puede anotar siempre', () => {
    const s = crearGenerala({ jugadores: ['A', 'B'], config: { dobleRequiereGenerala: false } });
    expect(opciones(s, 0, 'doble').map((o) => o.valor)).toEqual([100]);
  });
  it('la doble también se habilita con la generala servida de 55', () => {
    const s = anotar(dos(), 0, 'generala', 55, true);
    expect(opciones(s, 0, 'doble').map((o) => o.valor)).toEqual([100]);
  });
});

describe('anotar y tachar', () => {
  it('anota valores válidos en la casilla del jugador', () => {
    let s = dos();
    s = anotar(s, 0, '3', 9);
    s = anotar(s, 1, 'full', 35, true);
    expect(s.planilla[0]['3']).toBe(9);
    expect(s.planilla[1].full).toBe(35);
    expect(s.planilla[1]['3']).toBeNull();
  });
  it('rechaza valores imposibles', () => {
    const s = dos();
    expect(() => anotar(s, 0, '3', 10)).toThrow();
    expect(() => anotar(s, 0, '3', 18)).toThrow();
    expect(() => anotar(s, 0, 'escalera', 30)).toThrow();
    expect(() => anotar(s, 0, 'generala', 100)).toThrow();
    expect(() => anotar(s, 0, 'doble', 100)).toThrow(); // sin generala anotada
    expect(() => anotar(s, 0, 'escalera', 20, true)).toThrow(); // servida vale 25
  });
  it('rechaza jugador inexistente o casilla ya usada', () => {
    let s = dos();
    expect(() => anotar(s, 2, '1', 1)).toThrow();
    expect(() => anotar(s, -1, '1', 1)).toThrow();
    s = anotar(s, 0, '1', 1);
    expect(() => anotar(s, 0, '1', 2)).toThrow();
    expect(() => tachar(s, 0, '1')).toThrow();
  });
  it('tachar anota 0 en cualquier categoría, también la doble', () => {
    let s = dos();
    for (const c of CATEGORIAS) s = tachar(s, 0, c);
    expect(total(s.planilla[0])).toBe(0);
    for (const c of CATEGORIAS) expect(s.planilla[0][c]).toBe(0);
  });
  it('no deja anotar cuando la partida terminó', () => {
    let s = anotar(dosServidaGana(), 0, 'generala', 50, true);
    expect(resultado(s).terminada).toBe(true);
    expect(() => anotar(s, 1, '1', 1)).toThrow();
  });
  it('no modifica el estado original', () => {
    const s = dos();
    anotar(s, 0, '2', 4);
    expect(s.planilla[0]['2']).toBeNull();
  });
});

describe('total', () => {
  it('suma solo lo anotado', () => {
    let s = dos();
    s = anotar(s, 0, '1', 3);
    s = anotar(s, 0, '6', 24);
    s = anotar(s, 0, 'poker', 45, true);
    expect(total(s.planilla[0])).toBe(72);
    expect(total(s.planilla[1])).toBe(0);
  });
  it('máximo posible: 105 (5×1..5×6) + 25 + 35 + 45 + 55 + 100', () => {
    let s = dos();
    s = llenar(s, 0, {
      '1': 5, '2': 10, '3': 15, '4': 20, '5': 25, '6': 30,
      escalera: 25, full: 35, poker: 45, generala: 55, doble: 100,
    });
    expect(total(s.planilla[0])).toBe(105 + 25 + 35 + 45 + 55 + 100);
  });
});

describe('resultado', () => {
  it('no termina mientras falten casillas', () => {
    let s = llenar(dos(), 0);
    expect(resultado(s)).toEqual({ terminada: false, ganadores: [], porServida: false });
  });
  it('termina cuando todos completaron la planilla y gana el de mayor total', () => {
    let s = llenar(dos(), 0, { '6': 30 });
    s = llenar(s, 1, { '5': 25 });
    expect(resultado(s)).toEqual({ terminada: true, ganadores: [0], porServida: false });
  });
  it('empate: devuelve todos los que tienen el máximo', () => {
    let s = crearGenerala({ jugadores: ['A', 'B', 'C'] });
    s = llenar(s, 0, { full: 30 });
    s = llenar(s, 1, { '6': 30 });
    s = llenar(s, 2, { '5': 25 });
    expect(resultado(s)).toEqual({ terminada: true, ganadores: [0, 1], porServida: false });
  });
  it('todos en cero: empatan todos', () => {
    let s = dos();
    s = llenar(llenar(s, 0), 1);
    expect(resultado(s).ganadores).toEqual([0, 1]);
  });
  it('generala servida gana en el acto aunque tenga menos puntos', () => {
    let s = anotar(dosServidaGana(), 1, '6', 30);
    s = anotar(s, 0, 'generala', 50, true);
    expect(resultado(s)).toEqual({ terminada: true, ganadores: [0], porServida: true });
  });
  it('por defecto la servida suma 55 y la partida sigue', () => {
    const s = anotar(dos(), 0, 'generala', 55, true);
    expect(total(s.planilla[0])).toBe(55);
    expect(resultado(s)).toEqual({ terminada: false, ganadores: [], porServida: false });
    expect(() => anotar(dos(), 0, 'generala', 50, true)).toThrow();
    expect(() => anotar(dosServidaGana(), 0, 'generala', 55, true)).toThrow();
  });
});

describe('renombrar', () => {
  it('cambia el nombre en plena partida sin tocar los puntos', () => {
    const s = anotar(dos(), 0, '3', 9);
    const r = renombrar(s, 0, '  Anita ');
    expect(r.jugadores).toEqual(['Anita', 'Beto']);
    expect(r.planilla).toBe(s.planilla);
    expect(s.jugadores[0]).toBe('Ana');
    expect(deshacer(r).jugadores[0]).toBe('Anita');
  });
  it('vacío pasa a "Jugador N", se corta a 20 y rechaza un jugador inexistente', () => {
    expect(renombrar(dos(), 1, ' ').jugadores[1]).toBe('Jugador 2');
    expect(renombrar(dos(), 1, 'x'.repeat(30)).jugadores[1]).toBe('x'.repeat(20));
    expect(() => renombrar(dos(), 2, 'Z')).toThrow();
  });
});

describe('deshacer', () => {
  it('vuelve atrás la última anotación, incluida una servida', () => {
    let s = anotar(dosServidaGana(), 0, '2', 6);
    s = anotar(s, 1, 'generala', 50, true);
    s = deshacer(s);
    expect(resultado(s).terminada).toBe(false);
    expect(s.planilla[1].generala).toBeNull();
    expect(s.planilla[0]['2']).toBe(6);
    s = deshacer(s);
    expect(s.planilla[0]['2']).toBeNull();
    expect(deshacer(s)).toBe(s);
  });
});
