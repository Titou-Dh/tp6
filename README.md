# TP6 : Node.js et Express.js pour le backend

Application de gestion de tâches développée avec Express.js et EJS.

## Fonctionnalités

- ✅ Page d'accueil personnalisée avec le nom du développeur
- ✅ Page "À propos" avec description du cours
- ✅ Validation des tâches (titre obligatoire)
- ✅ Affichage du nombre total de tâches
- ✅ Page de contact avec email
- ✅ Formulaire de création de tâches avec fetch API

## Installation

1. Installer les dépendances :
```bash
npm install
```

## Démarrage

Démarrer le serveur :
```bash
npm start
```

Ou en mode développement avec auto-reload :
```bash
npm run dev
```

Le serveur sera accessible sur `http://localhost:3000`

## Structure du projet

```
tp6/
├── server.js          # Serveur Express principal
├── package.json       # Dépendances et scripts
├── views/            # Templates EJS
│   ├── index.ejs     # Page d'accueil
│   ├── tasks.ejs     # Page des tâches
│   ├── about.ejs     # Page À propos
│   └── contact.ejs   # Page Contact
└── public/           # Fichiers statiques
    └── styles.css    # Styles CSS
```

## Routes

### Pages
- `GET /` - Page d'accueil
- `GET /tasks` - Liste des tâches
- `GET /about` - Page À propos
- `GET /contact` - Page Contact

### API
- `GET /api/tasks` - Récupérer toutes les tâches
- `POST /api/tasks` - Créer une nouvelle tâche (avec validation)
- `GET /api/tasks/:id` - Récupérer une tâche par ID

## Technologies utilisées

- **Express.js** - Framework web pour Node.js
- **EJS** - Moteur de template
- **JavaScript (ES6+)** - Langage de programmation

# tp6
