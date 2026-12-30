import Link from 'next/link';
import { Grupo } from '@/components/Palitos';
import { CATEGORIAS, NOMBRE_CATEGORIA, total } from '@/lib/generala';
import { planillaDeEjemplo } from './ejemplo';

const ANCHO = 'mx-auto max-w-[78rem] px-6 py-14 compu:py-24';
const TITULO = 'font-titulo text-balance text-3xl font-extrabold leading-[1.08] tracking-tight compu:text-5xl';
const BOTON = 'inline-flex min-h-14 items-center justify-center rounded-2xl px-7 text-xl font-bold active:scale-[0.98]';

/** Secciones de la portada debajo de la primera pantalla. Solo web: la página las envuelve en `hidden web:block`. */
export function Secciones() {
  return (
    <>
      <Generala />
      <Franja />
      <Ventajas />
      <Reglas />
      <Cierre />
    </>
  );
}

function Generala() {
  const s = planillaDeEjemplo();
  return (
    <section aria-labelledby="suma-sola" className="bg-sky-300 text-slate-900">
      <div className={`${ANCHO} grid gap-10 compu:grid-cols-[1.1fr_1fr] compu:items-center compu:gap-20`}>
        <div className="compu:order-last">
          <h2 id="suma-sola" className={TITULO}>La Generala suma sola</h2>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed compu:text-xl">
            Tocás la casilla, elegís el puntaje y el total se actualiza. Cada juego ya viene con su valor, armado o servido. Y si le erraste, deshacés.
          </p>
          <Link href="/generala/" className={`${BOTON} mt-7 bg-[#0f3d2e] text-[#f8f5ec] mouse:hover:bg-[#0a2b20]`}>
            Abrir la planilla →
          </Link>
        </div>
        <div className="rounded-3xl bg-[#0f3d2e] p-3 pt-4 text-[#f8f5ec] shadow-2xl ancho:p-6">
          <table className="w-full table-fixed border-collapse text-center">
            <caption className="sr-only">Ejemplo de planilla de Generala a mitad de partida</caption>
            <thead>
              <tr>
                <td className="w-20 ancho:w-28" />
                {s.jugadores.map((j) => <th key={j} scope="col" className="pb-2 text-base font-bold ancho:text-lg">{j}</th>)}
              </tr>
            </thead>
            <tbody>
              {CATEGORIAS.map((c) => (
                <tr key={c} className="border-t border-white/15">
                  <th scope="row" className="text-left text-base font-semibold ancho:text-lg">{NOMBRE_CATEGORIA[c]}</th>
                  {s.planilla.map((f, j) => {
                    const v = f[c];
                    return (
                      <td key={j} className="p-0.5">
                        <span className={`flex h-8 items-center justify-center rounded-lg text-lg font-semibold tabular-nums ${v === null ? 'bg-white/10' : ''}`}>
                          {v === 0 ? <><span aria-hidden="true">✕</span><span className="sr-only">tachada</span></> : v}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="border-t-2 border-white/50">
                <th scope="row" className="pt-2 text-left text-lg font-bold">Total</th>
                {s.planilla.map((f, j) => <td key={j} className="pt-2 text-2xl font-bold tabular-nums text-amber-300">{total(f)}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** Acá va la foto de la mesa cuando esté: de fondo, con la frase encima. */
function Franja() {
  return (
    <section aria-labelledby="cantar" className="overflow-hidden bg-[#0a2b20]">
      <div className="mx-auto flex max-w-[78rem] flex-col gap-10 px-6 py-20 compu:flex-row compu:items-center compu:justify-between compu:py-32">
        <h2 id="cantar" className="max-w-[44rem] text-balance font-titulo text-[2.25rem] font-extrabold leading-[1.04] tracking-tight compu:text-[4rem]">
          Vos cantá. <span className="block text-amber-300">Los puntos los anota el Anotador.</span>
        </h2>
        <div aria-hidden="true" className="flex gap-3 text-amber-300 [--palito:4.5rem] compu:-rotate-6 compu:gap-5 compu:[--palito:7rem]">
          <Grupo n={5} apilado />
          <Grupo n={5} apilado />
          <span className="text-sky-300"><Grupo n={3} apilado /></span>
        </div>
      </div>
    </section>
  );
}

const VENTAJAS = [
  ['Gratis', 'El Truco, la Generala y las planillas. Se mantiene con anuncios, nunca durante la partida.'],
  ['Sin cuenta', 'Entrás y empezás a anotar. No te pedimos mail ni teléfono.'],
  ['Anda sin conexión', 'Después de la primera visita, funciona aunque te quedes sin señal.'],
  ['La partida queda guardada', 'Cerrás, volvés y sigue donde la dejaste, en ese mismo dispositivo.'],
] as const;

function Ventajas() {
  return (
    <section aria-labelledby="ventajas">
      <div className={`${ANCHO} grid gap-10 compu:grid-cols-[1fr_1.6fr] compu:gap-16`}>
        <h2 id="ventajas" className={TITULO}>Abrís y ya estás anotando</h2>
        <dl className="grid gap-x-12 gap-y-8 ancho:grid-cols-2 compu:gap-y-12">
          {VENTAJAS.map(([t, d]) => (
            <div key={t} className="border-t-2 border-amber-300 pt-4">
              <dt className="text-2xl font-bold leading-tight">{t}</dt>
              <dd className="mt-2 text-lg leading-relaxed opacity-90">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const PREGUNTAS = [
  { href: '/como-anotar-truco/', pregunta: '¿Cuánto vale un real envido no querido?', guia: 'Puntos del Truco', color: 'bg-amber-300 mouse:hover:bg-amber-200' },
  { href: '/reglas-generala/', pregunta: '¿Cuánto vale una generala servida?', guia: 'Reglas de la Generala', color: 'bg-sky-300 mouse:hover:bg-sky-200' },
  { href: '/planilla-generala/', pregunta: '¿Preferís papel?', guia: 'Planilla para imprimir', color: 'bg-white mouse:hover:bg-slate-50' },
] as const;

function Reglas() {
  return (
    <section id="reglas" aria-labelledby="reglas-titulo" className="scroll-mt-16 bg-[#f8f5ec] text-[#0f3d2e]">
      <div className={ANCHO}>
        <h2 id="reglas-titulo" className={TITULO}>Para cortar la discusión</h2>
        <p className="mt-4 max-w-[42rem] text-lg leading-relaxed compu:text-xl">Las reglas y los puntajes más comunes, a mano y en criollo.</p>
        <ul className="mt-8 grid gap-4 compu:mt-12 compu:grid-cols-3 compu:gap-6">
          {PREGUNTAS.map(({ href, pregunta, guia, color }) => (
            <li key={href}>
              <Link href={href} className={`flex h-full flex-col justify-between gap-8 rounded-3xl p-6 text-slate-900 shadow-md compu:min-h-60 compu:p-8 ${color}`}>
                <span className="text-balance text-2xl font-bold leading-tight compu:text-[1.75rem]">{pregunta}</span>
                <span className="text-lg font-semibold underline underline-offset-4">{guia} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cierre() {
  return (
    <section aria-labelledby="cierre" className="text-center">
      <div className="mx-auto max-w-[78rem] px-6 pb-10 pt-14 compu:pb-14 compu:pt-24">
        <h2 id="cierre" className={TITULO}>¿Quién reparte?</h2>
        <p className="mt-4 text-lg compu:text-xl">Elegí el juego y empezá. Gratis y sin cuenta.</p>
        <div className="mx-auto mt-8 grid max-w-[36rem] gap-4 ancho:grid-cols-2">
          <Link href="/truco/" className={`${BOTON} min-h-16 bg-amber-300 text-slate-900 mouse:hover:bg-amber-200`}>Anotar Truco</Link>
          <Link href="/generala/" className={`${BOTON} min-h-16 bg-sky-300 text-slate-900 mouse:hover:bg-sky-200`}>Anotar Generala</Link>
        </div>
      </div>
    </section>
  );
}
