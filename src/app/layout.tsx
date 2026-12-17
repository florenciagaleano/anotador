import type { Metadata, Viewport } from 'next';
import './globals.css';
import { APP_NAME } from '@/lib/app';

export const metadata: Metadata = {
  title: APP_NAME,
  description: 'Anotador de Truco y Generala para la mesa.',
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
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
