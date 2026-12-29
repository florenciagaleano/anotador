// Título, descripción, URL canónica e imagen para compartir de cada página.
import type { Metadata } from 'next';
import { APP_NAME } from './app';

/** Dirección pública de la web (AN-07). La app de Android no la usa. */
export const URL_SITIO = 'https://anotador-truco-generala.netlify.app';
/** Título del inicio en Google y al compartir. El nombre de la app sigue siendo APP_NAME. */
export const TITULO_INICIO = 'Anotador de Truco y Generala online, gratis';
export const DESCRIPCION = 'Anotá los puntos del Truco y la Generala desde el celu o la compu, sin papel ni birome. Gratis y sin cuenta.';
/** Páginas públicas, con la barra final con la que se publican. */
export const RUTAS = ['/', '/truco/', '/generala/', '/como-anotar-truco/', '/reglas-generala/', '/planilla-generala/', '/privacidad/'] as const;

export function metadatos({ titulo, descripcion, ruta }: { titulo: string; descripcion: string; ruta: (typeof RUTAS)[number] }): Metadata {
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      type: 'website',
      locale: 'es_AR',
      siteName: APP_NAME,
      title: titulo,
      description: descripcion,
      url: ruta,
      images: [{ url: '/compartir.jpg', width: 1200, height: 630, alt: 'Anotador: palitos de truco y un dado' }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
