'use client';
import { useEffect, useState } from 'react';
import { borrar, cargar, guardar } from '@/lib/storage';

/** Estado de una partida que se guarda solo en el teléfono y sobrevive a cerrar la app. */
export function usePartida<T>(nombre: string, valida: (x: unknown) => x is T) {
  const [partida, setPartida] = useState<T | null>(null);
  const [lista, setLista] = useState(false);

  useEffect(() => {
    setPartida(cargar(nombre, valida));
    setLista(true);
    // `valida` es una función estable del módulo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nombre]);

  useEffect(() => {
    if (!lista) return;
    if (partida) guardar(nombre, partida);
    else borrar(nombre);
  }, [nombre, partida, lista]);

  return { partida, setPartida, lista } as const;
}
