import { describe, expect, it } from 'vitest';
import config from '../capacitor.config';
import { APP_NAME } from '../src/lib/app';

// AN-01 (Flor, 17/12). El ID de Android no se puede cambiar nunca después de publicar.
describe('nombre e ID (AN-01)', () => {
  it('ID de Android definitivo', () => {
    expect(config.appId).toBe('ar.anotador.app');
  });
  it('nombre bajo el ícono corto y nombre completo en la app', () => {
    expect(config.appName).toBe('Anotador');
    expect(APP_NAME).toBe('Anotador de Truco y Generala');
  });
});
