const asyncHandler = require('../utils/asyncHandler');
const teamService = require('../services/teamService');

exports.createMember = asyncHandler(async (req, res) => {
  const member = await teamService.createMember(req.body);
  res.status(201).json(member);
});

exports.getMembers = asyncHandler(async (req, res) => {
  const members = await teamService.getMembers();
  res.json(members);
});

exports.getMember = asyncHandler(async (req, res) => {
  const member = await teamService.getMember(req.params.id);
  res.json(member);
});

exports.updateMember = asyncHandler(async (req, res) => {
  const member = await teamService.updateMember(req.params.id, req.body);
  res.json(member);
});

exports.deleteMember = asyncHandler(async (req, res) => {
  const result = await teamService.deleteMember(req.params.id);
  res.status(200).json(result);
});
