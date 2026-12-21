'use client';
import { useEffect, useSyncExternalStore } from 'react';
import {
  abrirOpcionesPrivacidad,
  estadoBannerInicial,
  fuenteDelBanner,
  hayOpcionesPrivacidad,
  mostrarBanner,
  ocultarBanner,
  suscribirAnuncios,
} from '@/lib/anuncios';
import { APP_ACTUAL, elegirPromo } from '@/lib/promos';
import { PromoChica } from './Promo';

/** Lugar del banner, solo en el inicio: AdMob (si hay IDs reales y anuncio) o el anuncio propio. */
export function Banner() {
  useEffect(() => {
    void mostrarBanner();
    return () => void ocultarBanner();
  }, []);
  const fuente = useSyncExternalStore(suscribirAnuncios, fuenteDelBanner, estadoBannerInicial);
  const promo = elegirPromo(APP_ACTUAL, 0);
  if (fuente === 'propio') return promo ? <PromoChica promo={promo} /> : null;
  // 'admob' o 'pendiente': reserva el lugar del banner de AdMob (que se dibuja encima del WebView, abajo de todo).
  return <div aria-hidden="true" style={{ height: 'var(--alto-banner, 0px)' }} />;
}

/** Botón para cambiar el consentimiento de anuncios; solo aparece donde la ley lo exige. */
export function OpcionesPrivacidad() {
  const visible = useSyncExternalStore(suscribirAnuncios, hayOpcionesPrivacidad, () => false);
  if (!visible) return null;
  return (
    <button onClick={() => void abrirOpcionesPrivacidad()} className="underline">
      Opciones de privacidad de anuncios
    </button>
  );
}
