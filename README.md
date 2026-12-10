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
   par FTP/SFTP dans le dossier web de l'hébergement, de sorte que `index.html`, `en/`, `assets/`, `images/`
   et `contact.php` soient au même niveau.

> ⚠️ Les `index.html` et `en/index.html` du projet ne sont que des **points d'entrée** pour Vite.
> Seul le contenu de `dist/` est à mettre en ligne.

Les chemins sont relatifs : le site marche aussi bien à la racine du domaine que dans un sous-dossier.

## Deux langues : français (`/`) et anglais (`/en/`)

Même principe que les fichiers de langue de Laravel (`lang/fr`, `lang/en`) et `{{ __('cle') }}` dans Blade :

| Fichier | Rôle | Équivalent Laravel |
|---|---|---|
| `src/page.html` | gabarit de la page, avec des clés `{{ hero.title }}` | vue Blade |
| `src/i18n/fr.js` | textes français | `lang/fr/*.php` |
| `src/i18n/en.js` | textes anglais | `lang/en/*.php` |
| `vite-plugin-i18n.js` | remplace les clés au build et produit `dist/index.html` + `dist/en/index.html` | `__()` |

- **Modifier un texte** : dans `src/i18n/fr.js` et/ou `src/i18n/en.js` (pas dans le HTML).
- **Ajouter un texte** : mettre `{{ section.cle }}` dans `src/page.html` et la clé dans **les deux** fichiers de langue.
  Si une clé manque dans une langue, `npm run build` s'arrête et donne son nom.
- Les listes (domaines, galerie) ont leurs deux langues côte à côte dans `src/data.js` (`{ fr: …, en: … }`).
- Le bouton **FR / EN** du menu passe d'une page à l'autre. Le formulaire envoie la langue à `contact.php`,
  qui répond dans la langue du visiteur ; l'e-mail reçu reste en français (avec la ligne « Langue »).
- Les pages sont générées à l'avance (pas de PHP nécessaire pour l'affichage) et déclarées à Google via `hreflang`.

## Structure

```
src/page.html           gabarit de la page (sections : accueil, clients, domaines, prestations, partenaire, galerie, contact)
src/i18n/fr.js, en.js   textes du site en français et en anglais
index.html, en/index.html  points d'entrée Vite (ne pas modifier, la page est générée depuis src/page.html)
vite-plugin-i18n.js     génération des deux pages au build
src/data.js             contenus éditables (FR + EN) : domaines, Frac Treating Iron, galerie, logos clients
src/main.js             rendu des listes, header, menu mobile, animations, lightbox, formulaire
public/contact.php      traitement du formulaire (PHP)
src/style.css           Tailwind + composants (.btn-accent, .card, .field…)
tailwind.config.js      tokens du design system Stitch (couleurs, typos, rayons, animations)
public/images/          logo, logos clients (extraits de la brochure), photos du matériel
design/stitch/          export Stitch d'origine (référence)
```

## À savoir

- **Formulaires automatiques** : « Demande de devis » (section `#devis`) et « Écrivez-nous » (section `#contact`).
  Les deux envoient en AJAX vers `public/contact.php`, qui :
  1. envoie un e-mail à `contact@ka-icongo.com` (bouton « Répondre » = adresse du client), avec une référence
     (`DEV-…` pour un devis, `MSG-…` pour un message) ;
  2. envoie un **accusé de réception** automatique au client, dans sa langue (texte fixe, anti-spam).
  Protections : champ piège anti-robots, 30 s entre deux envois, 6 envois / heure / IP, échappement HTML,
  pas d'injection d'en-têtes.
- **Mise en service de l'envoi (une seule fois, sur IONOS)** :
  1. Dans IONOS > E-mail, vérifier que la boîte `contact@ka-icongo.com` existe et noter son mot de passe.
  2. Copier `config.exemple.php` en `config.php`, y mettre ce mot de passe, et l'envoyer sur le serveur à côté
     de `contact.php`. Ce fichier n'est jamais dans Git, et `.htaccess` en bloque l'accès depuis le navigateur.
  3. Sans `config.php`, l'envoi passe par `mail()` de PHP : ça marche, mais les e-mails risquent davantage les indésirables.
- **Version de démonstration (GitHub Pages)** : pas de PHP, donc pas d'envoi ; le formulaire affiche un message l'expliquant.
- PHPMailer 6 est inclus dans `public/lib/PHPMailer/` (pas besoin de Composer sur le serveur).
- **Partenaire** : le lien pointe vers le site de Xi'an Hondin Energy Technology, https://www.hondinchina.com/
  (dans `src/page.html`).
