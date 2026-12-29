import type { Metadata, Viewport } from 'next';
import './globals.css';
import { APP_NAME } from '@/lib/app';
import { PromoGrande } from '@/components/Promo';
import { Splash } from '@/components/Splash';

export const metadata: Metadata = {
  title: APP_NAME,
  description: 'Los puntos del Truco y la Generala, sin papel ni birome.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0f3d2e',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // El script del splash marca <html> antes de que arranque React.
    <html lang="es-AR" suppressHydrationWarning>
      <body className="min-h-dvh antialiased">
        <Splash />
        {children}
        <PromoGrande />
      </body>
    </html>
  );
}
