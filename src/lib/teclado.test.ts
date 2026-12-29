import { describe, expect, it } from 'vitest';
import { CATEGORIAS, crearGenerala, tachar } from './generala';
import { esDeshacer, moverEnPlanilla, sumaDeTruco, type Tecla } from './teclado';

const t = (key: string, extra: Partial<Tecla> = {}): Tecla => ({ key, shiftKey: false, ctrlKey: false, metaKey: false, altKey: false, repeat: false, ...extra });

describe('teclado en Truco', () => {
  it('las flechas suman 1 al equipo de ese lado y con Shift suman 3', () => {
    expect(sumaDeTruco(t('ArrowLeft'))).toEqual({ equipo: 0, puntos: 1 });
    expect(sumaDeTruco(t('ArrowRight'))).toEqual({ equipo: 1, puntos: 1 });
    expect(sumaDeTruco(t('ArrowRight', { shiftKey: true }))).toEqual({ equipo: 1, puntos: 3 });
  });
  it('no suma con la tecla apretada, con otras teclas ni con atajos del navegador (Alt+←)', () => {
    expect(sumaDeTruco(t('ArrowLeft', { repeat: true }))).toBeNull();
    expect(sumaDeTruco(t('ArrowUp'))).toBeNull();
    expect(sumaDeTruco(t('ArrowLeft', { altKey: true }))).toBeNull();
    expect(sumaDeTruco(t('ArrowLeft', { ctrlKey: true }))).toBeNull();
  });
  it('Ctrl+Z y Cmd+Z deshacen; Z sola no', () => {
    expect(esDeshacer(t('z', { ctrlKey: true }))).toBe(true);
    expect(esDeshacer(t('z', { metaKey: true }))).toBe(true);
    expect(esDeshacer(t('z'))).toBe(false);
    expect(esDeshacer(t('Z', { ctrlKey: true, shiftKey: true }))).toBe(false);
  });
});

describe('flechas en la planilla', () => {
  const s = crearGenerala({ jugadores: ['A', 'B', 'C'] });
  it('sin casilla de partida va a la primera vacía', () => {
    expect(moverEnPlanilla(s.planilla, null, 'ArrowDown')).toEqual({ j: 0, c: '1' });
    expect(moverEnPlanilla(tachar(s, 0, '1').planilla, null, 'ArrowDown')).toEqual({ j: 0, c: '2' });
  });
  it('se mueve en las cuatro direcciones y no se sale de la planilla', () => {
    expect(moverEnPlanilla(s.planilla, { j: 1, c: '2' }, 'ArrowLeft')).toEqual({ j: 0, c: '2' });
    expect(moverEnPlanilla(s.planilla, { j: 1, c: '2' }, 'ArrowRight')).toEqual({ j: 2, c: '2' });
    expect(moverEnPlanilla(s.planilla, { j: 1, c: '2' }, 'ArrowUp')).toEqual({ j: 1, c: '1' });
    expect(moverEnPlanilla(s.planilla, { j: 1, c: '6' }, 'ArrowDown')).toEqual({ j: 1, c: 'escalera' });
    expect(moverEnPlanilla(s.planilla, { j: 0, c: '1' }, 'ArrowUp')).toBeNull();
    expect(moverEnPlanilla(s.planilla, { j: 2, c: '1' }, 'ArrowRight')).toBeNull();
    expect(moverEnPlanilla(s.planilla, { j: 0, c: '1' }, 'Enter')).toBeNull();
  });
  it('saltea las anotadas', () => {
    expect(moverEnPlanilla(tachar(s, 1, '3').planilla, { j: 0, c: '3' }, 'ArrowRight')).toEqual({ j: 2, c: '3' });
  });
  it('si la fila está completa, va a la vacía más cercana del otro lado', () => {
    const p = tachar(tachar(s, 1, '3'), 2, '3').planilla;
    expect(moverEnPlanilla(p, { j: 0, c: '3' }, 'ArrowRight')).toEqual({ j: 1, c: '2' });
  });
  it('planilla completa: no hay adónde ir', () => {
    const llena = s.planilla.map((f) => ({ ...f, ...Object.fromEntries(CATEGORIAS.map((c) => [c, 0])) }));
    expect(moverEnPlanilla(llena, null, 'ArrowDown')).toBeNull();
  });
});
