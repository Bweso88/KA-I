import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import i18n from './vite-plugin-i18n.js';

// Par défaut : chemins relatifs ("./"), le site fonctionne où qu'il soit déposé (racine ou sous-dossier).
// BASE_PATH permet de forcer un préfixe absolu si besoin.
// PREVIEW=1 ajoute une balise "noindex" pour que Google n'indexe pas la version de démonstration.
const base = process.env.BASE_PATH || './';

export default defineConfig({
  base,
  // En démo (GitHub Pages, sans PHP), les formulaires affichent un message au lieu d'envoyer.
  define: { 'import.meta.env.VITE_PREVIEW': JSON.stringify(Boolean(process.env.PREVIEW)) },
  plugins: [
    i18n({ base }), // génère / (français) et /en/ (anglais) à partir de src/page.html
    {
      name: 'preview-noindex',
      transformIndexHtml(html) {
        return process.env.PREVIEW
          ? html.replace('</head>', '  <meta name="robots" content="noindex, nofollow">\n</head>')
          : html;
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        fr: resolve(__dirname, 'index.html'),
        en: resolve(__dirname, 'en/index.html'),
      },
    },
  },
});
