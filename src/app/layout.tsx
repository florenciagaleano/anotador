import type { Metadata, Viewport } from 'next';
import './globals.css';
import { APP_NAME } from '@/lib/app';
import { DESCRIPCION, URL_SITIO, metadatos } from '@/lib/seo';
import { PromoGrande } from '@/components/Promo';
import { SoloWeb } from '@/components/Web';

export const metadata: Metadata = {
  ...metadatos({ titulo: APP_NAME, descripcion: DESCRIPCION, ruta: '/' }),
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
    <html lang="es-AR">
      <body className="min-h-dvh antialiased">
        {children}
        <PromoGrande />
        <SoloWeb />
      </body>
    </html>
  );
}
