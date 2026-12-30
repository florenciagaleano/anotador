import type { Metadata, Viewport } from 'next';
import './globals.css';
import { DESCRIPCION, TITULO_INICIO, URL_SITIO, metadatos } from '@/lib/seo';
import { PromoGrande } from '@/components/Promo';
import { SCRIPT_PORTADA } from '@/lib/portada';
import { Splash } from '@/components/Splash';
import { SoloWeb } from '@/components/Web';

export const metadata: Metadata = {
  ...metadatos({ titulo: TITULO_INICIO, descripcion: DESCRIPCION, ruta: '/' }),
  metadataBase: new URL(URL_SITIO),
  applicationName: 'Anotador',
  icons: { icon: '/iconos/favicon-48.png', apple: '/iconos/apple-touch-icon.png' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0f3d2e',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Los scripts del splash y de la portada marcan <html> antes de que arranque React.
    <html lang="es-AR" suppressHydrationWarning>
      <body className="min-h-dvh antialiased">
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_PORTADA }} />
        <Splash />
        {children}
        <PromoGrande />
        <SoloWeb />
      </body>
    </html>
  );
}
