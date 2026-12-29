import { storageKey } from './app';

const CLAVE = storageKey('splash');

/**
 * Corre antes del primer dibujo: prende el splash solo en la app (Android o instalada) y una vez por apertura.
 * En el navegador no aparece; para verlo ahí: `/?splash`.
 */
export const SCRIPT_SPLASH = `(function(){try{
var pedido=/[?&]splash(&|=|$)/.test(location.search);
var app=!!window.androidBridge||matchMedia('(display-mode: standalone)').matches;
if(!pedido&&(!app||sessionStorage.getItem('${CLAVE}')))return;
sessionStorage.setItem('${CLAVE}','1');
document.documentElement.setAttribute('data-splash','');
}catch(e){}})()`;
