import type { MetadataRoute } from 'next';
import { APP_NAME } from '@/lib/app';
import { DESCRIPCION } from '@/lib/seo';

export const dynamic = 'force-static';

// Para instalar desde el navegador. Los íconos salen de assets/ (ver assets/README.md).
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: APP_NAME,
    short_name: 'Anotador',
    description: DESCRIPCION,
    lang: 'es-AR',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#0f3d2e',
    theme_color: '#0f3d2e',
    icons: [
      { src: '/iconos/icono-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/iconos/icono-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/iconos/icono-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
