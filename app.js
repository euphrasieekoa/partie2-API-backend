const express = require('express');
const cors = require('cors');
const articleRoutes = require('./routes/articleRoutes');
const { swaggerUi, swaggerDocument } = require('./docs/swagger');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', articleRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

module.exports = app;
