# portfolio
Mon portfolio de développeur : https://mattnowk.github.io/portfolio/

## Lancer le projet

```
npm install
npm run dev
```

## Structure

- `src/data/` : tout le contenu du site (profil, compétences, parcours, projets, études de cas…).
  Pour mettre le portfolio à jour, il suffit en général de modifier ces fichiers.
- `src/data/sections.js` : liste et ordre des sections (menu).
- `src/sections/` : une section du one page par fichier.
- `src/components/` : éléments communs (header, footer, frise chronologique, étude de cas…).
- `src/hooks/` : logique réutilisable (thème, suivi du défilement).
- `src/index.css` : couleurs des thèmes clair et sombre, typographie et styles globaux.

## Accessibilité

Objectif : WCAG 2.2 niveau AA (RGAA).

- Lien « Aller au contenu », navigation entièrement au clavier, focus toujours visible.
- Contrastes vérifiés en thème clair et sombre ; thème qui suit la préférence du système.
- Titres hiérarchisés (h1 → h5), liens externes et PDF annoncés aux lecteurs d'écran.
- Menu mobile et visionneuse d'images fermables avec Échap, focus restitué.
- Animations réduites si le système le demande, pas de défilement horizontal jusqu'à 320 px.
- Textes alignés à gauche (pas de justification, plus lisible notamment pour les personnes dyslexiques).

Vérification automatique : `npm run test:a11y` (après `npm run build`) lance axe-core sur le site construit,
en thème clair et sombre, sur ordinateur et mobile. `npm run ci` enchaîne lint, build et audit,
comme le fait GitHub Actions avant chaque mise en ligne : la moindre erreur bloque le déploiement.
À compléter de temps en temps par un test au lecteur d'écran (NVDA).

Les animations ne s'activent que si le système du visiteur n'a pas demandé à les réduire
(classe `motion` posée dans `index.html`, voir `src/hooks/useReveal.js`).

## Refonte 2026 et retour en arrière (rollback)

La refonte « pro » est sur la branche `refonte-pro`. La branche `main` (celle qui est
déployée sur GitHub Pages) n'est pas modifiée tant que la branche n'est pas fusionnée.
L'ancienne version est aussi conservée par le tag `v1-avant-refonte`.

Tester la refonte en local :

```
git checkout refonte-pro
npm install
npm run dev
```

Revenir à l'ancienne version en local : `git checkout main` puis `npm install`.

Mettre la refonte en ligne :

```
git checkout main
git merge refonte-pro
git push
```

Annuler après la mise en ligne (crée un commit qui restaure l'ancien site, sans perdre l'historique) :

```
git checkout main
git revert --no-edit v1-avant-refonte..HEAD
git push
```

Le tag peut aussi être publié sur GitHub pour être conservé : `git push origin v1-avant-refonte`.
