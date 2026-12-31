// Palitos del truco: cada grupo es un cuadrado (4 palitos) cruzado por una diagonal (el 5.º).
import { palitos } from '@/lib/truco';

const TRAZOS = [
  'M8 8 L8 52', // izquierda
  'M8 8 L52 8', // arriba
  'M52 8 L52 52', // derecha
  'M8 52 L52 52', // abajo
  'M8 52 L52 8', // diagonal
];

export function Grupo({ n, apilado = false }: { n: number; apilado?: boolean }) {
  return (
    <svg viewBox="0 0 60 60" className={`size-[var(--palito,3.5rem)] ${apilado ? 'palitos-dibujados' : 'ancho:h-[clamp(3rem,9vh,5.5rem)] ancho:w-auto'}`} aria-hidden="true">
      {TRAZOS.slice(0, n).map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth={5} strokeLinecap="round" fill="none" pathLength={apilado ? 1 : undefined} />
      ))}
    </svg>
  );
}

/** Dibuja `puntos` palitos (máx. 15 por bloque) en grupos de a 5, uno debajo del otro (en tablet y compu, en fila, salvo `apilados`). */
export function Palitos({ puntos, apilados = false }: { puntos: number; apilados?: boolean }) {
  const grupos = palitos(puntos);
  return (
    <div className={`flex min-h-[calc(var(--palito,3.5rem)*3+0.5rem)] flex-col items-center gap-1 ${apilados ? '' : 'ancho:min-h-[clamp(3rem,9vh,5.5rem)] ancho:flex-row ancho:justify-center ancho:gap-4'}`} role="img" aria-label={`${puntos} ${puntos === 1 ? 'punto' : 'puntos'}`}>
      {grupos.map((n, i) => (
        <Grupo key={i} n={n} apilado={apilados} />
      ))}
    </div>
  );
}
