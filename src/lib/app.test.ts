import { describe, expect, it } from 'vitest';
import { CONTACTO, DESARROLLADOR, storageKey } from './app';

describe('storageKey', () => {
  it('agrega prefijo y versión', () => {
    expect(storageKey('truco')).toBe('anotador:v1:truco');
  });
  it('rechaza nombres raros', () => {
    expect(() => storageKey('Truco Ñ')).toThrow();
    expect(() => storageKey('')).toThrow();
  });
});

describe('responsable de la app (AN-06)', () => {
  it('la política de privacidad tiene responsable y un mail válido', () => {
    expect(DESARROLLADOR).toBe('Flor Galeano');
    expect(CONTACTO).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/);
  });
});
