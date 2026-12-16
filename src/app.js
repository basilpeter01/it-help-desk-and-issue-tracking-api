const express = require('express');
const requestLogger = require('./middleware/requestLogger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const apiRoutes = require('./routes');

const app = express();

app.use(requestLogger);
app.use(express.json());
app.use('/api', apiRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;

