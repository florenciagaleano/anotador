import localFont from 'next/font/local';

/**
 * Letra de los títulos de la portada web: Archivo (Omnibus-Type, licencia en archivo-OFL.txt).
 * Recortada a un solo grosor (800, ancho 112) y a los caracteres del español: la completa pesaba 90 KB.
 */
export const archivo = localFont({ src: './archivo-titulos.woff2', weight: '800', variable: '--font-archivo', display: 'swap' });
