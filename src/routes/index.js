const express = require('express');
const projectRoutes = require('./projectRoutes');
const taskRoutes = require('./taskRoutes');
const teamRoutes = require('./teamRoutes');
const reportRoutes = require('./reportRoutes');

const router = express.Router();

router.use('/projects', projectRoutes);
router.use('/reports', reportRoutes);
router.use('/tasks', taskRoutes);
router.use('/team', teamRoutes);

module.exports = router;
