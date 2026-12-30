import Link from 'next/link';
import { APP_NAME } from '@/lib/app';
import { Banner, OpcionesPrivacidad } from '@/components/Banner';
import { Instalar } from '@/components/Web';
import { Barra } from '@/components/portada/Barra';
import { Prueba } from '@/components/portada/Prueba';
import { archivo } from '@/components/portada/fuente';

// Sin variante = la app (Android o instalada), que sigue como siempre. `web:` = la portada del navegador.
export default function Home() {
  return (
    <div className={archivo.variable}>
    <Barra />
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 p-6 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] ancho:max-w-4xl ancho:justify-center web:min-h-0 web:max-w-[78rem] web:justify-start web:pt-6">
      {/* lazy: en el celu está oculto y no se descarga. */}
      <img src="/iconos/anotador-marca.webp" alt="" width={400} height={207} loading="lazy" className="mx-auto hidden h-24 w-auto ancho:block web:hidden" />
      <div className="contents web:grid web:gap-10 web:compu:grid-cols-[1.15fr_1fr] web:compu:items-center web:compu:gap-16 web:compu:py-6">
      <div className="contents web:flex web:flex-col web:gap-6 web:compu:gap-8">
      <header className="text-center web:text-left">
        <h1 className="text-3xl font-bold leading-tight ancho:text-5xl web:text-balance web:font-titulo web:text-[2.25rem] web:font-extrabold web:leading-[1.04] web:tracking-tight web:ancho:text-[3.25rem] web:compu:text-[3.75rem]">{APP_NAME}</h1>
        <p className="mt-1 text-lg opacity-80 ancho:mt-2 ancho:text-xl web:mt-3 web:opacity-90 web:compu:mt-5 web:compu:text-2xl">Los puntos de la mesa, sin papel ni birome.</p>
      </header>
      <nav className="flex flex-col gap-4 ancho:mt-4 ancho:grid ancho:grid-cols-2 ancho:gap-6 web:ancho:mt-0 web:ancho:gap-4">
        <Link href="/truco/" className="rounded-3xl bg-amber-300 p-6 text-slate-900 shadow-lg active:scale-[0.98] ancho:p-9 web:ancho:p-6 mouse:hover:bg-amber-200">
          <span className="block text-3xl font-bold ancho:text-4xl web:font-titulo web:font-extrabold">Truco</span>
          <span className="text-lg web:mt-1 web:block web:leading-snug">A 15 o a 30, con palitos, malas y buenas.</span>
        </Link>
        <Link href="/generala/" className="rounded-3xl bg-sky-300 p-6 text-slate-900 shadow-lg active:scale-[0.98] ancho:p-9 web:ancho:p-6 mouse:hover:bg-sky-200">
          <span className="block text-3xl font-bold ancho:text-4xl web:font-titulo web:font-extrabold">Generala</span>
          <span className="text-lg web:mt-1 web:block web:leading-snug">Planilla para 2 a 6 jugadores.</span>
        </Link>
      </nav>
      <p className="hidden text-lg web:block">Gratis, sin cuenta y anda sin conexión.</p>
      </div>
      <div className="hidden web:block web:ancho:mx-auto web:ancho:w-full web:ancho:max-w-[30rem]"><Prueba /></div>
      </div>
      <section aria-labelledby="guias" className="text-center">
        <h2 id="guias" className="text-lg font-semibold">Reglas y planillas</h2>
        <ul className="mt-1 flex flex-col ancho:flex-row ancho:justify-center ancho:gap-6">
          <li><Link href="/como-anotar-truco/" className="inline-block py-2 underline">Puntos del Truco</Link></li>
          <li><Link href="/reglas-generala/" className="inline-block py-2 underline">Reglas de la Generala</Link></li>
          <li><Link href="/planilla-generala/" className="inline-block py-2 underline">Planilla para imprimir</Link></li>
        </ul>
      </section>
      <p className="mt-auto pt-8 ancho:mt-0 text-center text-sm opacity-70">
        Tus partidas quedan guardadas solo en este dispositivo.{' '}
        <Link href="/privacidad/" className="underline">Privacidad</Link>
        <Instalar />
      </p>
      <p className="text-center text-sm opacity-70">
        <OpcionesPrivacidad />
      </p>
      {/* Banner (AdMob o anuncio propio) solo acá, lejos de los botones de juego (AdMob: clics accidentales). */}
      <div className="h-6" />
      <Banner />
    </main>
    </div>
  );
}
