// Configuración pura de anuncios (sin SDK). Ver taller/brain/anotador/publicar.md.

/** IDs de PRUEBA oficiales de Google: https://developers.google.com/admob/android/test-ads */
export const IDS_PRUEBA = {
  banner: 'ca-app-pub-3940256099942544/9214589741', // banner adaptable
  intersticial: 'ca-app-pub-3940256099942544/1033173712',
} as const;

/** Pausa mínima entre dos intersticiales (además, solo se muestran al terminar una partida). */
export const PAUSA_INTERSTICIAL_MS = 3 * 60 * 1000;

const ID_BLOQUE = /^ca-app-pub-\d{16}\/\d{10}$/;

export interface IdsAnuncios {
  banner: string;
  intersticial: string;
  /** true si se usan los IDs de prueba (y el SDK se inicia en modo prueba). */
  prueba: boolean;
}

/**
 * Los IDs reales NO están en el repo: llegan al compilar como
 * NEXT_PUBLIC_ADMOB_BANNER_ID y NEXT_PUBLIC_ADMOB_INTERSTITIAL_ID. Si falta alguno, todo queda en prueba.
 */
export function idsAnuncios(env: { banner?: string; intersticial?: string }): IdsAnuncios {
  const { banner, intersticial } = env;
  if (banner && intersticial && ID_BLOQUE.test(banner) && ID_BLOQUE.test(intersticial)) {
    return { banner, intersticial, prueba: false };
  }
  return { ...IDS_PRUEBA, prueba: true };
}

export function puedeMostrarIntersticial(ahora: number, ultimo: number | null): boolean {
  if (ultimo === null || !Number.isFinite(ultimo)) return true;
  const pasado = ahora - ultimo;
  return pasado >= PAUSA_INTERSTICIAL_MS;
}
