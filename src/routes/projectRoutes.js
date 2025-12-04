// src/routes/projectRoutes.js
const express = require('express');
const projectController = require('../controllers/projectController');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(projectController.getAllProjects))
  .post(asyncHandler(projectController.createProject));

router
  .route('/:id')
  .get(asyncHandler(projectController.getProject))
  .patch(asyncHandler(projectController.updateProject))
  .delete(asyncHandler(projectController.deleteProject));

module.exports = router;
