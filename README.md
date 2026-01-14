# Application Angular - Gestion de Bibliothèque

Cette application Angular a été générée pour gérer une bibliothèque avec la possibilité de gérer des livres, des utilisateurs et des emprunts.

## Prérequis

- Node.js (version 14.x ou supérieure)
- npm (généralement installé avec Node.js)
- Angular CLI (`npm install -g @angular/cli`)

## Installation

1. Ouvrez un terminal dans le dossier du projet
2. Installez les dépendances :
```bash
npm install
```

## Configuration du Backend

Assurez-vous que votre backend Spring Boot est lancé sur `http://localhost:8080`

L'API doit être accessible avec les endpoints suivants :
- GET `/livres` - Liste de tous les livres
- GET `/livres/disponibles` - Livres disponibles
- POST `/addlivre` - Ajouter un livre
- PUT `/updatelivre/{id}` - Modifier un livre
- DELETE `/deletelivre/{id}` - Supprimer un livre
- GET `/users` - Liste des utilisateurs
- POST `/adduser` - Ajouter un utilisateur
- GET `/emprunts` - Liste des emprunts
- POST `/emprunter/{idLivre}/{idUser}` - Emprunter un livre
- PUT `/retour/{idEmprunt}` - Retourner un livre

## Démarrage de l'application

```bash
ng serve
```

ou

```bash
npm start
```

L'application sera accessible sur `http://localhost:4200`

## Structure du projet

```
src/
├── app/
│   ├── components/
│   │   ├── livre-list/          # Gestion des livres
│   │   ├── emprunt-list/        # Gestion des emprunts
│   │   └── user-list/           # Gestion des utilisateurs
│   ├── models/
│   │   ├── livre.model.ts       # Modèle Livre
│   │   ├── user.model.ts        # Modèle User
│   │   └── emprunt.model.ts     # Modèle Emprunt
│   ├── services/
│   │   ├── livre.service.ts     # Service pour les livres
│   │   ├── user.service.ts      # Service pour les utilisateurs
│   │   └── emprunt.service.ts   # Service pour les emprunts
│   ├── app.component.*          # Composant principal
│   └── app.module.ts            # Module principal
└── index.html                   # Page HTML principale
```

## Fonctionnalités

### Gestion des Livres
- Afficher la liste de tous les livres
- Ajouter un nouveau livre
- Modifier un livre existant
- Supprimer un livre
- Voir la disponibilité des livres

### Gestion des Utilisateurs
- Afficher la liste des utilisateurs
- Ajouter un nouvel utilisateur
- Voir le rôle de chaque utilisateur

### Gestion des Emprunts
- Afficher tous les emprunts
- Créer un nouvel emprunt
- Retourner un livre emprunté
- Voir l'historique des emprunts

## Navigation

L'application dispose d'un menu de navigation avec trois sections :
- **Livres** : Gestion complète des livres
- **Emprunts** : Gestion des emprunts et retours
- **Utilisateurs** : Gestion des lecteurs

## Notes importantes

1. Assurez-vous que le backend Spring Boot est bien configuré avec CORS pour accepter les requêtes depuis `http://localhost:4200`
2. Le backend doit être démarré avant l'application Angular
3. Les dates sont affichées au format français (jj/mm/aaaa)

## Dépannage

Si vous rencontrez des problèmes :

1. Vérifiez que Node.js et npm sont bien installés :
```bash
node --version
npm --version
```

2. Vérifiez que Angular CLI est installé :
```bash
ng version
```

3. Si les dépendances ne s'installent pas correctement, essayez :
```bash
npm cache clean --force
npm install
```

4. Si le backend n'est pas accessible, vérifiez :
   - Que Spring Boot est bien lancé sur le port 8080
   - Que CORS est bien configuré dans votre backend
   - Qu'il n'y a pas de firewall qui bloque les connexions

## Technologies utilisées

- Angular 15
- TypeScript
- RxJS pour la gestion asynchrone
- HttpClient pour les appels API
- FormsModule pour les formulaires
- RouterModule pour la navigation

## Contact

Pour toute question ou problème, n'hésitez pas à demander de l'aide !
