import Link from 'next/link';
import { APP_NAME } from '@/lib/app';
import { Banner, OpcionesPrivacidad } from '@/components/Banner';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 p-6 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <header className="text-center">
        <h1 className="text-3xl font-bold leading-tight">{APP_NAME}</h1>
        <p className="mt-1 text-lg opacity-80">Los puntos de la mesa, sin papel ni birome.</p>
      </header>
      <nav className="flex flex-col gap-4">
        <Link href="/truco/" className="rounded-3xl bg-amber-300 p-6 text-slate-900 shadow-lg active:scale-[0.98]">
          <span className="block text-3xl font-bold">Truco</span>
          <span className="text-lg">A 15 o a 30, con palitos, malas y buenas.</span>
        </Link>
        <Link href="/generala/" className="rounded-3xl bg-sky-300 p-6 text-slate-900 shadow-lg active:scale-[0.98]">
          <span className="block text-3xl font-bold">Generala</span>
          <span className="text-lg">Planilla para 2 a 6 jugadores.</span>
        </Link>
      </nav>
      <p className="mt-auto pt-8 text-center text-sm opacity-70">
        Tus partidas quedan guardadas solo en este teléfono.{' '}
        <Link href="/privacidad/" className="underline">Privacidad</Link>
      </p>
      <p className="text-center text-sm opacity-70">
        <OpcionesPrivacidad />
      </p>
      {/* Banner (AdMob o anuncio propio) solo acá, lejos de los botones de juego (AdMob: clics accidentales). */}
      <div className="h-6" />
      <Banner />
    </main>
  );
}
