import Link from 'next/link';

export function Encabezado({ titulo, children }: { titulo: string; children?: React.ReactNode }) {
  return (
    <header className="flex items-center justify-between gap-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2">
      <Link href="/" className="rounded-xl px-3 py-2 text-lg font-semibold active:bg-white/10" aria-label="Volver al inicio">
        ← Inicio
      </Link>
      <h1 className="text-xl font-bold">{titulo}</h1>
      <div className="flex gap-1">{children}</div>
    </header>
  );
}
