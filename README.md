# KA-I CONGO — Site vitrine

Site one-page de KA-I CONGO (Pointe-Noire) : solutions industrielles, services maritimes & gestion de ressources.
Design repris de la maquette **Stitch** (voir `design/stitch/`).

## Stack

| Outil | Rôle | Équivalent côté PHP |
|---|---|---|
| [Vite](https://vite.dev) | serveur de dev + build (minification, hash des fichiers) | `php -S` + un script de déploiement |
| [Tailwind CSS](https://tailwindcss.com) | classes utilitaires ; les couleurs/typos du design system sont dans `tailwind.config.js` | une feuille CSS maison |
| JavaScript (modules ES) | menu mobile, galerie, formulaire | — |

## Démarrer

```bash
npm install
npm run dev      # http://localhost:5173 avec rechargement automatique
npm run build    # génère le site statique dans dist/
npm run preview  # sert dist/ pour vérifier le build
```

Le dossier `dist/` est un site 100 % statique : il se dépose tel quel sur n'importe quel hébergement
(mutualisé Apache/Nginx, Netlify, Vercel, GitHub Pages…).

## Structure

```
index.html              page unique (sections : accueil, clients, domaines, prestations, partenaire, galerie, contact)
src/data.js             contenus éditables : domaines d'activités, Frac Treating Iron, photos de la galerie
src/main.js             rendu des listes + menu mobile + lightbox + formulaire
src/style.css           Tailwind + composants (.btn-accent, .card, .field…)
tailwind.config.js      tokens du design system Stitch (couleurs, typos, rayons, animations)
public/images/          logo, logos clients (extraits de la brochure), photos du matériel
design/stitch/          export Stitch d'origine (référence)
```

## À savoir

- **Formulaire de contact** : sans serveur, il ouvre la messagerie du visiteur avec la demande pré-remplie
  vers `contact@ka-icongo.com`. Pour un envoi direct, brancher un service (Formspree, Netlify Forms) ou un petit script PHP.
- **Partenaire** : le lien pointe vers la vitrine officielle Made-in-China de Xi'an Hondin Energy Technology
  (aucun site propre trouvé). À remplacer dans `index.html` si un autre lien est fourni.
