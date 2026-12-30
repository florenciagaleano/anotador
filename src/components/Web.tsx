'use client';
import { useEffect, useSyncExternalStore } from 'react';
import { iniciarWeb, instalar, sePuedeInstalar, suscribirInstalar } from '@/lib/web';

/** Activa instalar y uso sin conexión. Va en el layout; dentro de la app de Android no hace nada. */
export function SoloWeb() {
  useEffect(iniciarWeb, []);
  return null;
}

/** Link para instalar: solo aparece si el navegador lo ofrece. */
export function Instalar() {
  const visible = useSyncExternalStore(suscribirInstalar, sePuedeInstalar, () => false);
  if (!visible) return null;
  return (
    <>
      {' · '}
      <button onClick={() => void instalar()} className="underline web:py-2.5">Instalar</button>
    </>
  );
}
