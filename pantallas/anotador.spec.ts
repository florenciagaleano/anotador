import { expect, test, type Page } from '@playwright/test';
import { MEDIDAS } from './medidas';
import { ponerMedida, revisarEnTodas } from './revisar';

const TOCAR = { exact: true } as const;
const EQUIPO = 'Los del fondo del ba'; // 20 letras: el máximo

async function empezarTruco(page: Page, limite: '15' | '30', veces: number) {
  await page.goto('/truco/');
  await page.getByRole('button', { name: limite, ...TOCAR }).click();
  await page.getByPlaceholder('Nosotros').fill(EQUIPO);
  await page.getByRole('button', { name: 'Empezar', ...TOCAR }).click();
  for (let i = 0; i < veces; i++) await page.getByRole('button', { name: `Sumar tres puntos a ${EQUIPO}`, ...TOCAR }).click();
}

async function empezarGenerala(page: Page, jugadores: number) {
  await page.goto('/generala/');
  for (let i = 2; i < jugadores; i++) await page.getByRole('button', { name: '+ Agregar jugador' }).click();
  await page.getByLabel('Nombre del jugador 1').fill('Maximiliano');
  await page.getByRole('button', { name: 'Empezar', ...TOCAR }).click();
}

const PANTALLAS: { nombre: string; abrir: (p: Page) => Promise<unknown>; portada?: boolean }[] = [
  { nombre: 'inicio', abrir: (p) => p.goto('/'), portada: true },
  // El inicio de la app instalada es otro: se simula la marca que deja Android (ver src/lib/portada.ts) y se espera a que se vaya el splash.
  { nombre: 'inicio-app', abrir: async (p) => { await p.addInitScript('window.androidBridge = {}'); await p.goto('/'); await expect(p.locator('html[data-app]')).toHaveCount(1); await expect(p.locator('.splash')).toBeHidden(); } },
  { nombre: 'truco-nueva', abrir: (p) => p.goto('/truco/') },
  { nombre: 'truco-a-15', abrir: (p) => empezarTruco(p, '15', 4) },
  { nombre: 'truco-a-30', abrir: (p) => empezarTruco(p, '30', 6) },
  { nombre: 'generala-nueva', abrir: (p) => p.goto('/generala/') },
  { nombre: 'generala-2', abrir: (p) => empezarGenerala(p, 2) },
  { nombre: 'generala-6', abrir: (p) => empezarGenerala(p, 6) },
  { nombre: 'guia-truco', abrir: (p) => p.goto('/como-anotar-truco/') },
  { nombre: 'guia-generala', abrir: (p) => p.goto('/reglas-generala/') },
  { nombre: 'planilla', abrir: (p) => p.goto('/planilla-generala/') },
  { nombre: 'privacidad', abrir: (p) => p.goto('/privacidad/') },
];

for (const pantalla of PANTALLAS) {
  test(pantalla.nombre, async ({ page }, info) => {
    await ponerMedida(page, MEDIDAS[0]);
    await pantalla.abrir(page);
    await revisarEnTodas(page, info, pantalla.nombre, pantalla.portada);
  });
}
