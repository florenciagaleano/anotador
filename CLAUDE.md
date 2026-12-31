# Anotador

Anotador de Truco y Generala para Android. ID `ar.anotador.app` (no se cambia nunca), nombre bajo el ícono "Anotador" (AN-01, en `taller`).
Brain, pendientes y decisiones viven en el repo hermano `../taller` (`brain/anotador/`, `brain/pendientes/anotador.md`).

## Antes de empezar
Leé el estado de las apps (sitios publicados, Netlify, Google Play, firma y qué falta). Puede que lo que vas a proponer ya exista:
```bash
gh api repos/florenciagaleano/taller/contents/brain/apps.md -H "Accept: application/vnd.github.raw"
```
Si cambiás algo de eso, actualizá `brain/apps.md` en `taller`.

## Stack (taller/brain/decisiones/0003)
- Next.js estático (`output: 'export'` → `out/`) + TypeScript + Tailwind 4 + Vitest.
- Empaquetado Android con Capacitor; anuncios con `@capacitor-community/admob`.
- **Sin backend.** Nada sale del teléfono salvo lo que manda el SDK de anuncios. Si eso cambia, hay que actualizar `/privacidad` y el formulario de seguridad de datos.

## Estructura
- `src/lib/truco.ts`, `src/lib/generala.ts` — reglas puras, sin React. Todo cambio de reglas va con test.
- `src/lib/` — persistencia y anuncios. `anuncios-config.ts`: reglas puras (frecuencia del grande, `elegirFuente`). `promos.ts`: catálogo de anuncios propios ("Nuestras apps"; una app nunca se promociona a sí misma).
- Sin IDs reales de AdMob se muestran solo los anuncios propios; con IDs reales, AdMob primero y el propio de respaldo.
- `src/app/` — pantallas. Mobile-first, botones grandes, español rioplatense.

## Web (https://anotador-truco-generala.netlify.app)
- El mismo código genera la web y la app. Variantes de Tailwind en `globals.css`: `ancho:` (tablet y compu), `compu:` (panel al costado) y `mouse:`. Sin variante = celu: no lo cambies al tocar la compu.
- `src/lib/web.ts`: instalar y uso sin conexión. **Solo web:** dentro de la app de Android no se activa (`web.test.ts`).
- `npm run build` termina con `scripts/generar-sw.mjs`, que arma `out/sw.js` desde `scripts/sw-plantilla.js`.
- `src/lib/seo.ts`: título, descripción, URL canónica e imagen para compartir. `/privacidad/` no cambia de dirección: es la que revisa Google.
- Guías (`/como-anotar-truco/`, `/reglas-generala/`, `/planilla-generala/`): usan `components/Guia.tsx`. Los puntajes de Generala salen de `src/lib/generala.ts`. Página nueva: sumala a `RUTAS`.
- Portada: `src/components/portada/` + `src/lib/portada.ts`. **Solo navegador:** con la variante `web:`. En la app (Android o instalada) el inicio es el de siempre: sin variante `web:`, un cambio en `page.tsx` cambia la app.
- `src/lib/teclado.ts`: atajos de teclado, puros y con tests.

## Comandos
- `npm run typecheck && npm test && npm run build` antes de cada commit.
- `npm run pantallas` (después del build) — abre cada pantalla en 13 tamaños, de celu de 320 px a monitor de 2560 px. Falla si algo se desliza de costado, queda tapado, atrás de los botones de Android, muy chico o con poco contraste, o si la portada en compu parece la del celu. Capturas en `capturas/index.html`.
- Si cambia algo que se ve: corré `pantallas`, **mirá** las capturas de celu y de compu, y mostráselas a Flor antes de mergear. Pantalla nueva: sumala a `pantallas/anotador.spec.ts`. No aflojes un control para que pase.
- `npm run check:tests` — falla si hay `.skip/.only/.todo`.
- `node --test .claude/hooks/guard.test.mjs` — tests de la guardia.

## Reglas
- **No activar ningún tipo de monetización sin avisar antes que puede hacer pública la dirección de la titular de la cuenta.**
- Nunca commit ni push a `main`: rama + PR, que aprueba y mergea Flor.
- **Nunca IDs reales de AdMob en el repo.** Solo los IDs de prueba oficiales de Google. Los reales se inyectan al compilar (ver `taller/brain/anotador/publicar.md`).
- Nunca keystores, `key.properties`, `.env*` ni `google-services.json` en el repo (están en `.gitignore`).
- `.claude/` se edita en `taller` y se copia con `npm run sync -- ../anotador`.

## Android
- `android/` no está en el repo: lo genera el workflow `Android` (`npx cap add android` + `scripts/android-config.ts`) y sube el APK debug y el .aab como artifact.
- Ícono: `assets/` (ver `assets/README.md`), lo aplica `capacitor-assets` en el workflow.
- Capacitor 9 pide Node 24, JDK 21 y SDK 37 para compilar local (ver AN-08 en taller).
