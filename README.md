# ORBITAL — Atlas du système solaire

Une expérience pédagogique interactive en français, conçue pour être hébergée comme site statique sur GitHub Pages. La scène 3D, ses sphères texturées générées localement, les fiches et les outils fonctionnent dans le navigateur sans serveur, base de données ni clé API.

## Prérequis

- Node.js 20.19+ ou 22.12+
- npm

## Installer et lancer

```bash
npm install
npm run dev
```

Vite affiche l’adresse locale à ouvrir. La scène peut être orientée par glisser-déposer et zoomée avec la molette ou le geste tactile.

## Compiler et prévisualiser

```bash
npm run build
npm run preview
```

La compilation produit le site autonome dans `dist/`. Le chemin des scripts est généré par Vite selon `base`; les textures sont dessinées côté navigateur et n’ont aucun chemin distant à résoudre.

## GitHub Pages

1. Déposez le projet dans un dépôt GitHub et envoyez-le sur la branche `main`.
2. Dans **Settings → Pages**, choisissez **GitHub Actions** comme source de publication.
3. Le workflow `.github/workflows/deploy.yml` compile et publie automatiquement `dist/` à chaque push sur `main`. Il peut aussi être lancé depuis **Actions → Deploy to GitHub Pages → Run workflow**.

La configuration Vite détecte le nom du dépôt dans GitHub Actions et construit les URLs pour `https://utilisateur.github.io/nom-du-repository/`. Pour un domaine personnalisé, le chemin de base est `/` (comportement par défaut); ajoutez votre fichier de domaine `public/CNAME` si nécessaire et configurez le DNS dans GitHub Pages. Pour un hébergement à un autre sous-chemin, définissez `VITE_BASE_PATH` (avec les `/` initial et final).

Le site ne requiert aucun serveur Node en production : GitHub Pages sert les fichiers statiques. Les informations astronomiques sont présentées comme repères pédagogiques; le nombre de lunes connues évolue avec les découvertes. Les planètes et distances sont volontairement représentées à une échelle visuelle adaptée.
