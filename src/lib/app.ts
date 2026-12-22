// Nombre completo (AN-01): título de Play, encabezado y privacidad. Bajo el ícono va "Anotador" (capacitor.config.ts).
export const APP_NAME = 'Anotador de Truco y Generala';

/** Clave con versión para todo lo que se guarda en el teléfono. */
export function storageKey(name: string): string {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`Nombre de clave inválido: ${name}`);
  return `anotador:v1:${name}`;
}

/** Responsable y mail de contacto para /privacidad (AN-06, Flor 20/12). Play exige que la política los tenga. */
export const DESARROLLADOR: string | null = 'Flor Galeano';
export const CONTACTO: string | null = 'florgal2001@gmail.com';

/** Fecha de la última actualización de /privacidad. Cambiala si cambia el texto. */
export const PRIVACIDAD_ACTUALIZADA = '22 de diciembre de 2026';
