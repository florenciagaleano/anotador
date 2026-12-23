import type { Metadata } from 'next';
import { metadatos } from '@/lib/seo';
import { GeneralaApp } from './GeneralaApp';

export const metadata: Metadata = metadatos({
  titulo: 'Anotador de Generala online: planilla que suma sola',
  descripcion: 'Planilla de Generala que suma sola, desde el celu o la compu: escalera, full, póker, generala y doble. Gratis y sin cuenta.',
  ruta: '/generala/',
});

export default function Page() {
  return <GeneralaApp />;
}
