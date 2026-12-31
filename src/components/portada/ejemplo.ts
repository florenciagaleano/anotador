import { anotar, crearGenerala, tachar, type Categoria, type GeneralaState } from '@/lib/generala';

/** Una vuelta por fila. [casilla, puntos, servida]; 0 = tachada. Personas inventadas. */
const VUELTAS: Array<Array<[Categoria, number, boolean?]>> = [
  [['6', 24], ['full', 30], ['5', 20], ['escalera', 20]],
  [['escalera', 25, true], ['6', 18], ['poker', 45, true], ['3', 9]],
  [['1', 0], ['generala', 50], ['4', 16], ['6', 12]],
  [['poker', 40], ['4', 12], ['3', 12], ['generala', 0]],
  [['5', 15], ['2', 6], ['full', 35, true], ['2', 8]],
  [['3', 9], ['1', 3], ['1', 2], ['poker', 40]],
];

/** Planilla de muestra a mitad de partida, armada con las reglas reales: si un puntaje no existe, falla. */
export function planillaDeEjemplo(): GeneralaState {
  let s = crearGenerala({ jugadores: ['Caro', 'Nico', 'Juli', 'Tomi'] });
  for (const vuelta of VUELTAS) {
    vuelta.forEach(([c, valor, servida = false], j) => {
      s = valor === 0 ? tachar(s, j, c) : anotar(s, j, c, valor, servida);
    });
  }
  return s;
}
