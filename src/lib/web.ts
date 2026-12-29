'use client';
// Lo que es solo de la web: instalar desde el navegador y andar sin conexión.
// Dentro de la app de Android (Capacitor) nada de esto se activa: ahí todo ya viene en el APK/AAB.
import { Capacitor } from '@capacitor/core';

export interface Entorno {
  /** true dentro de la app de Android. */
  nativo: boolean;
  produccion: boolean;
}

export function activarWeb({ nativo, produccion }: Entorno): boolean {
  return !nativo && produccion;
}

/** Evento de Chrome y Edge para instalar (no está en los tipos del DOM). */
interface EventoInstalar extends Event {
  prompt(): Promise<unknown>;
}

let evento: EventoInstalar | null = null;
let iniciado = false;
const avisos = new Set<() => void>();

function setEvento(e: EventoInstalar | null) {
  evento = e;
  avisos.forEach((f) => f());
}

export function suscribirInstalar(f: () => void): () => void {
  avisos.add(f);
  return () => avisos.delete(f);
}

/** true si el navegador ofrece instalar y todavía no está instalada. */
export function sePuedeInstalar(): boolean {
  return evento !== null;
}

export async function instalar(): Promise<void> {
  const e = evento;
  if (!e) return;
  setEvento(null); // El navegador deja usar cada evento una sola vez.
  await e.prompt();
}

export function iniciarWeb(): void {
  if (iniciado) return;
  if (!activarWeb({ nativo: Capacitor.isNativePlatform(), produccion: process.env.NODE_ENV === 'production' })) return;
  iniciado = true;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // En vez del cartel del navegador, el link "Instalar" del inicio.
    setEvento(e as EventoInstalar);
  });
  window.addEventListener('appinstalled', () => setEvento(null));
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => undefined); // Sin él, la web anda igual, pero con conexión.
  }
}
