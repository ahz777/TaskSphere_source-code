const dotenv = require('dotenv');

dotenv.config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI,
  sql: {
    dialect: process.env.SQL_DIALECT || 'postgres',
    host: process.env.SQL_HOST || 'localhost',
    port: process.env.SQL_PORT || 5432,
    database: process.env.SQL_DATABASE || 'tasksphere',
    username: process.env.SQL_USERNAME || 'postgres',
    password: process.env.SQL_PASSWORD || '',
  },
};

if (!config.mongoUri) {
  throw new Error('MONGO_URI is not defined');
}

module.exports = config;
