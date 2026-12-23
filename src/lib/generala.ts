// Reglas del anotador de Generala (2–6 jugadores). Puro: sin React ni almacenamiento.
// Variante más común en Argentina (ver taller/brain/pendientes/anotador.md, AN-03):
// escalera 20/25, full 30/35, póker 40/45 (armado/servido), generala 50,
// generala servida 55 (o, si se elige, gana la partida), generala doble 100 (solo con la generala anotada).

export const NUMEROS = ['1', '2', '3', '4', '5', '6'] as const;
export const JUEGOS = ['escalera', 'full', 'poker', 'generala', 'doble'] as const;
export const CATEGORIAS = [...NUMEROS, ...JUEGOS] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export const NOMBRE_CATEGORIA: Record<Categoria, string> = {
  '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6',
  escalera: 'Escalera', full: 'Full', poker: 'Póker', generala: 'Generala', doble: 'Doble',
};

export const BASE: Record<'escalera' | 'full' | 'poker', number> = { escalera: 20, full: 30, poker: 40 };
export const BONO_SERVIDA = 5;
export const PUNTOS_GENERALA = 50;
export const PUNTOS_DOBLE = 100;
export const MIN_JUGADORES = 2;
export const MAX_JUGADORES = 6;
export const MAX_NOMBRE = 20;
const MAX_HISTORIAL = 200;

export interface GeneralaConfig {
  /** Si es true, una generala servida gana la partida en el acto. Si es false, vale 55. */
  generalaServidaGana: boolean;
  /** Si es true, la doble solo se puede anotar con la generala ya anotada (no tachada). */
  dobleRequiereGenerala: boolean;
}

export const CONFIG_POR_DEFECTO: GeneralaConfig = { generalaServidaGana: false, dobleRequiereGenerala: true };

export type Fila = Record<Categoria, number | null>;

interface Foto {
  planilla: Fila[];
  ganadorServida: number | null;
}

export interface GeneralaState extends Foto {
  jugadores: string[];
  config: GeneralaConfig;
  historial: Foto[];
}

export interface Opcion {
  valor: number;
  servida: boolean;
  etiqueta: string;
}

function filaVacia(): Fila {
  return Object.fromEntries(CATEGORIAS.map((c) => [c, null])) as Fila;
}

function nombreValido(nombre: string, i: number): string {
  return nombre.trim().slice(0, MAX_NOMBRE) || `Jugador ${i + 1}`;
}

export function crearGenerala(opts: { jugadores: string[]; config?: Partial<GeneralaConfig> }): GeneralaState {
  const n = opts.jugadores.length;
  if (n < MIN_JUGADORES || n > MAX_JUGADORES) throw new Error(`Tienen que ser de ${MIN_JUGADORES} a ${MAX_JUGADORES} jugadores`);
  return {
    jugadores: opts.jugadores.map(nombreValido),
    config: { ...CONFIG_POR_DEFECTO, ...opts.config },
    planilla: opts.jugadores.map(filaVacia),
    ganadorServida: null,
    historial: [],
  };
}

/** Valores que se pueden anotar (sin contar tachar) en una casilla vacía. */
export function opciones(s: GeneralaState, jugador: number, c: Categoria): Opcion[] {
  if ((NUMEROS as readonly string[]).includes(c)) {
    const n = Number(c);
    return [1, 2, 3, 4, 5].map((k) => ({ valor: n * k, servida: false, etiqueta: String(n * k) }));
  }
  if (c === 'escalera' || c === 'full' || c === 'poker') {
    const b = BASE[c];
    return [
      { valor: b, servida: false, etiqueta: String(b) },
      { valor: b + BONO_SERVIDA, servida: true, etiqueta: `${b + BONO_SERVIDA} servida` },
    ];
  }
  if (c === 'generala') {
    const ops: Opcion[] = [{ valor: PUNTOS_GENERALA, servida: false, etiqueta: String(PUNTOS_GENERALA) }];
    const servida = PUNTOS_GENERALA + BONO_SERVIDA;
    ops.push(
      s.config.generalaServidaGana
        ? { valor: PUNTOS_GENERALA, servida: true, etiqueta: 'Servida (gana)' }
        : { valor: servida, servida: true, etiqueta: `${servida} servida` },
    );
    return ops;
  }
  // doble
  const generala = s.planilla[jugador]?.generala ?? null;
  if (s.config.dobleRequiereGenerala && !generala) return [];
  return [{ valor: PUNTOS_DOBLE, servida: false, etiqueta: String(PUNTOS_DOBLE) }];
}

function validarCasilla(s: GeneralaState, jugador: number, c: Categoria): void {
  if (!Number.isInteger(jugador) || jugador < 0 || jugador >= s.jugadores.length) throw new Error('Jugador inexistente');
  if (!CATEGORIAS.includes(c)) throw new Error('Categoría inexistente');
  if (resultado(s).terminada) throw new Error('La partida terminó');
  if (s.planilla[jugador][c] !== null) throw new Error('Esa casilla ya está anotada');
}

function conCasilla(s: GeneralaState, jugador: number, c: Categoria, valor: number, ganadorServida: number | null): GeneralaState {
  const planilla = s.planilla.map((f, i) => (i === jugador ? { ...f, [c]: valor } : f));
  const historial = [...s.historial, { planilla: s.planilla, ganadorServida: s.ganadorServida }].slice(-MAX_HISTORIAL);
  return { ...s, planilla, ganadorServida, historial };
}

export function anotar(s: GeneralaState, jugador: number, c: Categoria, valor: number, servida = false): GeneralaState {
  validarCasilla(s, jugador, c);
  const ok = opciones(s, jugador, c).some((o) => o.valor === valor && o.servida === servida);
  if (!ok) throw new Error(`No se puede anotar ${valor}${servida ? ' servida' : ''} en ${NOMBRE_CATEGORIA[c]}`);
  const ganaPorServida = c === 'generala' && servida && s.config.generalaServidaGana;
  return conCasilla(s, jugador, c, valor, ganaPorServida ? jugador : s.ganadorServida);
}

export function tachar(s: GeneralaState, jugador: number, c: Categoria): GeneralaState {
  validarCasilla(s, jugador, c);
  return conCasilla(s, jugador, c, 0, s.ganadorServida);
}

/** Cambia el nombre de un jugador sin tocar los puntos ni el historial (deshacer no lo revierte). */
export function renombrar(s: GeneralaState, jugador: number, nombre: string): GeneralaState {
  if (!Number.isInteger(jugador) || jugador < 0 || jugador >= s.jugadores.length) throw new Error('Jugador inexistente');
  return { ...s, jugadores: s.jugadores.map((j, i) => (i === jugador ? nombreValido(nombre, i) : j)) };
}

export function deshacer(s: GeneralaState): GeneralaState {
  const ultima = s.historial[s.historial.length - 1];
  if (!ultima) return s;
  return { ...s, ...ultima, historial: s.historial.slice(0, -1) };
}

export function total(f: Fila): number {
  return CATEGORIAS.reduce((acc, c) => acc + (f[c] ?? 0), 0);
}

export interface Resultado {
  terminada: boolean;
  /** Índices de los ganadores (más de uno = empate). Vacío si no terminó. */
  ganadores: number[];
  porServida: boolean;
}

export function resultado(s: GeneralaState): Resultado {
  if (s.ganadorServida !== null) return { terminada: true, ganadores: [s.ganadorServida], porServida: true };
  const completa = s.planilla.every((f) => CATEGORIAS.every((c) => f[c] !== null));
  if (!completa) return { terminada: false, ganadores: [], porServida: false };
  const totales = s.planilla.map(total);
  const max = Math.max(...totales);
  return { terminada: true, ganadores: totales.flatMap((t, i) => (t === max ? [i] : [])), porServida: false };
}
