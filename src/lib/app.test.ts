import { describe, expect, it } from 'vitest';
import { storageKey } from './app';

describe('storageKey', () => {
  it('agrega prefijo y versión', () => {
    expect(storageKey('truco')).toBe('anotador:v1:truco');
  });
  it('rechaza nombres raros', () => {
    expect(() => storageKey('Truco Ñ')).toThrow();
    expect(() => storageKey('')).toThrow();
  });
});
