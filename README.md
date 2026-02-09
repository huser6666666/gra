# GRA — ARG Horreur

Un **Alternate Reality Game** sur le thème de l’horreur, créé par et autour du personnage **huser6666666**.

## Contenu

- **Parcours principal** : 5 étapes + une finale, avec énigmes basées sur des références films et jeux (Ringu, Silent Hill 2, The Ring, Jacob’s Ladder).
- **Interactivité** : formulaires, codes à trouver, redirections de page en page, progression sauvegardée en `localStorage`.
- **Page secrète** : accessible via `/secret.html` (indice dans la console du navigateur).
- **Fausse porte** : lien “Une autre piste” sur une des pages pour brouiller les pistes.

## Comment jouer

1. Ouvrir `index.html` dans un navigateur (ou héberger le site).
2. Lire les textes et les indices, résoudre les énigmes dans l’ordre.
3. Réponses attendues :
   - **Étape 1** : année du film *Ringu* (4 chiffres).
   - **Étape 2** : numéro de chambre *Silent Hill 2* (3 chiffres).
   - **Étape 3** : délai de la cassette en anglais, 2 mots collés.
   - **Étape 4** : mot après “Jacob’s” dans le titre du film (en anglais).
   - **Étape 5** : code final indiqué dans le texte (GRA_ESCAPE).

## Références (horreur)

- *Ringu* / *The Ring* — cassette maudite, 7 jours
- *Silent Hill 2* — Room 302, Lakeview Hotel
- *Jacob’s Ladder* — réalité brisée
- Page secrète : Ju-on, Fatal Frame, P.T., Shutter Island, Eternal Darkness

## Structure du projet

```
gra/
├── index.html      # Entrée, première énigme
├── page2.html      # Silent Hill
├── page3.html      # 7 days
├── page4.html      # Jacob's Ladder
├── page4b.html     # Fausse porte
├── page5.html      # Code final
├── finale.html     # Fin du parcours
├── secret.html     # Page cachée (refs bonus)
├── assets/
│   ├── style.css   # Styles (thème sombre, glitch, terminal)
│   └── app.js      # Logique partagée (codes, progression)
└── README.md
```

## Déploiement (GitHub Pages avec GitHub Actions)

Le site est déployé via **GitHub Actions** (pas « Deploy from a branch »).

1. **Activer GitHub Pages avec Actions**  
   Dans le dépôt : **Settings** → **Pages** → **Build and deployment** → Source : **GitHub Actions**.

2. **Pousser le code** sur la branche `main`. Le workflow `.github/workflows/deploy-pages.yml` se lance et publie le contenu du repo à la racine.

3. **URL du site** : `https://<username>.github.io/gra/` (ex. `https://huser6666666.github.io/gra/`).

Si tu vois une erreur 404, vérifie que la source Pages est bien **GitHub Actions** et qu’un déploiement a réussi dans l’onglet **Actions**.

---

**huser6666666** — GRA
