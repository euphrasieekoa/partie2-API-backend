# partie2-API-backend
README DU PROJET
Description

Ce projet est une API REST permettant la gestion des articles d’un blog.

Technologies
Node.js
Express
MongoDB
Mongoose
Swagger UI
Installation
git clone <lien_du_projet>
cd projet
npm install
Configuration

Créer un fichier .env :

PORT=3000
MONGO_URI=your_mongodb_uri
Lancement du projet
npm start
Documentation API

Accessible via :

http://localhost:3000/api-docs

Endpoints
Créer un article

POST /api/articles

Obtenir tous les articles

GET /api/articles

Obtenir un article

GET /api/articles/:id

Modifier un article

PUT /api/articles/:id

Supprimer un article

DELETE /api/articles/:id

Rechercher un article

GET /api/articles/search?query=texte

Bonnes pratiques
Validation des données
Gestion des erreurs
Architecture MVC
Auteur

Nom et Prénom
