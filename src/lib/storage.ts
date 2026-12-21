// Persistencia local: la partida en curso queda en el teléfono (localStorage del WebView).
// No sale nada del dispositivo. Si algo guardado está roto o es de otra versión, se descarta.
import { storageKey } from './app';
import { CATEGORIAS, MAX_JUGADORES, MIN_JUGADORES, opciones, type GeneralaState } from './generala';
import { MAX_NOMBRE as MAX_NOMBRE_TRUCO, type TrucoState } from './truco';
import { MAX_NOMBRE as MAX_NOMBRE_GENERALA } from './generala';

const MAX_HISTORIAL = 200;
const esNombre = (n: unknown, max: number) => typeof n === 'string' && n.length <= max;

export interface Almacen {
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
  removeItem(k: string): void;
}

function almacenPorDefecto(): Almacen | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function guardar(nombre: string, valor: unknown, almacen: Almacen | null = almacenPorDefecto()): void {
  try {
    almacen?.setItem(storageKey(nombre), JSON.stringify(valor));
  } catch {
    // Lleno o bloqueado: la partida sigue en memoria.
  }
}

export function cargar<T>(nombre: string, valida: (x: unknown) => x is T, almacen: Almacen | null = almacenPorDefecto()): T | null {
  try {
    const crudo = almacen?.getItem(storageKey(nombre));
    if (!crudo) return null;
    const x: unknown = JSON.parse(crudo);
    return valida(x) ? x : null;
  } catch {
    return null;
  }
}

export function borrar(nombre: string, almacen: Almacen | null = almacenPorDefecto()): void {
  try {
    almacen?.removeItem(storageKey(nombre));
  } catch {
    // nada
  }
}

const esObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const esEnteroEntre = (x: unknown, min: number, max: number) => Number.isInteger(x) && (x as number) >= min && (x as number) <= max;
const esPar = (x: unknown, max: number) => Array.isArray(x) && x.length === 2 && x.every((v) => esEnteroEntre(v, 0, max));

export function esTruco(x: unknown): x is TrucoState {
  if (!esObj(x)) return false;
  const limite = x.limite;
  if (limite !== 15 && limite !== 30) return false;
  return (
    Array.isArray(x.nombres) && x.nombres.length === 2 && x.nombres.every((n) => esNombre(n, MAX_NOMBRE_TRUCO)) &&
    esPar(x.puntos, limite) &&
    Array.isArray(x.historial) && x.historial.length <= MAX_HISTORIAL && x.historial.every((h) => esPar(h, limite))
  );
}

export function esGenerala(x: unknown): x is GeneralaState {
  if (!esObj(x) || !esObj(x.config)) return false;
  const { jugadores, planilla, config, ganadorServida, historial } = x;
  if (!Array.isArray(jugadores) || jugadores.length < MIN_JUGADORES || jugadores.length > MAX_JUGADORES) return false;
  if (!jugadores.every((j) => esNombre(j, MAX_NOMBRE_GENERALA))) return false;
  if (typeof config.generalaServidaGana !== 'boolean' || typeof config.dobleRequiereGenerala !== 'boolean') return false;
  if (!Array.isArray(historial) || historial.length > MAX_HISTORIAL) return false;
  const n = jugadores.length;
  const planillaOk = (p: unknown, g: unknown) =>
    (g === null || esEnteroEntre(g, 0, n - 1)) &&
    Array.isArray(p) && p.length === n &&
    p.every((f) => esObj(f) && CATEGORIAS.every((c) => {
      const v = f[c];
      if (v === null || v === 0) return true;
      // Validamos contra las opciones sin la condición de la doble (el orden pudo variar).
      const base = { jugadores, config: { ...config, dobleRequiereGenerala: false } } as unknown as GeneralaState;
      return opciones(base, 0, c).some((o) => o.valor === v);
    }));
  return planillaOk(planilla, ganadorServida) && historial.every((h) => esObj(h) && planillaOk(h.planilla, h.ganadorServida));
}
