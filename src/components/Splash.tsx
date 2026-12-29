import { DESARROLLADOR } from '@/lib/app';
import { SCRIPT_SPLASH } from '@/lib/splash';
import './splash.css';

/** Pantalla de inicio animada: se anotan los palitos, se tachan y cae el dado. Se va sola (solo CSS). */
export function Splash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_SPLASH }} />
      <div className="splash" aria-hidden="true">
        <div className="splash-dibujo">
          <i className="splash-palito" />
          <i className="splash-palito" />
          <i className="splash-palito" />
          <i className="splash-palito" />
          <i className="splash-tachado" />
          <i className="splash-dado" />
        </div>
        <p className="splash-nombre">Anotador</p>
        {DESARROLLADOR && <p className="splash-autor">por {DESARROLLADOR}</p>}
      </div>
    </>
  );
}
