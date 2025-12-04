const fs = require('fs');
const path = require('path');

const reportsDir = path.join(__dirname, '../../reports');

if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

const writeJsonReport = (fileName, data) =>
  new Promise((resolve, reject) => {
    const fullPath = path.join(reportsDir, fileName);
    fs.writeFile(fullPath, JSON.stringify(data, null, 2), (err) => {
      if (err) return reject(err);
      resolve(fullPath);
    });
  });

const writeTextReport = (fileName, text) =>
  new Promise((resolve, reject) => {
    const fullPath = path.join(reportsDir, fileName);
    fs.writeFile(fullPath, text, (err) => {
      if (err) return reject(err);
      resolve(fullPath);
    });
  });

module.exports = {
  writeJsonReport,
  writeTextReport,
};
