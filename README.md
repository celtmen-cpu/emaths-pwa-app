# eMaths — PWA

Version web installable (PWA) de l'app eMaths : leçons de maths au collège, fiches de révision et exercices corrigés.

Ce dépôt contient le site statique généré par `npm run export:web` (Expo Router, sortie `static`). Le code source reste dans le dépôt de l'app.

## Déploiement

Servir le contenu à la racine d'un domaine en HTTPS : Cloudflare Pages, Netlify, ou GitHub Pages sur un site utilisateur (`https://<compte>.github.io`) ou avec un domaine personnalisé.

GitHub Pages sur un dépôt de projet (`https://<compte>.github.io/emaths-pwa-app/`) ne convient pas : le build utilise des chemins absolus (`/manifest.json`, `/_expo/...`), qui donneraient des 404.

Le service worker `sw.js` s'enregistre hors localhost. Les pages sont des fichiers `.html` (`profil.html`, `mesfiches.html`…).

## Mise à jour

1. Générer un nouvel export : `npm run export:web` dans le projet (dossier `dist/`).
2. Supprimer tout le contenu du dépôt sauf `.nojekyll` et `README.md`.
3. Recopier le contenu de `dist/` à la racine, puis commiter et pousser.
