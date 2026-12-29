import type { Metadata } from 'next';
import Link from 'next/link';
import { BotonJuego, Guia, Subtitulo, Tabla } from '@/components/Guia';
import { BASE, BONO_SERVIDA, CATEGORIAS, PUNTOS_DOBLE, PUNTOS_GENERALA } from '@/lib/generala';
import { metadatos } from '@/lib/seo';

export const metadata: Metadata = metadatos({
  titulo: 'Reglas de la Generala y puntaje de cada juego',
  descripcion: 'Cómo se juega a la Generala: tiros, escalera, full, póker, generala y doble, cuánto vale cada juego armado o servido y qué es tachar.',
  ruta: '/reglas-generala/',
});

export default function Page() {
  return (
    <Guia titulo="Reglas de la Generala">
      <p>
        Se juega con cinco dados. Por turno, cada jugador anota un juego en su planilla, y gana el que suma más puntos cuando todos completaron la suya.
      </p>
      <BotonJuego href="/generala/">Abrir la planilla que suma sola</BotonJuego>

      <Subtitulo>El turno</Subtitulo>
      <ol className="list-decimal space-y-1 pl-6">
        <li>Tirás los cinco dados.</li>
        <li>Si querés, separás los que te sirven y volvés a tirar los demás. Tenés hasta tres tiros en total.</li>
        <li>Anotás el resultado en una casilla libre. Cada casilla se usa una sola vez.</li>
      </ol>

      <Subtitulo>Cuánto vale cada juego</Subtitulo>
      <Tabla
        titulo="Puntaje de la Generala"
        columnas={['Juego', 'Armado', 'Servido']}
        filas={[
          ['Escalera', BASE.escalera, BASE.escalera + BONO_SERVIDA],
          ['Full', BASE.full, BASE.full + BONO_SERVIDA],
          ['Póker', BASE.poker, BASE.poker + BONO_SERVIDA],
          ['Generala', PUNTOS_GENERALA, `${PUNTOS_GENERALA + BONO_SERVIDA} o gana`],
          ['Doble generala', PUNTOS_DOBLE, PUNTOS_DOBLE],
        ]}
      />
      <p>Es servido si sale en el primer tiro, y armado si usaste el segundo o el tercero.</p>

      <Subtitulo>Qué es cada juego</Subtitulo>
      <ul className="list-disc space-y-1 pl-6">
        <li><strong>Números (1 al 6):</strong> sumás solo los dados de ese número. Tres cuatros son 12 en el 4.</li>
        <li><strong>Escalera:</strong> 1-2-3-4-5 o 2-3-4-5-6. En muchas mesas también vale 3-4-5-6-1.</li>
        <li><strong>Full:</strong> tres dados iguales y otros dos iguales.</li>
        <li><strong>Póker:</strong> cuatro dados iguales.</li>
        <li><strong>Generala:</strong> los cinco dados iguales.</li>
        <li><strong>Doble generala:</strong> una segunda generala, si ya anotaste la primera.</li>
      </ul>

      <Subtitulo>Tachar</Subtitulo>
      <p>
        Si el tiro no te sirve para ninguna casilla libre, o no te conviene, tenés que tachar una: vale 0 y no la podés usar más. La planilla tiene{' '}
        {CATEGORIAS.length} casillas, así que son {CATEGORIAS.length} turnos por jugador.
      </p>

      <Subtitulo>Lo que cambia según la mesa</Subtitulo>
      <ul className="list-disc space-y-1 pl-6">
        <li>En muchas mesas, la generala servida gana la partida en el acto. En otras, suma puntos.</li>
        <li>La generala armada suele valer 50, pero algunos la juegan a 60.</li>
        <li>Hay quienes juegan sin la doble.</li>
      </ul>
      <p>
        En el anotador podés elegir si la servida gana y si la doble necesita la generala anotada. ¿Preferís papel? Usá la{' '}
        <Link href="/planilla-generala/" className="underline">planilla de Generala para imprimir</Link>.
      </p>
    </Guia>
  );
}
