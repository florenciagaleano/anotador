import type { Metadata } from 'next';
import { GeneralaApp } from './GeneralaApp';

export const metadata: Metadata = { title: 'Generala' };

export default function Page() {
  return <GeneralaApp />;
}
