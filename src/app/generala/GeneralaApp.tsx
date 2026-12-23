'use client';
import { useRef, useState } from 'react';
import { ConfirmarNueva } from '@/components/Confirmar';
import { Encabezado } from '@/components/Encabezado';
import { useCompu, useDialogo, useTeclado } from '@/components/pantalla';
import { usePartida } from '@/components/usePartida';
import { alTerminarPartida, promoGrandeActual } from '@/lib/anuncios';
import { esGenerala } from '@/lib/storage';
import { esDeshacer, esFlecha, moverEnPlanilla, type Casilla } from '@/lib/teclado';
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
  const compu = useCompu();
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col ancho:max-w-none">
      <Encabezado titulo="Generala" />
      <form
        className="flex flex-1 flex-col gap-4 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] ancho:mx-auto ancho:w-full ancho:max-w-2xl ancho:justify-center compu:grid compu:max-w-5xl compu:grid-cols-[3fr_2fr] compu:content-center compu:items-start compu:gap-x-8 compu:gap-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          onEmpezar(crearGenerala({ jugadores: nombres, config: { generalaServidaGana: servidaGana, dobleRequiereGenerala: dobleConGenerala } }));
        }}
      >
        <div className="flex flex-col gap-4">
          <p className="text-lg font-semibold">Jugadores ({nombres.length})</p>
          <div className="flex flex-col gap-4 ancho:grid ancho:grid-cols-2 ancho:gap-3">
            {nombres.map((n, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={n}
                  onChange={(e) => setNombres(nombres.map((x, j) => (j === i ? e.target.value : x)))}
                  placeholder={`Jugador ${i + 1}`}
                  maxLength={MAX_NOMBRE}
                  aria-label={`Nombre del jugador ${i + 1}`}
                  className="min-w-0 flex-1 rounded-xl bg-white/10 px-4 py-3 text-xl"
                />
                {nombres.length > MIN_JUGADORES && (
                  <button type="button" onClick={() => setNombres(nombres.filter((_, j) => j !== i))} className="rounded-xl bg-white/10 px-4 text-xl mouse:hover:bg-white/20" aria-label={`Sacar al jugador ${i + 1}`}>
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          {nombres.length < MAX_JUGADORES && (
            <button type="button" onClick={() => setNombres([...nombres, ''])} className="elevar rounded-xl border-2 border-dashed border-white/30 py-3 text-lg mouse:hover:bg-white/10">
              + Agregar jugador
            </button>
          )}
        </div>
        <details open={compu} className="rounded-xl bg-white/5 p-3 compu:p-5">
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
        <button type="submit" className="elevar mt-auto rounded-2xl bg-sky-300 py-5 text-2xl font-bold text-slate-900 active:scale-[0.98] ancho:mt-2 compu:col-span-2 mouse:hover:bg-sky-200">
          Empezar
        </button>
      </form>
    </main>
  );
}

function Planilla({ s, set }: { s: GeneralaState; set: (s: GeneralaState | null) => void }) {
  const [celda, setCelda] = useState<Casilla | null>(null);
  const [editando, setEditando] = useState<number | null>(null);
  const [confirmando, setConfirmando] = useState(false);
  const ultima = useRef<Casilla | null>(null);
  const compu = useCompu();
  const r = resultado(s);
  const enfocar = (x: Casilla) => document.getElementById(`casilla-${x.j}-${x.c}`)?.focus();
  const cerrar = () => {
    if (celda) enfocar(celda);
    setCelda(null);
  };
  useTeclado((e) => {
    if (confirmando || editando !== null || promoGrandeActual()) return;
    if (esDeshacer(e)) {
      e.preventDefault();
      set(deshacer(s));
      return;
    }
    if (e.key === 'Escape' && celda) {
      cerrar();
      return;
    }
    if (!esFlecha(e.key) || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const foco = document.activeElement;
    const dialogo = foco?.closest('[role="dialog"]');
    if (dialogo) {
      const bs = [...dialogo.querySelectorAll('button')];
      const paso = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
      const i = bs.findIndex((b) => b === foco);
      e.preventDefault();
      bs[i < 0 ? 0 : (i + paso + bs.length) % bs.length]?.focus();
      return;
    }
    const destino = moverEnPlanilla(s.planilla, ultima.current, e.key) ?? (foco?.id.startsWith('casilla-') ? null : moverEnPlanilla(s.planilla, null, e.key));
    if (!destino || r.terminada) return;
    e.preventDefault();
    enfocar(destino);
  });
  const nueva = () => {
    if (r.terminada) {
      void alTerminarPartida();
      set(null);
    } else setConfirmando(true);
  };
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col ancho:max-w-none">
      <Encabezado titulo="Generala">
        <button onClick={nueva} className="rounded-xl px-3 py-2 text-lg active:bg-white/10 mouse:hover:bg-white/10">
          Nueva
        </button>
      </Encabezado>
      <div className="flex flex-1 flex-col ancho:mx-auto ancho:w-full ancho:max-w-3xl compu:grid compu:max-w-6xl compu:flex-none compu:grid-cols-[1fr_20rem] compu:items-start compu:gap-8 compu:px-6">
        <div className={`overflow-x-auto px-2 ${r.terminada ? 'pb-72 compu:pb-4' : 'pb-4'}`}>
          <table className="w-full table-fixed border-collapse text-center">
            <thead>
              <tr>
                <th className="w-20 ancho:w-32" />
                {s.jugadores.map((j, i) => (
                  <th key={i} scope="col" className="p-0.5 align-bottom">
                    <button
                      onClick={() => setEditando(i)}
                      aria-label={`Cambiar el nombre de ${j}`}
                      className="min-h-12 w-full break-words rounded-lg px-0.5 py-1 text-sm leading-tight font-bold active:bg-white/10 ancho:text-lg mouse:hover:bg-white/10"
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
                  <th scope="row" className="py-1 pr-1 text-left text-base font-semibold ancho:text-lg compu:py-0.5">
                    {NOMBRE_CATEGORIA[c]}
                  </th>
                  {s.jugadores.map((_, j) => {
                    const v = s.planilla[j][c];
                    return (
                      <td key={j} className="p-0.5">
                        <button
                          id={`casilla-${j}-${c}`}
                          onFocus={() => (ultima.current = { j, c })}
                          disabled={v !== null || r.terminada}
                          onClick={() => setCelda({ j, c })}
                          aria-label={`${NOMBRE_CATEGORIA[c]} de ${s.jugadores[j]}: ${v === null ? 'vacía' : v === 0 ? 'tachada' : v}`}
                          className={`h-12 w-full rounded-lg text-xl font-semibold tabular-nums compu:h-[clamp(2.25rem,5.4vh,3.25rem)] ${v === null ? 'bg-white/10 active:bg-white/25 mouse:enabled:hover:bg-white/20' : 'bg-transparent'} ${celda?.j === j && celda.c === c ? 'ancho:ring-4 ancho:ring-sky-300' : ''}`}
                        >
                          {v !== null && <span className="saltito inline-block">{v === 0 ? '✕' : v}</span>}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="border-t-2 border-white/50">
                <th scope="row" className="py-3 text-left text-lg font-bold">Total</th>
                {s.planilla.map((f, j) => (
                  <td key={j} className="text-2xl font-bold tabular-nums"><span key={total(f)} className="saltito inline-block">{total(f)}</span></td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        {/* Compu: panel al costado. Celu y tablet: cada parte va por su cuenta, abajo de todo. */}
        <div className="contents compu:sticky compu:top-4 compu:flex compu:flex-col compu:gap-4 compu:pt-14">
          {celda && (
            <Selector
              key={`${celda.j}-${celda.c}`}
              s={s}
              j={celda.j}
              c={celda.c}
              modal={!compu}
              onCerrar={cerrar}
              onElegir={(nuevo) => {
                set(nuevo);
                setCelda(null);
              }}
            />
          )}
          {!celda && !r.terminada && (
            <div className="hidden rounded-3xl bg-white/5 p-5 text-center text-lg compu:block">
              <p>Elegí una casilla vacía para anotar.</p>
              <p className="mt-3 hidden text-base opacity-70 mouse:block">Flechas para moverte · Enter para anotar · Esc para cancelar · Ctrl+Z deshace</p>
            </div>
          )}
          {r.terminada && <Fin s={s} set={set} modal={!compu} />}
          {!r.terminada && (
            <div className="sticky bottom-0 mt-auto border-t border-white/15 bg-[#0f3d2e] px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] compu:static compu:mt-0 compu:border-0 compu:p-0">
              <button
                onClick={() => set(deshacer(s))}
                disabled={s.historial.length === 0}
                className="elevar w-full rounded-2xl bg-white/15 py-3 text-xl font-bold active:bg-white/25 disabled:opacity-40 mouse:enabled:hover:bg-white/25"
              >
                ↶ Deshacer
              </button>
            </div>
          )}
        </div>
      </div>
      {confirmando && <ConfirmarNueva onSi={() => set(null)} onNo={() => setConfirmando(false)} />}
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
    </main>
  );
}

function Fin({ s, set, modal }: { s: GeneralaState; set: (s: GeneralaState) => void; modal: boolean }) {
  const ref = useDialogo<HTMLDivElement>(modal);
  const r = resultado(s);
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal={modal}
      aria-label="Fin de la partida"
      className="aparecer fixed inset-x-0 bottom-0 z-10 rounded-t-3xl bg-sky-300 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-slate-900 shadow-2xl ancho:bottom-6 ancho:mx-auto ancho:max-w-xl ancho:rounded-3xl compu:static compu:mx-0"
    >
      <p className="text-lg">{r.porServida ? '¡Generala servida!' : r.ganadores.length > 1 ? '¡Empate!' : '¡Ganó!'}</p>
      <p className="my-1 break-words text-3xl font-bold">{r.ganadores.map((g) => s.jugadores[g]).join(' y ')}</p>
      <div className="mt-4 flex flex-col gap-2">
        <button
          onClick={() => {
            void alTerminarPartida();
            set(crearGenerala({ jugadores: s.jugadores, config: s.config }));
          }}
          className="elevar rounded-2xl bg-slate-900 py-4 text-xl font-bold text-sky-300"
        >
          Otra partida
        </button>
        <button onClick={() => set(deshacer(s))} className="rounded-2xl py-2 text-lg underline">Me equivoqué, deshacer</button>
      </div>
    </div>
  );
}

function EditarNombre({ nombre, onCerrar, onGuardar }: { nombre: string; onCerrar: () => void; onGuardar: (n: string) => void }) {
  const [valor, setValor] = useState(nombre);
  const ref = useDialogo<HTMLFormElement>(true);
  return (
    <div className="fixed inset-0 z-20 flex items-end bg-black/60 ancho:items-center ancho:justify-center" onClick={onCerrar}>
      <form
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={`Cambiar el nombre de ${nombre}`}
        className="aparecer flex w-full flex-col gap-3 rounded-t-3xl bg-slate-800 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] ancho:max-w-md ancho:rounded-3xl"
        onKeyDown={(e) => e.key === 'Escape' && onCerrar()}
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
            data-foco
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            onFocus={(e) => e.target.select()}
            maxLength={MAX_NOMBRE}
            enterKeyHint="done"
            className="w-full rounded-xl bg-white/10 px-4 py-3 text-xl"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button type="submit" className="elevar rounded-2xl bg-sky-300 py-4 text-xl font-bold text-slate-900">Guardar</button>
          <button type="button" onClick={onCerrar} className="elevar rounded-2xl bg-white/10 py-4 text-xl">Cancelar</button>
        </div>
      </form>
    </div>
  );
}

function Selector(props: { s: GeneralaState; j: number; c: Categoria; modal: boolean; onCerrar: () => void; onElegir: (s: GeneralaState) => void }) {
  const { s, j, c, modal, onCerrar, onElegir } = props;
  const ops = opciones(s, j, c);
  const ref = useDialogo<HTMLDivElement>(modal);
  return (
    <div className="fixed inset-0 z-20 flex items-end bg-black/60 ancho:justify-center compu:static compu:block compu:bg-transparent" onClick={modal ? onCerrar : undefined}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal={modal} aria-label={`Anotar ${NOMBRE_CATEGORIA[c]}`} className="aparecer w-full rounded-t-3xl bg-slate-800 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] ancho:mb-6 ancho:max-w-xl ancho:rounded-3xl compu:mb-0" onClick={(e) => e.stopPropagation()}>
        <p className="mb-4 text-center text-xl">
          <strong>{NOMBRE_CATEGORIA[c]}</strong> · {s.jugadores[j]}
        </p>
        {ops.length === 0 && c === 'doble' && <p className="mb-3 text-center opacity-80">Primero hay que anotar la generala.</p>}
        <div className="grid grid-cols-3 gap-3">
          {ops.map((o, i) => (
            <button
              key={o.etiqueta}
              data-foco={i === 0 || undefined}
              onClick={() => onElegir(anotar(s, j, c, o.valor, o.servida))}
              className={`elevar rounded-2xl py-4 text-2xl font-bold text-slate-900 ${o.servida ? 'col-span-3 bg-amber-300' : 'bg-sky-300'}`}
            >
              {o.etiqueta}
            </button>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button onClick={() => onElegir(tachar(s, j, c))} className="elevar rounded-2xl bg-red-400 py-4 text-xl font-bold text-slate-900">
            Tachar (0)
          </button>
          <button onClick={onCerrar} className="elevar rounded-2xl bg-white/10 py-4 text-xl">Cancelar</button>
        </div>
      </div>
    </div>
  );
}
