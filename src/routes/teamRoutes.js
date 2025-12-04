const express = require('express');
const teamController = require('../controllers/teamController');

const router = express.Router();

router.route('/').get(teamController.getMembers).post(teamController.createMember);

router
  .route('/:id')
  .get(teamController.getMember)
  .patch(teamController.updateMember)
  .delete(teamController.deleteMember);

module.exports = router;
