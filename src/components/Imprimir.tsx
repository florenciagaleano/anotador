'use client';
import { useSyncExternalStore } from 'react';
import { Capacitor } from '@capacitor/core';

const sinCambios = () => () => undefined;

/** Solo en la web: el WebView de Android no imprime. */
export function Imprimir() {
  const web = useSyncExternalStore(sinCambios, () => !Capacitor.isNativePlatform(), () => false);
  if (!web) return null;
  return (
    <button onClick={() => window.print()} className="w-full rounded-2xl bg-sky-300 px-6 py-4 text-xl font-bold text-slate-900 active:scale-[0.98] mouse:hover:bg-sky-200">
      Imprimir o guardar en PDF
    </button>
  );
}
