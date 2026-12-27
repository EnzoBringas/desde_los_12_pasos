# Desde los doce pasos

Juego de penales 2D del fútbol argentino para el navegador.

## Cómo está ordenado

- `index.html`: la página.
- `src/estilos.css`: colores, tamaños y acomodo en pantalla.
- `src/main.js`: el juego.
- `src/voces.js`: qué grabación suena con cada frase. Si cambia el texto de una frase en
  `main.js`, hay que cambiarlo también acá o queda muda.
- `voces/`: las grabaciones, un mp3 por frase. Se bajan de fondo al entrar
  a la Historia, empezando por las de las próximas escenas.
- `src/gargantas.js`: los gritos y el murmullo de la tribuna, hechos con cuentas.
- `src/hilo-gargantas.js`: calcula esos sonidos aparte, para que la portada no se trabe.

## Cómo se usa

- `npm install` la primera vez.
- `npm run dev` abre el juego para trabajar.
- `npm run build` arma la versión comprimida en `dist/`.

La página también funciona tal como está en el repositorio, sin armarla. Hay que
mantener eso mientras GitHub Pages publique directo desde la rama `main`: por eso las
rutas empiezan con `./` y el código no importa paquetes externos.
