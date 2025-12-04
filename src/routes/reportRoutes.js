const express = require('express');
const reportController = require('../controllers/reportController');

const router = express.Router();

router.get('/tasks', reportController.generateTaskReport);

module.exports = router;
