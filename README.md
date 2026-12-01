<<<<<<< HEAD
# SérieScope

Application web de gestion d'un catalogue de séries TV pour une médiathèque : affichage, recherche, filtres, ajout, modification et suppression. Toutes les données sont enregistrées côté serveur grâce à l'API SérieScope.

Réalisée en JavaScript natif (modules ES), Axios et Tailwind CSS.

## Fonctionnalités

- **Catalogue** : les séries sont chargées depuis l'API et affichées en cartes (affiche, titre, langue, genres, résumé).
- **Recherche et filtres côté serveur** : le nom, le genre et la langue se combinent et sont envoyés en paramètres d'URL à `GET /series`. La recherche attend 300 ms après la dernière frappe et annule la requête précédente.
- **Listes de genres et de langues** sans doublons, mises à jour après chaque ajout, modification ou suppression.
- **Ajout** : validation côté front, puis `POST /series`. Les erreurs 400 du serveur s'affichent près du champ concerné. Le bouton est désactivé pendant l'envoi.
- **Modification** : le bouton « Modifier » charge la série avec `GET /series/:id`, préremplit le formulaire, puis envoie `PATCH /series/:id`.
- **Suppression** : confirmation dans une modale accessible qui cite le titre, puis `DELETE /series/:id`.
- **Gestion des erreurs** : les erreurs HTTP (400, 404, 409, 500), réseau et timeout ont chacune leur message.
- **Persistance navigateur** : les critères de recherche et de filtre sont restaurés au rechargement de la page.
- **Accessibilité** : lien d'évitement, champs étiquetés, boutons de carte nommés d'après la série, formulaire et modale utilisables au clavier.
- **Responsive** : une colonne sur mobile, deux sur tablette, trois sur ordinateur.

## Technologies

| Rôle | Outil |
| --- | --- |
| Structure | HTML5 |
| Styles | Tailwind CSS v4 (compilé dans `css/output.css`) |
| Logique | JavaScript natif, modules ES |
| HTTP | Axios 1.6 (CDN) |
| Icônes | Font Awesome 6.4 (CDN) |
| Persistance des critères | LocalStorage |

## Lancer le projet

Aucune compilation n'est nécessaire, mais la page doit être servie en HTTP : les navigateurs bloquent les modules ES ouverts directement depuis le disque (`file://`).

```bash
git clone https://github.com/anas-ameziane/SerieScope-2.git
cd SerieScope-2
npx serve .
```

Ouvrez ensuite l'adresse affichée par le serveur. L'extension « Live Server » de VS Code fonctionne aussi.

### Modifier les styles

Seulement si vous ajoutez ou changez des classes Tailwind :

```bash
npm install
npm run build:css    # compile une fois
npm run watch:css    # recompile à chaque modification
```

## Architecture

```
src/
├── services/
│   ├── api.js            Instance Axios unique + normalisation des erreurs
│   └── serieService.js   getAll, getById, create, update, remove
├── data/
│   └── store.js          state.series, critères actifs + LocalStorage
├── ui/
│   ├── cards.js          Rendu des cartes, total, état vide, message de chargement
│   ├── form.js           Formulaire d'ajout et d'édition, validation
│   ├── filters.js        Lecture et écriture des champs de recherche et de filtre
│   └── notify.js         Notifications et modale de confirmation
└── main.js               Point d'entrée : écouteurs d'événements
```

Le trajet d'une donnée est toujours le même : **instance Axios → service → état → rendu**.

1. `main.js` écoute un événement (frappe, clic, envoi du formulaire).
2. Il appelle une fonction de `serieService.js`, seule couche qui parle à l'API.
3. La réponse est rangée dans `store.js`.
4. `cards.js` et `filters.js` redessinent l'interface à partir de l'état.

Après chaque ajout, modification ou suppression, le catalogue est rechargé depuis le serveur : l'affichage correspond toujours aux données du serveur.

## API

| Réglage | Valeur |
| --- | --- |
| URL de base | `https://seriescope-api.vercel.app/api` |
| Timeout | 8 secondes |
| En-tête | `X-Learner: a.ameziane` |

| Méthode | Route | Utilisation |
| --- | --- | --- |
| `GET` | `/series?name=&genre=&language=` | Lister, rechercher, filtrer |
| `GET` | `/series/:id` | Préremplir le formulaire d'édition |
| `POST` | `/series` | Créer une série |
| `PATCH` | `/series/:id` | Modifier une série |
| `DELETE` | `/series/:id` | Supprimer une série |

Documentation de l'API : <https://seriescope-api.vercel.app/docs/>

## Choix techniques

**PATCH plutôt que PUT.** Le formulaire ne gère que le nom, la langue, les genres et le résumé. `PUT` remplace toute la fiche : il effacerait l'image, la note, les dates et le site officiel. `PATCH` ne modifie que les champs envoyés.

**Les séries restent sur le serveur.** Le LocalStorage est propre à un navigateur : une série enregistrée dedans serait invisible depuis un autre poste de la médiathèque, et les fiches pourraient diverger d'un poste à l'autre. Le serveur est la seule source de vérité. Le LocalStorage ne garde que les critères de recherche, qui sont une préférence personnelle.

**Recherche côté serveur.** Le filtrage est fait par l'API et non dans le navigateur. Les listes de genres et de langues sont calculées à partir d'une requête sans paramètre, pour rester complètes même quand un filtre est actif.

**Résumé affiché en texte.** Les cartes utilisent `textContent` et jamais `innerHTML` : un texte saisi par un utilisateur ne peut pas injecter de HTML dans la page.

## Gestion des erreurs

Chaque fonction du service utilise `try/catch` et renvoie une erreur normalisée (`normaliserErreur` dans `api.js`).

| Cas | Détection | Message |
| --- | --- | --- |
| 400 | `error.response.status` | Messages de `details` près des champs |
| 404 | `error.response.status` | « Cette série n'existe plus. » |
| 409 | `error.response.status` | Message du serveur (limite de 200 séries) |
| 500, 503 | `error.response.status` | « Le serveur rencontre un problème. » |
| Réseau | pas de `error.response` | « Connexion impossible. » |
| Timeout | `error.code === "ECONNABORTED"` | « Le serveur met trop de temps à répondre. » |

## Auteur

Anas Ameziane ([@anas-ameziane](https://github.com/anas-ameziane))
=======
# SerieScope

A small web app for browsing a catalogue of TV series, searching and filtering it, and adding your own entries. Built with vanilla JavaScript (ES modules), Axios and Tailwind CSS. The interface is in French.

## Features

- **Catalogue from an API**: series are loaded from the SerieScope API and shown as cards with poster, title, language, genres and summary.
- **Search**: live filtering by series name as you type.
- **Filters**: by genre and by language. The filter options are built from the data that is actually loaded.
- **Reset**: one button clears the search and both filters.
- **Add a series**: a form with validation (name and at least one genre are required). Added series are saved in the browser's `localStorage`, so they are still there after a reload.
- **Live count**: the total number of series matching the current filters.
- **Empty state**: a message when no series match.
- **Accessibility basics**: skip link, labelled fields, `aria-live` status region, error messages linked to their fields.
- **Dark, responsive layout**: one, two or three columns of cards depending on screen width.

## Tech stack

| Part | Tool |
| --- | --- |
| Markup | HTML5 |
| Styling | Tailwind CSS v4 (compiled to `css/output.css`) |
| Logic | Vanilla JavaScript, native ES modules |
| HTTP | Axios 1.6 (loaded from a CDN) |
| Icons | Font Awesome 6.4 (loaded from a CDN) |
| Persistence | `localStorage` |

## Getting started

There is no build step to run the app, but it has to be served over HTTP: browsers block ES modules on pages opened directly from disk (`file://`).

```bash
git clone https://github.com/anas-ameziane/SerieScope-2.git
cd SerieScope-2
```

Then start any static server from the project folder, for example:

```bash
npx serve .
# or
python -m http.server 8000
```

Open the address the server prints (for example `http://localhost:8000`). The VS Code "Live Server" extension works as well.

An internet connection is needed for the API, Axios and Font Awesome.

### Changing the styles

The compiled stylesheet `css/output.css` is committed, so you only need Tailwind if you add or change utility classes.

```bash
npm install
npx @tailwindcss/cli -i ./css/input.css -o ./css/output.css --watch
```

The Tailwind source file is not in the repository. Create `css/input.css` containing `@import "tailwindcss";` before running the command above.

## Project structure

```
SerieScope-2/
├── index.html              Page markup: form, toolbar, card grid
├── css/
│   └── output.css          Compiled Tailwind stylesheet
├── assets/
│   └── clapperboard.png
├── src/
│   ├── main.js             Entry point: loads data, wires up events
│   ├── services/
│   │   ├── api.js          Axios instance (base URL, timeout, headers)
│   │   └── serieService.js API calls: getAll(), ajouter()
│   ├── data/
│   │   └── store.js        App state and localStorage helpers
│   └── ui/
│       ├── cards.js        Renders the series cards
│       ├── filters.js      Builds filter options, applies search and filters
│       ├── form.js         Add-series form and validation
│       └── notify.js       User notifications
├── js/
│   └── script.js           Earlier single-file version, fully commented out
└── package.json
```

## How it works

1. `main.js` calls `getAll()`, which sends `GET /series` to the API.
2. The API results are merged with the series saved in `localStorage` (local ones first) and placed in the store.
3. `filters.js` collects every genre and language found in the data to fill the two dropdowns.
4. Each search keystroke or filter change re-filters the store and `cards.js` redraws the grid.
5. Submitting the form adds the new series to the top of the store and saves it under the `localSeries` key in `localStorage`.

## API

| Setting | Value |
| --- | --- |
| Base URL | `https://seriescope-api.vercel.app/api` |
| Timeout | 8 seconds |
| Header | `X-Learner: a.ameziane` |

| Method | Endpoint | Used for |
| --- | --- | --- |
| `GET` | `/series` | Loading the catalogue |
| `POST` | `/series` | Creating a series (`ajouter()` in `serieService.js`, not yet called by the form) |

These settings live in `src/services/api.js`.

## Current limitations

- New series are stored only in the browser. The form does not send them to the API yet.
- The "Modifier" and "Supprimer" buttons appear when hovering a card, but they have no action attached yet.
- All series are rendered at once; there is no pagination.
- Errors are shown with a browser `alert()`.

## Author

Anas Ameziane ([@anas-ameziane](https://github.com/anas-ameziane))
>>>>>>> eb1a08dbf6b25b4ab87c69f4fa14dfc008b89dc0
