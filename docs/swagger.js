const swaggerUi = require('swagger-ui-express');

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API manager Blog',
    version: '1.0.0',
    description: 'API de gestion d_article d_un blog',
  },
  servers: [
    { url: 'http://localhost:3000/api-docs' }
  ],
  components: {
    schemas: {
      Article: {
        type: 'object',
        required: ['titre', 'contenu', 'auteur'],
        properties: {
          _id: { type: 'string', example: '65f1a2b3c4d5e6f7g8h9i0' },
          titre: { type: 'string', example: 'Mon article' },
          contenu: { type: 'string', example: 'Materiel informatique' },
          auteur: { type: 'string', example: 'Mme MBESSE' },
          categorie: { type: 'string', example: 'Tech' },
          tags: { type: 'array', items: { type: 'string' }, example: ['node', 'api'] },
          date: { type: 'string', format: 'date-time' }
        }
      }
    }
  },
  paths: {
    '/articles': {
      get: {
        summary: 'Lister les articles',
        responses: {
          200: {
            description: 'OK',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Article' }
                }
              }
            }
          }
        }
      },
      post: {
        summary: 'Créer un article',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Article' }
            }
          }
        },
        responses: {
          201: {
            description: 'Article créé',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/Article' } }
            }
          }
        }
      }
    },
    '/articles/{id}': {
      get: {
        summary: 'Obtenir un article',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'ID de l_article' }],
        responses: {
          200: {
            description: 'OK',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Article' } } }
          }
        }
      },
      put: {
        summary: 'Modifier un article',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'ID de l_article à modifier' }],
        requestBody: {
          required: true,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/Article' } }
          }
        },
        responses: {
          200: {
            description: 'Modifié',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Article' } } }
          }
        }
      },
      delete: {
        summary: 'Supprimer un article',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'ID de l_article à supprimer' }],
        responses: {
          200: { description: 'Article supprimé avec succès' },
          404: { description: 'Article non trouvé' }
        }
      }
    },
    '/articles/search': {
      get: {
        summary: 'Rechercher un article',
        parameters: [{ name: 'query', in: 'query', required: true, schema: { type: 'string' }, description: 'Terme de recherche' }],
        responses: {
          200: {
            description: 'OK',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Article' }
                }
              }
            }
          }
        }
      }
    }
  }
};

module.exports = { swaggerUi, swaggerDocument };

