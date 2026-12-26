/**
 * Claro y oscuro. Usa la misma clave de localStorage que la app: como el blog vive en el mismo
 * dominio, quien eligió claro en la app ve el blog claro, y al revés.
 *
 * Va en un archivo sin "use client": el layout necesita el texto del script, y lo que se importa
 * de un componente de cliente llega como referencia, no como valor.
 */
export const CLAVE_TEMA = "sponsorship-tema";

/** Va inline en el <head>, antes de pintar, para que no parpadee. */
export const SCRIPT_TEMA = `(function(){var t;try{t=localStorage.getItem('${CLAVE_TEMA}')}catch(e){}
if(t!=='claro'&&t!=='oscuro')t=matchMedia('(prefers-color-scheme: light)').matches?'claro':'oscuro';
document.documentElement.dataset.theme=t==='claro'?'light':'dark'})()`;
