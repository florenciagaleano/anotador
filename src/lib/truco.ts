// Reglas del anotador de Truco. Puro: sin React ni almacenamiento.
// A 30: las primeras 15 son "malas" y las siguientes 15 "buenas". A 15: sin malas ni buenas.

export type Equipo = 0 | 1;
export type Limite = 15 | 30;

export interface TrucoState {
  limite: Limite;
  nombres: [string, string];
  puntos: [number, number];
  /** Puntos antes de cada cambio, para deshacer. */
  historial: Array<[number, number]>;
}

export const NOMBRES_POR_DEFECTO: [string, string] = ['Nosotros', 'Ellos'];
export const MAX_NOMBRE = 20;
const MAX_HISTORIAL = 200;

function limpiarNombre(nombre: string | undefined, porDefecto: string): string {
  const n = (nombre ?? '').trim().slice(0, MAX_NOMBRE);
  return n || porDefecto;
}

export function crearTruco(opts: { limite: Limite; nombres?: [string, string] }): TrucoState {
  if (opts.limite !== 15 && opts.limite !== 30) throw new Error('El límite tiene que ser 15 o 30');
  return {
    limite: opts.limite,
    nombres: [
      limpiarNombre(opts.nombres?.[0], NOMBRES_POR_DEFECTO[0]),
      limpiarNombre(opts.nombres?.[1], NOMBRES_POR_DEFECTO[1]),
    ],
    puntos: [0, 0],
    historial: [],
  };
}

function cantidadValida(n: number): boolean {
  return Number.isInteger(n) && n > 0;
}

function conPuntos(s: TrucoState, puntos: [number, number]): TrucoState {
  if (puntos[0] === s.puntos[0] && puntos[1] === s.puntos[1]) return s;
  const historial = [...s.historial, s.puntos].slice(-MAX_HISTORIAL);
  return { ...s, puntos, historial };
}

export function ganador(s: TrucoState): Equipo | null {
  if (s.puntos[0] >= s.limite) return 0;
  if (s.puntos[1] >= s.limite) return 1;
  return null;
}

/** Suma puntos sin pasarse del límite. Si la partida terminó, no hace nada. */
export function sumar(s: TrucoState, equipo: Equipo, n = 1): TrucoState {
  if (!cantidadValida(n) || ganador(s) !== null) return s;
  const puntos: [number, number] = [...s.puntos];
  puntos[equipo] = Math.min(s.limite, puntos[equipo] + n);
  return conPuntos(s, puntos);
}

/** Resta puntos sin bajar de cero. Funciona aunque la partida haya terminado (para corregir). */
export function restar(s: TrucoState, equipo: Equipo, n = 1): TrucoState {
  if (!cantidadValida(n)) return s;
  const puntos: [number, number] = [...s.puntos];
  puntos[equipo] = Math.max(0, puntos[equipo] - n);
  return conPuntos(s, puntos);
}

export function deshacer(s: TrucoState): TrucoState {
  if (s.historial.length === 0) return s;
  const historial = s.historial.slice(0, -1);
  const puntos = s.historial[s.historial.length - 1];
  return { ...s, puntos: [puntos[0], puntos[1]], historial };
}

export interface Estado {
  tramo: 'malas' | 'buenas' | null;
  /** Puntos dentro del tramo (0–15). */
  enTramo: number;
}

export function estado(puntos: number, limite: Limite): Estado {
  if (limite === 15) return { tramo: null, enTramo: puntos };
  return puntos <= 15 ? { tramo: 'malas', enTramo: puntos } : { tramo: 'buenas', enTramo: puntos - 15 };
}

/** Grupos de palitos: cada grupo es un cuadrado (4) más la diagonal (5). */
export function palitos(puntos: number): number[] {
  const n = Math.max(0, Math.floor(puntos));
  const grupos: number[] = [];
  for (let resto = n; resto > 0; resto -= 5) grupos.push(Math.min(5, resto));
  return grupos;
}
