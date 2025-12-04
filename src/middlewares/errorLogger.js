const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../../logs');
const errorFile = path.join(logsDir, 'error.log');

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const errorLogger = (err, req, res, next) => {
  const status = err.statusCode || 500;

  const normalizedStack = err.stack ? err.stack.replace(/\\/g, '/') : '';

  const filteredLines = normalizedStack.split('\n').filter((line) => line.includes('/src/'));

  const cleanedLines = filteredLines.map((line) => {
    const idx = line.indexOf('/src/');
    return '    ' + line.slice(idx);
  });

  const log = `${new Date().toISOString()} [${status}] ${req.method} ${req.originalUrl}
${err.name}: ${err.message}
${cleanedLines.join('\n')}

`;

  fs.appendFile(errorFile, log, (fsErr) => {
    if (fsErr) console.error('Failed to write error log:', fsErr);
  });
  console.error(log);

  if (err instanceof Error) {
    return next(err);
  }
};

module.exports = errorLogger;
