import type { Metadata } from 'next';
import { TrucoApp } from './TrucoApp';

export const metadata: Metadata = { title: 'Truco' };

export default function Page() {
  return <TrucoApp />;
}
