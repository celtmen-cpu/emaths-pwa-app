# eMaths — PWA

Version web installable (PWA) de l'app eMaths : leçons de maths au collège, fiches de révision et exercices corrigés.

Ce dépôt contient le site statique généré par `npm run export:web` (Expo Router, sortie `static`). Le code source reste dans le dépôt de l'app.

## Déploiement

Servir le contenu à la racine d'un hébergement statique en HTTPS (GitHub Pages, Cloudflare Pages, Netlify…). Le service worker `sw.js` s'enregistre hors localhost ; les pages sont des fichiers `.html` (`profil.html`, `mesfiches.html`…).

## Mise à jour

Remplacer les fichiers par le contenu d'un nouvel export (`dist/`), sans supprimer `.nojekyll`.
