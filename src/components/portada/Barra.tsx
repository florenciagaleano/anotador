import Link from 'next/link';

const LINK = 'inline-flex min-h-11 items-center rounded-xl px-3 font-semibold underline-offset-4 mouse:hover:underline';

/** Barra de arriba de la portada: solo web. */
export function Barra() {
  return (
    <header className="sticky top-0 z-20 hidden border-b border-white/10 bg-[#0a2b20]/80 backdrop-blur-md web:block">
      <div className="mx-auto flex max-w-[78rem] items-center justify-between gap-4 px-6 py-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-3">
          <img src="/iconos/anotador-marca.webp" alt="" width={400} height={207} className="h-9 w-auto ancho:h-10" />
          <span className="text-xl font-bold">Anotador</span>
        </div>
        <nav aria-label="Secciones" className="-mr-3 flex">
          <Link href="/truco/" className={`${LINK} web:hidden web:ancho:inline-flex`}>Truco</Link>
          <Link href="/generala/" className={`${LINK} web:hidden web:ancho:inline-flex`}>Generala</Link>
          <a href="#reglas" className={LINK}>Reglas</a>
        </nav>
      </div>
    </header>
  );
}
