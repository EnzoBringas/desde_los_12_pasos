# Desde los doce pasos

Juego de penales 2D del fútbol argentino para el navegador.

## Cómo está ordenado

- `index.html`: la página y, por ahora, las voces grabadas (el bloque `voces`).
- `src/estilos.css`: colores, tamaños y acomodo en pantalla.
- `src/main.js`: el juego.
- `src/gargantas.js`: los gritos y el murmullo de la tribuna, hechos con cuentas.
- `src/hilo-gargantas.js`: calcula esos sonidos aparte, para que la portada no se trabe.

## Cómo se usa

- `npm install` la primera vez.
- `npm run dev` abre el juego para trabajar.
- `npm run build` arma la versión comprimida en `dist/`.

La página también funciona tal como está en el repositorio, sin armarla. Hay que
mantener eso mientras GitHub Pages publique directo desde la rama `main`: por eso las
rutas empiezan con `./` y el código no importa paquetes externos.
