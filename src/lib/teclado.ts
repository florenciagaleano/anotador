// Atajos de teclado (compu). Puro: sin React ni DOM, así se puede testear.
import { CATEGORIAS, type Categoria, type Fila } from './generala';
import type { Equipo } from './truco';

export interface Tecla {
  key: string;
  shiftKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
  /** true si es la repetición de una tecla que quedó apretada. */
  repeat: boolean;
}

/** Ctrl+Z (o Cmd+Z en Mac). */
export function esDeshacer(t: Tecla): boolean {
  return (t.ctrlKey || t.metaKey) && !t.shiftKey && !t.altKey && !t.repeat && t.key.toLowerCase() === 'z';
}

/** ← suma al equipo de la izquierda y → al de la derecha; con Shift suman 3. */
export function sumaDeTruco(t: Tecla): { equipo: Equipo; puntos: 1 | 3 } | null {
  // Sin repetición: dejar la flecha apretada no tiene que sumar de más.
  if (t.ctrlKey || t.metaKey || t.altKey || t.repeat) return null;
  if (t.key !== 'ArrowLeft' && t.key !== 'ArrowRight') return null;
  return { equipo: t.key === 'ArrowLeft' ? 0 : 1, puntos: t.shiftKey ? 3 : 1 };
}

export interface Casilla {
  j: number;
  c: Categoria;
}

const FLECHAS: Record<string, readonly [dj: number, dc: number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

export function esFlecha(key: string): boolean {
  return Object.hasOwn(FLECHAS, key);
}

/**
 * Casilla vacía a la que lleva una flecha en la planilla. Saltea las anotadas; si en esa fila o columna no queda
 * ninguna, va a la más cercana en esa dirección. Sin `desde`, la primera vacía. null si no hay adónde ir.
 */
export function moverEnPlanilla(planilla: Fila[], desde: Casilla | null, key: string): Casilla | null {
  if (!esFlecha(key)) return null;
  const vacias = planilla.flatMap((f, j) => CATEGORIAS.flatMap((c, i) => (f[c] === null ? [{ j, c, i }] : [])));
  if (!desde) return vacias.length ? { j: vacias[0].j, c: vacias[0].c } : null;
  const [dj, dc] = FLECHAS[key];
  const fila = CATEGORIAS.indexOf(desde.c);
  let mejor: Casilla | null = null;
  let menor = Infinity;
  for (const v of vacias) {
    const avance = (v.j - desde.j) * dj + (v.i - fila) * dc;
    if (avance <= 0) continue;
    const desvio = Math.abs(dj ? v.i - fila : v.j - desde.j);
    const costo = desvio * 100 + avance;
    if (costo < menor) {
      menor = costo;
      mejor = { j: v.j, c: v.c };
    }
  }
  return mejor;
}
