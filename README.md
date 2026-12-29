<p align="center">
  <img src="docs/portada.png" alt="Anotador de Truco y Generala" width="720">
</p>

<h1 align="center">Anotador de Truco y Generala</h1>

<p align="center">Los puntos de la mesa, sin papel ni birome.</p>

<p align="center">
  <a href="https://github.com/florenciagaleano/anotador/actions/workflows/ci.yml"><img src="https://github.com/florenciagaleano/anotador/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="https://github.com/florenciagaleano/anotador/actions/workflows/android.yml"><img src="https://github.com/florenciagaleano/anotador/actions/workflows/android.yml/badge.svg?branch=main" alt="Android"></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Capacitor-9-119EFF?logo=capacitor&logoColor=white" alt="Capacitor 9">
</p>

<p align="center">
  <a href="https://anotador-truco-generala.netlify.app"><b>🌐 Probar en la web</b></a> &nbsp;·&nbsp;
  <a href="https://github.com/florenciagaleano/anotador/releases/latest"><b>📲 Descargar el APK para Android</b></a><br>
  <sub>Próximamente en Google Play</sub>
</p>

> **In English:** an offline Android scorekeeper for Truco and Generala, two classic Argentine games. Built with Next.js, TypeScript and Capacitor. The game rules are pure, unit-tested functions, and there is no backend: games are stored on the device.

## Capturas

| Truco | Revancha | Generala | Anotar |
|:---:|:---:|:---:|:---:|
| <img src="docs/capturas/1-truco.png" alt="Partida de Truco a 30 con palitos, malas y buenas" width="190"> | <img src="docs/capturas/2-revancha.png" alt="Aviso del equipo ganador con botón de revancha" width="190"> | <img src="docs/capturas/3-planilla.png" alt="Planilla de Generala con cuatro jugadores y totales" width="190"> | <img src="docs/capturas/4-valores.png" alt="Opciones para anotar un full: armado, servido o tachar" width="190"> |

## Qué hace

**Truco**
- Partidas a 15 o a 30, con malas y buenas.
- Puntos en palitos, como en la servilleta.
- Deshacer y revancha con un toque.

**Generala**
- Planilla para 2 a 6 jugadores, con los totales calculados.
- Valores armados y servidos, casillas tachadas y generala doble.
- Reglas configurables: si la generala servida gana y cuándo se puede anotar la doble.

La partida en curso queda guardada en el teléfono, así que podés cerrar la app y seguir después. No hay que registrarse.

## Instalar el APK

1. Entrá a [la última versión](https://github.com/florenciagaleano/anotador/releases/latest) desde un teléfono Android y bajá el archivo `.apk`.
2. Abrilo y, si Android lo pide, permití instalar apps de esa fuente.

Es una versión de prueba. Cuando la app esté en Google Play, puede que tengas que desinstalar esta antes de instalar la de la tienda.

## Cómo está hecha

- **Reglas separadas de la interfaz.** [`truco.ts`](src/lib/truco.ts) y [`generala.ts`](src/lib/generala.ts) son funciones puras, sin React ni almacenamiento. Cada jugada devuelve un estado nuevo y guarda el anterior, y con eso funciona "deshacer".
- **Sin backend.** Las partidas se guardan en el dispositivo. Al abrir la app, [`storage.ts`](src/lib/storage.ts) valida lo guardado y lo descarta si está roto.
- **Una web empaquetada como app.** Next.js genera archivos estáticos: Netlify los publica como [web](https://anotador-truco-generala.netlify.app) y Capacitor los lleva a Android.
- **Compilación automática.** GitHub Actions corre tipos, tests, auditoría de dependencias y build. Otro workflow genera el APK de prueba y el `.aab` para Google Play.
- **Secretos fuera del código.** Las claves de firma y los IDs reales de anuncios se cargan como secrets de GitHub y no se usan en los pull requests.

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Capacitor 9 · Vitest · GitHub Actions · Netlify

## Correr en local

Necesitás Node.js 24, la misma versión que usa el CI.

```bash
git clone https://github.com/florenciagaleano/anotador.git
cd anotador
npm ci
npm run dev        # http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `npm test` | Corre los tests |
| `npm run typecheck` | Revisa los tipos |
| `npm run build` | Genera la web estática en `out/` |

La carpeta `android/` no está en el repo: la genera el workflow [`android.yml`](.github/workflows/android.yml).

## Mis otras apps

- [**Garpa Amigo**](https://github.com/florenciagaleano/garpa-amigo): dividí los gastos de un viaje, una salida o la casa. [Probala en la web](https://garpa-amigo.netlify.app).
- [**Fulpago**](https://github.com/florenciagaleano/futbol5): armá equipos parejos para el partido y dividí la cancha.

---

Hecho por [Flor Galeano](https://github.com/florenciagaleano). Todos los derechos reservados.
