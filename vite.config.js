import { defineConfig } from 'vite';

// Par défaut : chemins relatifs ("./"), le site fonctionne où qu'il soit déposé (racine ou sous-dossier).
// BASE_PATH permet de forcer un préfixe absolu si besoin.
// PREVIEW=1 ajoute une balise "noindex" pour que Google n'indexe pas la version de démonstration.
export default defineConfig({
  base: process.env.BASE_PATH || './', // chemins relatifs : marche à la racine du domaine comme dans un sous-dossier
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
