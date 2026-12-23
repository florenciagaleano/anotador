# Anotador

Anotador de Truco y Generala para Android. ID `ar.anotador.app` (no se cambia nunca), nombre bajo el ícono "Anotador" (AN-01, en `taller`).
Brain, pendientes y decisiones viven en el repo hermano `../taller` (`brain/anotador/`, `brain/pendientes/anotador.md`).

## Antes de empezar
Leé el estado de las apps (sitios publicados, Netlify, Google Play, firma y qué falta). Puede que lo que vas a proponer ya exista:
```bash
gh api repos/florenciagaleano/taller/contents/brain/apps.md -H "Accept: application/vnd.github.raw"
```
Si cambiás algo de eso, actualizá `brain/apps.md` en `taller`.

**Second brain (`../taller`):** al empezar, `git -C ../taller pull --ff-only`. Al terminar, anotá en `../taller/brain/` lo decidido y lo pendiente, y hacé commit, `git pull --rebase` y push en `taller` (ahí sí se puede pushear a `main`; en este repo, nunca). Si `../taller` no existe, clonalo como carpeta hermana.

## Stack (taller/brain/decisiones/0003)
- Next.js estático (`output: 'export'` → `out/`) + TypeScript + Tailwind 4 + Vitest.
- Empaquetado Android con Capacitor; anuncios con `@capacitor-community/admob`.
- **Sin backend.** Nada sale del teléfono salvo lo que manda el SDK de anuncios. Si eso cambia, hay que actualizar `/privacidad` y el formulario de seguridad de datos.

## Estructura
- `src/lib/truco.ts`, `src/lib/generala.ts` — reglas puras, sin React. Todo cambio de reglas va con test.
- `src/lib/` — persistencia y anuncios. `anuncios-config.ts`: reglas puras (frecuencia del grande, `elegirFuente`). `promos.ts`: catálogo de anuncios propios ("Nuestras apps"; una app nunca se promociona a sí misma).
- Sin IDs reales de AdMob se muestran solo los anuncios propios; con IDs reales, AdMob primero y el propio de respaldo.
- `src/app/` — pantallas. Mobile-first, botones grandes, español rioplatense.

## Comandos
- `npm run typecheck && npm test && npm run build` antes de cada commit.
- `npm run check:tests` — falla si hay `.skip/.only/.todo`.
- `node --test .claude/hooks/guard.test.mjs` — tests de la guardia.

## Reglas
- Nunca commit ni push a `main`: rama + PR, que aprueba y mergea Flor.
- **Nunca IDs reales de AdMob en el repo.** Solo los IDs de prueba oficiales de Google. Los reales se inyectan al compilar (ver `taller/brain/anotador/publicar.md`).
- Nunca keystores, `key.properties`, `.env*` ni `google-services.json` en el repo (están en `.gitignore`).
- `.claude/` se edita en `taller` y se copia con `npm run sync -- ../anotador`.

## Android
- `android/` no está en el repo: lo genera el workflow `Android` (`npx cap add android` + `scripts/android-config.ts`) y sube el APK debug y el .aab como artifact.
- Ícono: `assets/` (ver `assets/README.md`), lo aplica `capacitor-assets` en el workflow.
- Capacitor 9 pide Node 24, JDK 21 y SDK 37 para compilar local (ver AN-08 en taller).
