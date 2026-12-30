'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Palitos } from '@/components/Palitos';
import { crearTruco, deshacer, ganador, sumar, type Equipo, type TrucoState } from '@/lib/truco';

const VACIA = crearTruco({ limite: 15 });
/** Arranca con la mano empezada, así se ven los palitos. */
const EMPEZADA: TrucoState = { ...VACIA, puntos: [8, 6] };

/** Tablero de Truco para probar en la portada. Vive solo en memoria: no lee ni guarda la partida real. */
export function Prueba() {
  const [s, setS] = useState(EMPEZADA);
  const g = ganador(s);
  return (
    <section aria-labelledby="prueba" className="relative">
      {/* Las otras hojas del anotador, asomando atrás. */}
      <div aria-hidden="true" className="absolute inset-0 rotate-2 rounded-2xl bg-[#d9d2bd] shadow-xl" />
      <div className="relative rounded-2xl bg-[#f8f5ec] p-4 text-[#0f3d2e] shadow-xl ancho:px-6">
        <div className="flex min-h-11 items-center justify-between gap-3">
          <h2 id="prueba" className={g === null ? 'text-lg font-bold' : 'sr-only'}>Probalo: Truco a 15</h2>
          <p role="status" className={g === null ? 'sr-only' : 'text-xl font-bold'}>
            {g === null ? '' : g === 0 ? '¡Ganamos!' : 'Ganaron ellos'}
          </p>
          <button
            onClick={() => setS(deshacer(s))}
            disabled={s.historial.length === 0}
            className="min-h-11 rounded-xl px-3 font-semibold underline underline-offset-4 disabled:invisible mouse:hover:bg-[#0f3d2e]/10"
          >
            Deshacer
          </button>
        </div>
        <div className="mt-2 grid grid-cols-2 divide-x-2 divide-[#0f3d2e]/70 border-t-2 border-[#0f3d2e]/70">
          {([0, 1] as const).map((e) => (
            <Lado key={e} s={s} e={e} alSumar={() => setS(sumar(s, e))} />
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-1 whitespace-nowrap">
          {g !== null && (
            <button onClick={() => setS(VACIA)} className="min-h-12 rounded-xl px-3 text-lg font-semibold underline underline-offset-4 mouse:hover:bg-[#0f3d2e]/10">
              Otra vez
            </button>
          )}
          <Link href="/truco/" className="inline-flex min-h-12 items-center rounded-xl px-3 text-lg font-bold underline underline-offset-4 mouse:hover:bg-[#0f3d2e]/10">
            Empezar una partida →
          </Link>
        </div>
      </div>
    </section>
  );
}

function Lado({ s, e, alSumar }: { s: TrucoState; e: Equipo; alSumar: () => void }) {
  const p = s.puntos[e];
  return (
    <div className="flex flex-col items-center px-3 pt-3 first:pl-0 last:pr-0 ancho:px-6">
      <h3 className="text-xl font-bold">{s.nombres[e]}</h3>
      <p className="font-titulo text-5xl font-extrabold tabular-nums leading-tight" aria-hidden="true">{p}</p>
      <div className="mt-2 [--palito:3.25rem]">
        <Palitos puntos={p} apilados />
      </div>
      {/* aria-disabled y no disabled: al ganar, el foco del teclado no se pierde. */}
      <button
        onClick={alSumar}
        aria-disabled={ganador(s) !== null}
        aria-label={`+1 para ${s.nombres[e]}`}
        className="mt-3 w-full rounded-2xl bg-amber-300 py-3 text-3xl font-bold text-slate-900 shadow-sm active:scale-95 aria-disabled:opacity-40 mouse:hover:bg-amber-200"
      >
        +1
      </button>
    </div>
  );
}
