import { APP_NAME } from '@/lib/app';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-bold">{APP_NAME}</h1>
      <p className="text-lg opacity-80">Truco y Generala, en camino.</p>
    </main>
  );
}
