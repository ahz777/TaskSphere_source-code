// src/routes/teamRoutes.js
const express = require('express');
const teamController = require('../controllers/teamController');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(teamController.getMembers))
  .post(asyncHandler(teamController.createMember));

router
  .route('/:id')
  .get(asyncHandler(teamController.getMember))
  .patch(asyncHandler(teamController.updateMember))
  .delete(asyncHandler(teamController.deleteMember));

module.exports = router;
