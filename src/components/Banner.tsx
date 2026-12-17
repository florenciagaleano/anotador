'use client';
import { useEffect, useState } from 'react';
import { abrirOpcionesPrivacidad, alCambiarOpcionesPrivacidad, hayOpcionesPrivacidad, mostrarBanner, ocultarBanner } from '@/lib/anuncios';

/** Muestra el banner mientras esta pantalla esté abierta. Solo en pantallas sin partida en juego. */
export function Banner() {
  useEffect(() => {
    void mostrarBanner();
    return () => void ocultarBanner();
  }, []);
  // Reserva el lugar del banner (que se dibuja encima del WebView, abajo de todo).
  return <div aria-hidden="true" style={{ height: 'var(--alto-banner, 0px)' }} />;
}

/** Botón para cambiar el consentimiento de anuncios; solo aparece donde la ley lo exige. */
export function OpcionesPrivacidad() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(hayOpcionesPrivacidad());
    return alCambiarOpcionesPrivacidad(() => setVisible(hayOpcionesPrivacidad()));
  }, []);
  if (!visible) return null;
  return (
    <button onClick={() => void abrirOpcionesPrivacidad()} className="underline">
      Opciones de privacidad de anuncios
    </button>
  );
}
