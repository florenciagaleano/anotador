import type { Metadata } from 'next';
import Link from 'next/link';
import { BotonJuego, Guia, Subtitulo, Tabla } from '@/components/Guia';
import { metadatos } from '@/lib/seo';

export const metadata: Metadata = metadatos({
  titulo: 'Cómo se anotan los puntos del Truco: envido, truco y flor',
  descripcion: 'Cuánto vale cada canto del Truco argentino, querido y no querido, qué son las malas y las buenas y cómo se anota con palitos.',
  ruta: '/como-anotar-truco/',
});

export default function Page() {
  return (
    <Guia titulo="Cómo se anotan los puntos del Truco">
      <p>
        Estos son los valores más comunes del Truco argentino. Hay variantes según la mesa: pónganse de acuerdo antes de empezar, sobre todo con la
        falta envido y la flor.
      </p>
      <BotonJuego href="/truco/">Abrir el anotador de Truco</BotonJuego>

      <Subtitulo>Truco, retruco y vale cuatro</Subtitulo>
      <Tabla
        titulo="Puntos del truco"
        columnas={['Canto', 'Querido', 'No querido']}
        filas={[['Truco', 2, 1], ['Retruco', 3, 2], ['Vale cuatro', 4, 3]]}
      />
      <p>Querido, los puntos son para quien gana la mano. No querido, para quien cantó. Si nadie canta truco, ganar la mano vale 1 punto.</p>

      <Subtitulo>Envido</Subtitulo>
      <Tabla
        titulo="Puntos del envido"
        columnas={['Canto', 'Querido', 'No querido']}
        filas={[
          ['Envido', 2, 1],
          ['Real envido', 3, 1],
          ['Envido, envido', 4, 2],
          ['Envido, real envido', 5, 2],
          ['Envido, envido, real envido', 7, 4],
        ]}
      />
      <p>
        <strong>Falta envido:</strong> lo más común es que valga los puntos que le faltan para ganar la partida al equipo que va primero. Si van 22 a
        18 en una partida a 30, vale 8.
      </p>

      <Subtitulo>Cómo se cuenta el envido</Subtitulo>
      <ul className="list-disc space-y-1 pl-6">
        <li>Con dos cartas del mismo palo, sumá sus números más 20. Un 7 y un 6 de espada son 33, el máximo.</li>
        <li>El 10, el 11 y el 12 valen 0. Un 12 y un 5 del mismo palo son 25.</li>
        <li>Con tres palos distintos, vale la carta más alta.</li>
        <li>Si hay empate, gana el que es mano.</li>
      </ul>

      <Subtitulo>Flor</Subtitulo>
      <p>
        Hay flor cuando las tres cartas son del mismo palo. Vale 3 puntos y anula el envido. Muchas mesas juegan sin flor, y los valores de la
        contraflor cambian de una mesa a otra.
      </p>

      <Subtitulo>Malas y buenas</Subtitulo>
      <p>
        En una partida a 30, los primeros 15 puntos son las malas y los otros 15, las buenas. Un equipo con 18 puntos está en &quot;3 buenas&quot;. A 15 no
        hay malas ni buenas.
      </p>

      <Subtitulo>Cómo se anota con palitos</Subtitulo>
      <p>
        Cada punto es un palito. Los primeros cuatro forman un cuadrado y el quinto lo cruza en diagonal, así que cada cuadrado cruzado son 5 puntos y
        tres completan las malas.
      </p>
      <p>
        ¿Juegan a los dados? Mirá también las <Link href="/reglas-generala/" className="underline">reglas de la Generala</Link>.
      </p>
    </Guia>
  );
}
