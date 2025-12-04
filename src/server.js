const http = require('http');
const app = require('./app');
const config = require('./config');
const connectMongo = require('./config/mongo');
const { connectSql } = require('./config/sql');
const { syncSqlModels } = require('./models/sql');

const startServer = async () => {
  await connectMongo();
  await connectSql();
  await syncSqlModels();

  const server = http.createServer(app);

  server.listen(config.port, () => {
    console.log(`Server is running on port: ${config.port}`);
  });

  server.on('error', (err) => {
    console.error('Server error:', err.message);
    process.exit(1);
  });
};

startServer();
