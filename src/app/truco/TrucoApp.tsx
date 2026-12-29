'use client';
import { useState } from 'react';
import { ConfirmarNueva } from '@/components/Confirmar';
import { Encabezado } from '@/components/Encabezado';
import { Palitos } from '@/components/Palitos';
import { useDialogo, useTeclado } from '@/components/pantalla';
import { alTerminarPartida, promoGrandeActual } from '@/lib/anuncios';
import { usePartida } from '@/components/usePartida';
import { esTruco } from '@/lib/storage';
import { esDeshacer, sumaDeTruco } from '@/lib/teclado';
import { crearTruco, deshacer, estado, ganador, restar, sumar, type Equipo, type Limite, type TrucoState } from '@/lib/truco';

export function TrucoApp() {
  const { partida, setPartida, lista } = usePartida<TrucoState>('truco', esTruco);
  if (!lista) return null;
  if (!partida) return <Nueva onEmpezar={setPartida} />;
  return <Tablero s={partida} set={setPartida} />;
}

function Nueva({ onEmpezar }: { onEmpezar: (s: TrucoState) => void }) {
  const [limite, setLimite] = useState<Limite>(30);
  const [n0, setN0] = useState('');
  const [n1, setN1] = useState('');
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col ancho:max-w-none">
      <Encabezado titulo="Truco" />
      <form
        className="flex flex-1 flex-col gap-6 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] ancho:mx-auto ancho:w-full ancho:max-w-2xl ancho:justify-center"
        onSubmit={(e) => {
          e.preventDefault();
          onEmpezar(crearTruco({ limite, nombres: [n0, n1] }));
        }}
      >
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-lg font-semibold">¿A cuánto?</legend>
          <div className="grid grid-cols-2 gap-3">
            {([15, 30] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={limite === l}
                onClick={() => setLimite(l)}
                className={`elevar rounded-2xl py-5 text-3xl font-bold ${limite === l ? 'bg-amber-300 text-slate-900' : 'bg-white/10'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <p className="text-sm opacity-70">{limite === 30 ? '15 malas y 15 buenas.' : 'Sin malas ni buenas.'}</p>
        </fieldset>
        <div className="flex flex-col gap-6 ancho:grid ancho:grid-cols-2 ancho:gap-3">
          <label className="flex min-w-0 flex-col gap-1 text-lg">
            Equipo 1
            <input value={n0} onChange={(e) => setN0(e.target.value)} placeholder="Nosotros" maxLength={20} className="rounded-xl bg-white/10 px-4 py-3 text-xl" />
          </label>
          <label className="flex min-w-0 flex-col gap-1 text-lg">
            Equipo 2
            <input value={n1} onChange={(e) => setN1(e.target.value)} placeholder="Ellos" maxLength={20} className="rounded-xl bg-white/10 px-4 py-3 text-xl" />
          </label>
        </div>
        <button type="submit" className="elevar mt-auto rounded-2xl bg-amber-300 py-5 text-2xl font-bold text-slate-900 active:scale-[0.98] ancho:mt-2 mouse:hover:bg-amber-200">
          Empezar
        </button>
      </form>
    </main>
  );
}

function Tablero({ s, set }: { s: TrucoState; set: (s: TrucoState | null) => void }) {
  const g = ganador(s);
  const [confirmando, setConfirmando] = useState(false);
  useTeclado((e) => {
    if (confirmando || promoGrandeActual()) return;
    if (esDeshacer(e)) {
      e.preventDefault();
      set(deshacer(s));
      return;
    }
    const suma = sumaDeTruco(e);
    if (!suma) return;
    e.preventDefault();
    set(sumar(s, suma.equipo, suma.puntos));
  });
  const nueva = () => {
    if (g !== null) {
      void alTerminarPartida();
      set(null);
    } else setConfirmando(true);
  };
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col ancho:max-w-none">
      <Encabezado titulo={`Truco a ${s.limite}`}>
        <button onClick={() => set(deshacer(s))} disabled={s.historial.length === 0} className="rounded-xl px-3 py-2 text-lg active:bg-white/10 disabled:opacity-30 mouse:enabled:hover:bg-white/10" aria-label="Deshacer">
          ↶<span className="hidden ancho:inline"> Deshacer</span>
        </button>
        <button onClick={nueva} className="rounded-xl px-3 py-2 text-lg active:bg-white/10 mouse:hover:bg-white/10">
          Nueva
        </button>
      </Encabezado>
      <div className="grid flex-1 grid-cols-2 divide-x divide-white/20 ancho:mx-auto ancho:w-full ancho:max-w-6xl">
        {([0, 1] as const).map((e) => (
          <Columna key={e} s={s} e={e} set={set} />
        ))}
      </div>
      <p className="hidden pb-4 pt-2 text-center opacity-70 mouse:ancho:block">← y → suman 1 · con Shift suman 3 · Ctrl+Z deshace</p>
      {confirmando && <ConfirmarNueva onSi={() => set(null)} onNo={() => setConfirmando(false)} />}
      {g !== null && <Fin s={s} g={g} set={set} />}
    </main>
  );
}

function Fin({ s, g, set }: { s: TrucoState; g: Equipo; set: (s: TrucoState) => void }) {
  const ref = useDialogo<HTMLDivElement>(true);
  return (
    <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={`Ganó ${s.nombres[g]}`} className="fixed inset-0 z-10 flex items-center justify-center bg-black/70 p-6">
      <div className="aparecer w-full max-w-sm rounded-3xl bg-amber-300 p-6 text-center text-slate-900">
        <p className="text-lg">¡Ganó!</p>
        <p className="my-2 text-4xl font-bold">{s.nombres[g]}</p>
        <p className="text-xl">{s.puntos[0]} a {s.puntos[1]}</p>
        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={() => {
              void alTerminarPartida();
              set(crearTruco({ limite: s.limite, nombres: s.nombres }));
            }}
            className="elevar rounded-2xl bg-slate-900 py-4 text-xl font-bold text-amber-300"
          >
            Revancha
          </button>
          <button onClick={() => set(deshacer(s))} className="rounded-2xl py-3 text-lg underline">
            Me equivoqué, deshacer
          </button>
        </div>
      </div>
    </div>
  );
}

function Columna({ s, e, set }: { s: TrucoState; e: Equipo; set: (s: TrucoState) => void }) {
  const p = s.puntos[e];
  const { tramo, enTramo } = estado(p, s.limite);
  return (
    <section className="flex min-w-0 flex-col items-center gap-2 p-2 ancho:px-6 ancho:pb-4" aria-label={s.nombres[e]}>
      <h2 className="w-full truncate text-center text-xl font-bold ancho:text-3xl">{s.nombres[e]}</h2>
      <p className="text-5xl font-bold tabular-nums ancho:text-[clamp(4rem,13vh,8rem)] ancho:leading-none" aria-live="polite"><span key={p} className="saltito inline-block">{p}</span></p>
      <p className="h-6 text-base opacity-80 ancho:text-xl">{tramo ? `${enTramo} ${tramo}` : ''}</p>
      <div className="flex flex-1 flex-col items-center gap-2 ancho:justify-center">
        {s.limite === 30 ? (
          <>
            <span className="text-sm font-semibold uppercase tracking-wide opacity-80">Malas</span>
            <Palitos puntos={Math.min(p, 15)} />
            <hr className="w-16 border-white/40 ancho:invisible" />
            <span className="text-sm font-semibold uppercase tracking-wide opacity-80">Buenas</span>
            <Palitos puntos={Math.max(0, p - 15)} />
          </>
        ) : (
          <Palitos puntos={p} />
        )}
      </div>
      {/* Celu: +1 arriba de −1 y +3. Tablet y compu: los tres en fila. */}
      <div className="grid w-full grid-cols-2 gap-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] ancho:grid-cols-4 ancho:gap-3">
        <button onClick={() => set(sumar(s, e))} className="elevar col-span-2 rounded-2xl bg-amber-300 py-6 text-4xl font-bold text-slate-900 active:scale-95 mouse:hover:bg-amber-200" aria-label={`Sumar un punto a ${s.nombres[e]}`}>
          +1
        </button>
        <button onClick={() => set(restar(s, e))} className="elevar rounded-xl bg-white/10 py-3 text-xl active:bg-white/20 ancho:order-first ancho:rounded-2xl ancho:text-2xl mouse:hover:bg-white/20" aria-label={`Restar un punto a ${s.nombres[e]}`}>
          −1
        </button>
        <button onClick={() => set(sumar(s, e, 3))} className="elevar rounded-xl bg-white/10 py-3 text-xl active:bg-white/20 ancho:rounded-2xl ancho:text-2xl mouse:hover:bg-white/20" aria-label={`Sumar tres puntos a ${s.nombres[e]}`}>
          +3
        </button>
      </div>
    </section>
  );
}
