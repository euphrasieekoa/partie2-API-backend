API Blog - INF222







Description

Cette application est une API RESTful permettant la gestion complète des articles d’un blog.
Elle implémente les opérations CRUD ainsi qu’un système de recherche.

Technologies utilisées
Node.js
Express.js
MongoDB
Mongoose
Swagger UI
Installation
git clone <https://github.com/euphrasieekoa/partie2-API-backend.git>
cd projet
npm install
Configuration

Créer un fichier .env à la racine du projet :

PORT=3000
MONGO_URI=your_mongodb_uri
Lancement de l’application
npm start
Documentation API

Accessible via :
http://localhost:3000/api-docs

Structure du projet (Architecture MVC)
project/
│── controllers/
│── models/
│── routes/
│── config/
│── server.js
Endpoints
Créer un article
POST /api/articles
Obtenir tous les articles
GET /api/articles
Obtenir un article par ID
GET /api/articles/:id
Modifier un article
PUT /api/articles/:id
Supprimer un article
DELETE /api/articles/:id
Rechercher un article
GET /api/articles/search?query=texte
Exemple de requête (POST)
{
  "title": "Introduction à Node.js",
  "content": "Node.js est un environnement d'exécution JavaScript...",
  "author": "Uriel",
  "category": "Tech",
  "tags": ["node", "backend"]
}
Exemple de réponse
{
  "_id": "65f123abc456",
  "title": "Introduction à Node.js",
  "content": "Node.js est un environnement d'exécution JavaScript...",
  "author": "Uriel",
  "category": "Tech",
  "tags": ["node", "backend"],
  "createdAt": "2026-03-23T10:00:00.000Z"
}
Bonnes pratiques implémentées
Validation des données d’entrée
Gestion des erreurs (try/catch, middleware)
Utilisation des codes HTTP (200, 201, 400, 404, 500)
Architecture MVC claire
Documentation Swagger
Tests

Les endpoints peuvent être testés via :

Swagger UI
Postman
Déploiement (optionnel)

L’API peut être déployée sur :

Railway
Render
Auteur

Nom : MBESSE EKOA
Prénom : EUPHRASIE URIEL

Licence

Ce projet est réalisé dans un cadre académique (INF222).
