import type { Metadata } from 'next';
import Link from 'next/link';
import { BotonJuego, Guia } from '@/components/Guia';
import { Imprimir } from '@/components/Imprimir';
import { BASE, BONO_SERVIDA, CATEGORIAS, MAX_JUGADORES, NOMBRE_CATEGORIA, PUNTOS_DOBLE, PUNTOS_GENERALA, type Categoria } from '@/lib/generala';
import { metadatos } from '@/lib/seo';

export const metadata: Metadata = metadatos({
  titulo: 'Planilla de Generala para imprimir, gratis',
  descripcion: 'Planilla de Generala en blanco para 6 jugadores, con el puntaje de cada juego. Imprimila o guardala en PDF, gratis.',
  ruta: '/planilla-generala/',
});

function puntaje(c: Categoria): string {
  if (c === 'escalera' || c === 'full' || c === 'poker') return `${BASE[c]} / ${BASE[c] + BONO_SERVIDA}`;
  if (c === 'generala') return `${PUNTOS_GENERALA} / ${PUNTOS_GENERALA + BONO_SERVIDA}`;
  return c === 'doble' ? String(PUNTOS_DOBLE) : '';
}

export default function Page() {
  const jugadores = Array.from({ length: MAX_JUGADORES }, (_, i) => i);
  return (
    <Guia titulo="Planilla de Generala para imprimir">
      <div className="space-y-4 print:hidden">
        <p>Una planilla en blanco para {MAX_JUGADORES} jugadores, en una hoja A4. Donde hay dos valores, el primero es armado y el segundo, servido.</p>
        <Imprimir />
      </div>
      <table className="w-full table-fixed border-collapse bg-white text-black">
        <caption className="sr-only">Planilla de Generala en blanco</caption>
        <thead>
          <tr>
            <th scope="col" className="w-28 border border-black p-2 text-left text-base print:w-40">Jugador</th>
            {jugadores.map((j) => <td key={j} className="h-12 border border-black" />)}
          </tr>
        </thead>
        <tbody>
          {CATEGORIAS.map((c) => (
            <tr key={c}>
              <th scope="row" className="h-12 border border-black px-2 text-left text-base leading-tight print:h-14">
                {NOMBRE_CATEGORIA[c]}
                <span className="block text-xs font-normal">{puntaje(c)}</span>
              </th>
              {jugadores.map((j) => <td key={j} className="border border-black" />)}
            </tr>
          ))}
          <tr>
            <th scope="row" className="h-12 border-2 border-black px-2 text-left text-base print:h-14">Total</th>
            {jugadores.map((j) => <td key={j} className="border-2 border-black" />)}
          </tr>
        </tbody>
      </table>
      <div className="space-y-4 print:hidden">
        <p>
          ¿Dudas con algún juego? Mirá las <Link href="/reglas-generala/" className="underline">reglas de la Generala</Link>. Y si no tenés birome a mano,
          la planilla del anotador suma sola:
        </p>
        <BotonJuego href="/generala/">Anotar desde acá</BotonJuego>
      </div>
    </Guia>
  );
}
