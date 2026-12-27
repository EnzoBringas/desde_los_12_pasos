// Hilo aparte: calcula las gargantas sin trabar la pantalla y le va mandando cada sonido al juego (main.js, prepararAparte).
import{preparar}from'./gargantas.js';
preparar({
 guarda:(n,L,R,g)=>postMessage({n,L,R,g},[L.buffer,R.buffer]),
 ecualiza:async()=>{}, // el ecualizador necesita el audio del navegador: lo hace main.js al recibir
 camas:()=>postMessage({fin:1})
});
