const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../../logs');
const requestLogPath = path.join(logsDir, 'request.log');

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

let totalRequests = 0;
const startedAt = Date.now();

const requestLogger = (req, res, next) => {
  totalRequests += 1;
  const log = `${new Date().toISOString()} ${req.method} ${req.originalUrl} [${res.statusCode}]\n`;

  fs.appendFile(requestLogPath, log, (err) => {
    if (err) console.error('Failed to write request log:', err.message);
  });

  req.app.locals.stats = {
    totalRequests,
    uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
  };

  console.log(log);

  next();
};

module.exports = requestLogger;
