// Nombre de trabajo. El nombre comercial se decide en AN-01 (taller/brain/pendientes/anotador.md).
export const APP_NAME = 'Anotador';

/** Clave con versión para todo lo que se guarda en el teléfono. */
export function storageKey(name: string): string {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`Nombre de clave inválido: ${name}`);
  return `anotador:v1:${name}`;
}
