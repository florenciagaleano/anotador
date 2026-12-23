'use client';
import { useState } from 'react';
import { Encabezado } from '@/components/Encabezado';
import { usePartida } from '@/components/usePartida';
import { alTerminarPartida } from '@/lib/anuncios';
import { esGenerala } from '@/lib/storage';
import {
  CATEGORIAS,
  CONFIG_POR_DEFECTO,
  MAX_JUGADORES,
  MAX_NOMBRE,
  MIN_JUGADORES,
  NOMBRE_CATEGORIA,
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
} from '@/lib/generala';

export function GeneralaApp() {
  const { partida, setPartida, lista } = usePartida<GeneralaState>('generala', esGenerala);
  if (!lista) return null;
  if (!partida) return <Nueva onEmpezar={setPartida} />;
  return <Planilla s={partida} set={setPartida} />;
}

function Nueva({ onEmpezar }: { onEmpezar: (s: GeneralaState) => void }) {
  const [nombres, setNombres] = useState<string[]>(['', '']);
  const [servidaGana, setServidaGana] = useState(CONFIG_POR_DEFECTO.generalaServidaGana);
  const [dobleConGenerala, setDobleConGenerala] = useState(CONFIG_POR_DEFECTO.dobleRequiereGenerala);
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col">
      <Encabezado titulo="Generala" />
      <form
        className="flex flex-1 flex-col gap-4 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
        onSubmit={(e) => {
          e.preventDefault();
          onEmpezar(crearGenerala({ jugadores: nombres, config: { generalaServidaGana: servidaGana, dobleRequiereGenerala: dobleConGenerala } }));
        }}
      >
        <p className="text-lg font-semibold">Jugadores ({nombres.length})</p>
        {nombres.map((n, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={n}
              onChange={(e) => setNombres(nombres.map((x, j) => (j === i ? e.target.value : x)))}
              placeholder={`Jugador ${i + 1}`}
              maxLength={MAX_NOMBRE}
              aria-label={`Nombre del jugador ${i + 1}`}
              className="flex-1 rounded-xl bg-white/10 px-4 py-3 text-xl"
            />
            {nombres.length > MIN_JUGADORES && (
              <button type="button" onClick={() => setNombres(nombres.filter((_, j) => j !== i))} className="rounded-xl bg-white/10 px-4 text-xl" aria-label={`Sacar al jugador ${i + 1}`}>
                ✕
              </button>
            )}
          </div>
        ))}
        {nombres.length < MAX_JUGADORES && (
          <button type="button" onClick={() => setNombres([...nombres, ''])} className="rounded-xl border-2 border-dashed border-white/30 py-3 text-lg">
            + Agregar jugador
          </button>
        )}
        <details className="rounded-xl bg-white/5 p-3">
          <summary className="text-lg">Reglas</summary>
          <label className="mt-3 flex items-center gap-3 text-base">
            <input type="checkbox" checked={servidaGana} onChange={(e) => setServidaGana(e.target.checked)} className="h-6 w-6" />
            La generala servida gana la partida
          </label>
          <label className="mt-3 flex items-center gap-3 text-base">
            <input type="checkbox" checked={dobleConGenerala} onChange={(e) => setDobleConGenerala(e.target.checked)} className="h-6 w-6" />
            La doble solo vale con la generala anotada
          </label>
          <p className="mt-3 text-sm opacity-70">Escalera 20, full 30, póker 40, generala 50 (+5 si es servida{servidaGana ? ', salvo la generala, que gana' : ''}). Doble 100.</p>
        </details>
        <button type="submit" className="mt-auto rounded-2xl bg-sky-300 py-5 text-2xl font-bold text-slate-900 active:scale-[0.98]">
          Empezar
        </button>
      </form>
    </main>
  );
}

function Planilla({ s, set }: { s: GeneralaState; set: (s: GeneralaState | null) => void }) {
  const [celda, setCelda] = useState<{ j: number; c: Categoria } | null>(null);
  const [editando, setEditando] = useState<number | null>(null);
  const r = resultado(s);
  const nueva = () => {
    if (r.terminada) {
      void alTerminarPartida();
      set(null);
    } else if (confirm('¿Terminar esta partida y empezar otra?')) set(null);
  };
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col">
      <Encabezado titulo="Generala">
        <button onClick={nueva} className="rounded-xl px-3 py-2 text-lg active:bg-white/10">
          Nueva
        </button>
      </Encabezado>
      <div className={`overflow-x-auto px-2 ${r.terminada ? "pb-72" : "pb-4"}`}>
        <table className="w-full table-fixed border-collapse text-center">
          <thead>
            <tr>
              <th className="w-20" />
              {s.jugadores.map((j, i) => (
                <th key={i} scope="col" className="p-0.5 align-bottom">
                  <button
                    onClick={() => setEditando(i)}
                    aria-label={`Cambiar el nombre de ${j}`}
                    className="min-h-12 w-full break-words rounded-lg px-0.5 py-1 text-sm leading-tight font-bold active:bg-white/10"
                  >
                    {j}
                    <span aria-hidden className="block text-xs font-normal opacity-60">✎</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CATEGORIAS.map((c) => (
              <tr key={c} className="border-t border-white/15">
                <th scope="row" className="py-1 pr-1 text-left text-base font-semibold">
                  {NOMBRE_CATEGORIA[c]}
                </th>
                {s.jugadores.map((_, j) => {
                  const v = s.planilla[j][c];
                  return (
                    <td key={j} className="p-0.5">
                      <button
                        disabled={v !== null || r.terminada}
                        onClick={() => setCelda({ j, c })}
                        aria-label={`${NOMBRE_CATEGORIA[c]} de ${s.jugadores[j]}: ${v === null ? 'vacía' : v === 0 ? 'tachada' : v}`}
                        className={`h-12 w-full rounded-lg text-xl font-semibold tabular-nums ${v === null ? 'bg-white/10 active:bg-white/25' : 'bg-transparent'}`}
                      >
                        {v === null ? '' : v === 0 ? '✕' : v}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="border-t-2 border-white/50">
              <th scope="row" className="py-3 text-left text-lg font-bold">Total</th>
              {s.planilla.map((f, j) => (
                <td key={j} className="text-2xl font-bold tabular-nums">{total(f)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      {!r.terminada && (
        <div className="sticky bottom-0 mt-auto border-t border-white/15 bg-[#0f3d2e] px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button
            onClick={() => set(deshacer(s))}
            disabled={s.historial.length === 0}
            className="w-full rounded-2xl bg-white/15 py-3 text-xl font-bold active:bg-white/25 disabled:opacity-40"
          >
            ↶ Deshacer
          </button>
        </div>
      )}
      {editando !== null && (
        <EditarNombre
          nombre={s.jugadores[editando]}
          onCerrar={() => setEditando(null)}
          onGuardar={(nombre) => {
            set(renombrar(s, editando, nombre));
            setEditando(null);
          }}
        />
      )}
      {celda && (
        <Selector
          s={s}
          j={celda.j}
          c={celda.c}
          onCerrar={() => setCelda(null)}
          onElegir={(nuevo) => {
            set(nuevo);
            setCelda(null);
          }}
        />
      )}
      {r.terminada && (
        <div role="dialog" aria-modal="true" className="fixed inset-x-0 bottom-0 z-10 rounded-t-3xl bg-sky-300 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-slate-900 shadow-2xl">
          <p className="text-lg">{r.porServida ? '¡Generala servida!' : r.ganadores.length > 1 ? '¡Empate!' : '¡Ganó!'}</p>
          <p className="my-1 text-3xl font-bold">{r.ganadores.map((g) => s.jugadores[g]).join(' y ')}</p>
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={() => {
                void alTerminarPartida();
                set(crearGenerala({ jugadores: s.jugadores, config: s.config }));
              }} className="rounded-2xl bg-slate-900 py-4 text-xl font-bold text-sky-300">
              Otra partida
            </button>
            <button onClick={() => set(deshacer(s))} className="py-2 text-lg underline">Me equivoqué, deshacer</button>
          </div>
        </div>
      )}
    </main>
  );
}

function EditarNombre({ nombre, onCerrar, onGuardar }: { nombre: string; onCerrar: () => void; onGuardar: (n: string) => void }) {
  const [valor, setValor] = useState(nombre);
  return (
    <div className="fixed inset-0 z-20 flex items-end bg-black/60" onClick={onCerrar}>
      <form
        role="dialog"
        aria-modal="true"
        aria-label={`Cambiar el nombre de ${nombre}`}
        className="flex w-full flex-col gap-3 rounded-t-3xl bg-slate-800 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          onGuardar(valor);
        }}
      >
        <label className="flex flex-col gap-2 text-lg">
          Nombre
          <input
            autoFocus
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            onFocus={(e) => e.target.select()}
            maxLength={MAX_NOMBRE}
            enterKeyHint="done"
            className="w-full rounded-xl bg-white/10 px-4 py-3 text-xl"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button type="submit" className="rounded-2xl bg-sky-300 py-4 text-xl font-bold text-slate-900">Guardar</button>
          <button type="button" onClick={onCerrar} className="rounded-2xl bg-white/10 py-4 text-xl">Cancelar</button>
        </div>
      </form>
    </div>
  );
}

function Selector(props: { s: GeneralaState; j: number; c: Categoria; onCerrar: () => void; onElegir: (s: GeneralaState) => void }) {
  const { s, j, c, onCerrar, onElegir } = props;
  const ops = opciones(s, j, c);
  return (
    <div className="fixed inset-0 z-20 flex items-end bg-black/60" onClick={onCerrar}>
      <div role="dialog" aria-modal="true" aria-label={`Anotar ${NOMBRE_CATEGORIA[c]}`} className="w-full rounded-t-3xl bg-slate-800 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]" onClick={(e) => e.stopPropagation()}>
        <p className="mb-4 text-center text-xl">
          <strong>{NOMBRE_CATEGORIA[c]}</strong> · {s.jugadores[j]}
        </p>
        {ops.length === 0 && c === 'doble' && <p className="mb-3 text-center opacity-80">Primero hay que anotar la generala.</p>}
        <div className="grid grid-cols-3 gap-3">
          {ops.map((o) => (
            <button
              key={o.etiqueta}
              onClick={() => onElegir(anotar(s, j, c, o.valor, o.servida))}
              className={`rounded-2xl py-4 text-2xl font-bold text-slate-900 ${o.servida ? 'col-span-3 bg-amber-300' : 'bg-sky-300'}`}
            >
              {o.etiqueta}
            </button>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button onClick={() => onElegir(tachar(s, j, c))} className="rounded-2xl bg-red-400 py-4 text-xl font-bold text-slate-900">
            Tachar (0)
          </button>
          <button onClick={onCerrar} className="rounded-2xl bg-white/10 py-4 text-xl">Cancelar</button>
        </div>
      </div>
    </div>
  );
}
