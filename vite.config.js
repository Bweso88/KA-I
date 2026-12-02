import { defineConfig } from 'vite';

// BASE_PATH permet d'héberger le site dans un sous-dossier (ex. "/ka-i/" sur GitHub Pages).
// PREVIEW=1 ajoute une balise "noindex" pour que Google n'indexe pas la version de démonstration.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [
    {
      name: 'preview-noindex',
      transformIndexHtml(html) {
        return process.env.PREVIEW
          ? html.replace('</head>', '  <meta name="robots" content="noindex, nofollow">\n</head>')
          : html;
      },
    },
  ],
});
