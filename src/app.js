const express = require('express');

const routes = require('./routes');
const statusRoute = require('./routes/status');
const requestLogger = require('./middlewares/requestLogger');
const jsonErrorHandler = require('./middlewares/jsonErrorHandler'); // NEW
const errorLogger = require('./middlewares/errorLogger');
const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');

const app = express();

app.use(express.json());
app.use(jsonErrorHandler);
app.use(requestLogger);

app.use('/status', statusRoute); // show in the browser using http://localhost:5000/status
app.use('/api', routes);

app.use(notFound);
app.use(errorLogger);
app.use(errorHandler);

module.exports = app;
