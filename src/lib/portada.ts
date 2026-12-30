/**
 * La portada con secciones es solo para el navegador. En la app (Android o instalada) el inicio sigue siendo
 * el de siempre: directo a los juegos. Corre antes del primer dibujo, así no se ve un cambio al abrir.
 * La marca la usa la variante `web:` de globals.css.
 */
export const SCRIPT_PORTADA = `(function(){try{
if(window.androidBridge||matchMedia('(display-mode: standalone)').matches)document.documentElement.setAttribute('data-app','');
}catch(e){}})()`;
