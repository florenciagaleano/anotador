// Nombre de trabajo. El nombre comercial se decide en AN-01 (taller/brain/pendientes/anotador.md).
export const APP_NAME = 'Anotador';

/** Clave con versión para todo lo que se guarda en el teléfono. */
export function storageKey(name: string): string {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`Nombre de clave inválido: ${name}`);
  return `anotador:v1:${name}`;
}

/** Mail de contacto para la política de privacidad. Lo define Flor (AN-06); mientras tanto, null. */
export const CONTACTO: string | null = null;

/** Fecha de la última actualización de /privacidad. Cambiala si cambia el texto. */
export const PRIVACIDAD_ACTUALIZADA = '17 de diciembre de 2026';
