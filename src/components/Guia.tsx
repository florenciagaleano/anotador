import Link from 'next/link';
import { Encabezado } from './Encabezado';

/** Página de lectura (reglas y guías). Sin anuncios por ahora: ver taller/brain/anotador/plan-web.md. */
export function Guia({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl pb-[max(2rem,env(safe-area-inset-bottom))]">
      <Encabezado />
      <main className="space-y-4 px-5 text-lg leading-relaxed">
        <h1 className="text-3xl font-bold leading-tight ancho:text-4xl">{titulo}</h1>
        {children}
      </main>
    </div>
  );
}

export function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h2 className="pt-4 text-2xl font-bold">{children}</h2>;
}

export function Tabla({ titulo, columnas, filas }: { titulo: string; columnas: string[]; filas: Array<Array<string | number>> }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{titulo}</caption>
      <thead>
        <tr>{columnas.map((c) => <th key={c} scope="col" className="border-b-2 border-white/40 py-2 pr-3 align-bottom">{c}</th>)}</tr>
      </thead>
      <tbody>
        {filas.map(([nombre, ...resto]) => (
          <tr key={nombre} className="border-b border-white/15">
            <th scope="row" className="py-2 pr-3 font-semibold">{nombre}</th>
            {resto.map((v, i) => <td key={i} className="py-2 pr-3 tabular-nums">{v}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function BotonJuego({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="block rounded-2xl bg-amber-300 px-6 py-4 text-center text-xl font-bold text-slate-900 active:scale-[0.98] mouse:hover:bg-amber-200">
      {children}
    </Link>
  );
}
