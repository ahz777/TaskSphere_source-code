const { Sequelize } = require('sequelize');
const config = require('./index');

const sequelize = new Sequelize(config.sql.database, config.sql.username, config.sql.password, {
  host: config.sql.host,
  port: config.sql.port,
  dialect: config.sql.dialect,
  logging: false,
});

const connectSql = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to SQL database');
  } catch (err) {
    console.error('Failed to connect to SQL database:', err.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectSql };
