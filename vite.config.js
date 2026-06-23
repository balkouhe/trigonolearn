import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' => chemins relatifs. C'est le reglage le plus robuste pour
// GitHub Pages : l'app fonctionne quel que soit le nom du depot
// (https://<user>.github.io/<repo>/) sans avoir a coder le nom du repo en dur.
// L'app etant une SPA a un seul fichier (routage interne + parametres dans le hash),
// les chemins relatifs ne posent aucun probleme de navigation.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    // jsdom n'active localStorage que sur une origine reelle (pas about:blank)
    environmentOptions: { jsdom: { url: 'http://localhost/' } },
    globals: true,
    setupFiles: './src/test/setup.js',
    include: ['src/**/*.{test,spec}.{js,jsx}'],
  },
});
