import { afterEach, describe, expect, it, vi } from 'vitest';

async function iniciar(nativo: boolean) {
  vi.resetModules();
  vi.doMock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => nativo } }));
  vi.stubEnv('NODE_ENV', 'production');
  const register = vi.fn(() => Promise.resolve());
  const addEventListener = vi.fn();
  vi.stubGlobal('window', { addEventListener });
  vi.stubGlobal('navigator', { serviceWorker: { register } });
  const web = await import('./web');
  web.iniciarWeb();
  web.iniciarWeb();
  return { web, register, addEventListener };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.doUnmock('@capacitor/core');
});

describe('instalar y sin conexión: solo en la web', () => {
  it('dentro de la app de Android no registra nada', async () => {
    const { web, register, addEventListener } = await iniciar(true);
    expect(register).not.toHaveBeenCalled();
    expect(addEventListener).not.toHaveBeenCalled();
    expect(web.sePuedeInstalar()).toBe(false);
  });
  it('en la web se registra una sola vez', async () => {
    const { register } = await iniciar(false);
    expect(register).toHaveBeenCalledTimes(1);
    expect(register).toHaveBeenCalledWith('/sw.js');
  });
  it('en desarrollo no se activa', async () => {
    const { web } = await iniciar(false);
    expect(web.activarWeb({ nativo: false, produccion: false })).toBe(false);
  });
  it('ofrece instalar cuando el navegador avisa, y una sola vez', async () => {
    const { web, addEventListener } = await iniciar(false);
    const oir = addEventListener.mock.calls.find(([n]) => n === 'beforeinstallprompt')![1];
    const e = { preventDefault: vi.fn(), prompt: vi.fn(() => Promise.resolve()) };
    oir(e);
    expect(web.sePuedeInstalar()).toBe(true);
    await web.instalar();
    await web.instalar();
    expect(e.prompt).toHaveBeenCalledTimes(1);
    expect(web.sePuedeInstalar()).toBe(false);
  });
});
