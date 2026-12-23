import type { Metadata } from 'next';
import { metadatos } from '@/lib/seo';
import { TrucoApp } from './TrucoApp';

export const metadata: Metadata = metadatos({
  titulo: 'Anotador de Truco a 15 o a 30',
  descripcion: 'Anotá los puntos del Truco con palitos, malas y buenas, desde el celu o la compu. Gratis y sin cuenta.',
  ruta: '/truco/',
});

export default function Page() {
  return <TrucoApp />;
}
