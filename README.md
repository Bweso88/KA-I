# KA-I CONGO — Site vitrine

Site one-page de KA-I CONGO (Pointe-Noire) : solutions industrielles, services maritimes & gestion de ressources.
Design repris de la maquette **Stitch** (voir `design/stitch/`).

**Version de démonstration en ligne : https://bweso88.github.io/KA-I/**
(mise à jour automatiquement à chaque push via `.github/workflows/deploy-pages.yml`)

## Stack

| Outil | Rôle | Équivalent côté PHP |
|---|---|---|
| [Vite](https://vite.dev) | serveur de dev + build (minification, hash des fichiers) | `php -S` + un script de déploiement |
| [Tailwind CSS](https://tailwindcss.com) | classes utilitaires ; les couleurs/typos du design system sont dans `tailwind.config.js` | une feuille CSS maison |
| JavaScript (modules ES) | menu mobile, galerie, animations, envoi AJAX du formulaire | — |
| **PHP 8** (`public/contact.php`) | reçoit le formulaire, valide, envoie l'e-mail | c'est du PHP classique |

Pourquoi ce choix : Vite + Tailwind est exactement le front-end livré par défaut avec **Laravel**.
Si le site grossit (catalogue produits, espace admin, base de données), on passe à Laravel
en réutilisant tel quel `tailwind.config.js`, `src/` et les images.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:5173 avec rechargement automatique
npm run build    # génère le site statique dans dist/
npm run preview  # sert dist/ pour vérifier le build
npm run serve:php  # build + serveur PHP intégré sur http://localhost:8000 (teste aussi le formulaire)
```

> Avec `npm run dev`, le PHP ne tourne pas : le formulaire bascule alors sur un e-mail pré-rempli (mailto).

Mise en ligne (IONOS ou tout hébergement PHP 8+) :

1. `npm run build` → génère le dossier `dist/`.
2. Envoyer **le contenu de `dist/`** (pas le dossier du projet, ni `index.html` à la racine du projet)
   par FTP/SFTP dans le dossier web de l'hébergement, de sorte que `index.html`, `assets/`, `images/`
   et `contact.php` soient au même niveau.

> ⚠️ Le `index.html` à la racine du projet est la **source** : il pointe vers `src/` et ne fonctionne
> qu'avec Vite. Le navigateur ne sait pas lire `src/style.css` (directives Tailwind) ni `src/main.js`.
> Seul `dist/index.html` est à mettre en ligne.

Les chemins sont relatifs : le site marche aussi bien à la racine du domaine que dans un sous-dossier.

## Structure

```
index.html              page unique (sections : accueil, clients, domaines, prestations, partenaire, galerie, contact)
src/data.js             contenus éditables : domaines, Frac Treating Iron, galerie, logos clients
src/main.js             rendu des listes, header, menu mobile, animations, lightbox, formulaire
public/contact.php      traitement du formulaire (PHP)
src/style.css           Tailwind + composants (.btn-accent, .card, .field…)
tailwind.config.js      tokens du design system Stitch (couleurs, typos, rayons, animations)
public/images/          logo, logos clients (extraits de la brochure), photos du matériel
design/stitch/          export Stitch d'origine (référence)
```

## À savoir

- **Formulaire de contact** (`public/contact.php`) : validation côté serveur, champ piège anti-robots,
  limite d'un envoi / 30 s par visiteur, protection contre l'injection d'en-têtes. Envoi via `mail()` vers
  `contact@ka-icongo.com`. Créer l'adresse `no-reply@ka-icongo.com` chez l'hébergeur (expéditeur), ou passer à
  PHPMailer + SMTP si les e-mails arrivent en spam.
- **Partenaire** : le lien pointe vers la vitrine officielle Made-in-China de Xi'an Hondin Energy Technology
  (aucun site propre trouvé). À remplacer dans `index.html` si un autre lien est fourni.
