const express = require('express');
const path = require('path');
const fs = require('fs');
const config = require('../config');

const router = express.Router();

const templatePath = path.join(__dirname, '..', 'views', 'status.html');
let statusTemplate = '';

try {
  statusTemplate = fs.readFileSync(templatePath, 'utf-8');
} catch (err) {
  console.error('Failed to load status template:', err.message);
  statusTemplate = '<h1>Status page unavailable</h1>';
}

router.get('/', (req, res) => {
  const stats = req.app.locals.stats || { totalRequests: 0, uptimeSeconds: 0 };

  const html = statusTemplate
    .replace(/{{\s*env\s*}}/g, config.env)
    .replace(/{{\s*uptime\s*}}/g, stats.uptimeSeconds.toString())
    .replace(/{{\s*totalRequests\s*}}/g, stats.totalRequests.toString());

  res.setHeader('Content-Type', 'text/html');
  res.send(html);
});

module.exports = router;
