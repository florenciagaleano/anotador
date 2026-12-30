import { Archivo } from 'next/font/google';

/** Letra de los títulos de la portada web. Next la descarga al compilar y queda en el sitio. */
export const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });
