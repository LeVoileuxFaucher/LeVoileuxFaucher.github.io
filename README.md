# levoileuxfaucher.github.io

Portfolio statique de **Tristan Faucher** — génie électrique, Université de Sherbrooke.

## Contenu

```
index.html          page unique (FR/EN)
assets/style.css    styles
assets/main.js      bascule de langue + filtres de projets
.nojekyll           désactive le traitement Jekyll
```

## Développement

Aucun build, aucune dépendance : ouvrir `index.html` dans un navigateur suffit.
Pour servir localement :

```bash
python -m http.server 8000
# puis http://localhost:8000
```

## Déploiement

Le site est publié automatiquement par **GitHub Pages** depuis la branche `main`
du dépôt `LeVoileuxFaucher.github.io` (racine du dépôt).

## Langues

Chaque texte traduisible porte deux attributs, `data-fr` et `data-en` ;
`assets/main.js` remplace le contenu selon la langue choisie (mémorisée dans `localStorage`).

© Tristan Faucher — tous droits réservés.
