import Link from 'next/link';

export function Encabezado({ titulo, children }: { titulo?: string; children?: React.ReactNode }) {
  return (
    <header className="print:hidden flex items-center justify-between gap-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2 ancho:grid ancho:grid-cols-[1fr_auto_1fr] ancho:px-6 ancho:pb-3">
      <Link href="/" className="rounded-xl px-3 py-2 text-lg font-semibold active:bg-white/10 ancho:justify-self-start mouse:hover:bg-white/10" aria-label="Volver al inicio">
        ← Inicio
      </Link>
      {titulo && <h1 className="text-xl font-bold ancho:text-2xl">{titulo}</h1>}
      <div className="flex gap-1 ancho:justify-self-end">{children}</div>
    </header>
  );
}
