import { defineConfig } from 'vite';

export default defineConfig({
  // Rutas relativas: el juego vive en una subcarpeta de GitHub Pages.
  base: './',
  build: {
    // Mismo alcance de celulares que el código original, sin exigir navegadores más nuevos.
    target: ['es2020', 'safari13.1'],
  },
});
