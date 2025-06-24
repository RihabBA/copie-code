
# Bookly - Plateforme de livres numériques

Bookly est une plateforme complète pour la découverte, l'achat et la lecture de livres numériques et audio. Le projet est divisé en deux parties principales : une API backend construite avec Express.js et MongoDB, et une interface utilisateur frontend développée avec React.js.

## Structure du projet

```
bookly/
├── backend/            # API Express.js
│   ├── config/         # Configuration (base de données, email, etc.)
│   ├── controllers/    # Contrôleurs d'API
│   ├── middlewares/    # Middlewares (auth, upload, etc.)
│   ├── models/         # Modèles Mongoose
│   ├── routes/         # Routes d'API
│   ├── uploads/        # Stockage temporaire des fichiers uploadés
│   ├── utils/          # Utilitaires
│   ├── server.js       # Point d'entrée du serveur
│   └── package.json    # Dépendances backend
│
└── frontend/           # Application React
    ├── public/         # Fichiers statiques
    ├── src/            # Code source
    │   ├── components/ # Composants React
    │   ├── hooks/      # Hooks personnalisés
    │   ├── lib/        # Utilitaires
    │   ├── pages/      # Composants de page
    │   ├── services/   # Services d'API
    │   ├── App.jsx     # Composant racine
    │   └── main.jsx    # Point d'entrée
    └── package.json    # Dépendances frontend
```

## Fonctionnalités clés

- **Authentification** : Inscription, connexion, vérification d'email, réinitialisation de mot de passe
- **Gestion des livres** : Catalogue, recherche, filtres par catégorie et type
- **Livres numériques et audio** : Support pour différents formats de contenu
- **Éditeurs** : Profils d'éditeur, catalogue par éditeur
- **Événements** : Gestion d'événements littéraires avec système de participation
- **Actualités** : Blog pour les annonces et articles du secteur littéraire
- **Rôles utilisateur** : Lecteur, éditeur, administrateur avec différentes permissions

## Prérequis

- Node.js (v14+)
- MongoDB
- Compte Cloudinary (pour le stockage d'images)
- Compte Mailtrap ou autre service d'emails (pour les emails de vérification)

## Installation

### Backend

1. Accéder au dossier backend :
   ```
   cd backend
   ```

2. Installer les dépendances :
   ```
   npm install
   ```

3. Copier le fichier `.env.example` en `.env` et mettre à jour les variables d'environnement :
   ```
   cp .env.example .env
   ```

4. Démarrer le serveur :
   ```
   npm run dev
   ```

### Frontend

1. Accéder au dossier frontend :
   ```
   cd frontend
   ```

2. Installer les dépendances :
   ```
   npm install
   ```

3. Démarrer le serveur de développement :
   ```
   npm run dev
   ```

## Déploiement

### Backend

1. Construire l'application :
   ```
   npm run build
   ```

2. Démarrer en production :
   ```
   npm start
   ```

### Frontend

1. Construire l'application :
   ```
   npm run build
   ```

2. Déployer le dossier `dist` sur votre hébergement statique préféré

## Technologies utilisées

### Backend
- Express.js
- MongoDB avec Mongoose
- JWT pour l'authentification
- Multer pour la gestion des fichiers
- Cloudinary pour le stockage cloud
- Nodemailer pour l'envoi d'emails

### Frontend
- React.js
- React Router pour la navigation
- Axios pour les requêtes API
- TailwindCSS pour les styles
- React Query pour la gestion d'état
- Lucide React pour les icônes

## Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.
