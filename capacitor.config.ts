import type { CapacitorConfig } from '@capacitor/cli';

// AN-01 (Flor, 17/12). El appId NO se puede cambiar nunca después de publicar en Play.
// appName es el nombre corto que aparece bajo el ícono; el completo está en src/lib/app.ts.
const config: CapacitorConfig = {
  appId: 'ar.anotador.app',
  appName: 'Anotador',
  webDir: 'out',
  // Verde del paño: sin destello blanco entre el arranque de Android y el splash.
  backgroundColor: '#0f3d2e',
  android: {
    // Sin contenido remoto: todo el sitio va dentro del APK/AAB.
    allowMixedContent: false,
  },
};

export default config;
