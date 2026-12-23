'use client';
import { useEffect, useRef, useSyncExternalStore } from 'react';

// Igual que la variante `compu:` de globals.css.
const COMPU = '(min-width: 64rem) and (min-height: 30rem)';

function suscribir(f: () => void) {
  const m = window.matchMedia(COMPU);
  m.addEventListener('change', f);
  return () => m.removeEventListener('change', f);
}

/** true en pantallas de compu, donde la planilla tiene un panel al costado. */
export function useCompu(): boolean {
  return useSyncExternalStore(suscribir, () => window.matchMedia(COMPU).matches, () => false);
}

/** Escucha el teclado en toda la pantalla, salvo cuando se está escribiendo en un campo. */
export function useTeclado(alApretar: (e: KeyboardEvent) => void) {
  const f = useRef(alApretar);
  useEffect(() => {
    f.current = alApretar;
  });
  useEffect(() => {
    const oir = (e: KeyboardEvent) => {
      if (e.defaultPrevented || (e.target instanceof Element && e.target.closest('input, textarea, select'))) return;
      f.current(e);
    };
    window.addEventListener('keydown', oir);
    return () => window.removeEventListener('keydown', oir);
  }, []);
}

/**
 * Teclado de un diálogo: al abrir lleva el foco al elemento con data-foco (o al diálogo) y, si es modal,
 * Tab no se escapa a lo que quedó atrás.
 */
export function useDialogo<T extends HTMLElement>(modal: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    (ref.current?.querySelector<HTMLElement>('[data-foco]') ?? ref.current)?.focus();
  }, []);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const oir = (e: KeyboardEvent) => {
      // Enter apretado de más: no tiene que elegir algo en el diálogo recién abierto.
      if (e.repeat && (e.key === 'Enter' || e.key === ' ') && e.target instanceof HTMLButtonElement) e.preventDefault();
      if (!modal || e.key !== 'Tab') return;
      const bs = [...d.querySelectorAll<HTMLElement>('button, a[href], input')];
      const borde = e.shiftKey ? bs[0] : bs[bs.length - 1];
      if (document.activeElement === borde || (e.shiftKey && document.activeElement === d)) {
        e.preventDefault();
        (e.shiftKey ? bs[bs.length - 1] : bs[0])?.focus();
      }
    };
    d.addEventListener('keydown', oir);
    return () => d.removeEventListener('keydown', oir);
  }, [modal]);
  return ref;
}
