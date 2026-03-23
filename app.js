const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const { getDb } = require('./src/config/database');
const articleRoutes = require('./src/routes/articleRoutes');

const app = express();

// Permet à Express de lire le JSON dans les requêtes
app.use(express.json());

// Configuration de la documentation Swagger
const swaggerDocs = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API — INF222 TAF1',
      version: '1.0.0',
      description: 'API de gestion d\'articles de blog'
    },
    servers: [{ url: 'http://localhost:3000' }],
  },
  apis: ['./src/routes/*.js'], // lit les commentaires @swagger dans les routes
});

// Route pour la documentation (accessible sur /api-docs)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Branche toutes les routes articles sur /api/articles
app.use('/api/articles', articleRoutes);

// Verificcation du serveur
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Blog API opérationnelle !',
    documentation: 'http://localhost:3000/api-docs'
  });
});

getDb().then(() => {
  app.listen(3000, () => {
    console.log('Serveur démarré : http://localhost:3000');
    console.log('Documentation  : http://localhost:3000/api-docs');
  });
}).catch(err => {
  console.error('Erreur au démarrage :', err.message);
});