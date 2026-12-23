'use client';
import { useState } from 'react';
import { useDialogo } from '@/components/pantalla';

/** Pregunta antes de terminar una partida. Reemplaza al confirm() del navegador, que muestra la dirección del sitio. */
export function ConfirmarNueva({ onSi, onNo }: { onSi: () => void; onNo: () => void }) {
  const ref = useDialogo<HTMLDivElement>(true);
  const [previo] = useState(() => document.activeElement);
  const cancelar = () => {
    if (previo instanceof HTMLElement) previo.focus();
    onNo();
  };
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 p-6" onClick={cancelar}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmar-titulo"
        aria-describedby="confirmar-detalle"
        className="aparecer w-full max-w-sm rounded-3xl bg-slate-800 p-6 text-center"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return;
          e.preventDefault(); // Ya está atendido: useTeclado no tiene que cerrar nada más.
          cancelar();
        }}
      >
        <p id="confirmar-titulo" className="text-2xl font-bold">¿Empezar otra partida?</p>
        <p id="confirmar-detalle" className="mt-2 text-lg opacity-80">Esta se termina y se borran los puntos.</p>
        <div className="mt-6 flex flex-col gap-3">
          <button type="button" data-foco onClick={cancelar} className="elevar rounded-2xl bg-amber-300 py-4 text-xl font-bold text-slate-900 active:scale-95">Seguir jugando</button>
          <button type="button" onClick={onSi} className="elevar rounded-2xl bg-white/10 py-4 text-xl active:bg-white/20">Terminar y empezar otra</button>
        </div>
      </div>
    </div>
  );
}
