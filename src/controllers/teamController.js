const teamService = require('../services/teamService');

exports.createMember = async (req, res) => {
  const member = await teamService.createMember(req.body);
  res.status(201).json(member);
};

exports.getMembers = async (req, res) => {
  const members = await teamService.getMembers();
  res.json(members);
};

exports.getMember = async (req, res) => {
  const member = await teamService.getMember(req.params.id);
  res.json(member);
};

exports.updateMember = async (req, res) => {
  const member = await teamService.updateMember(req.params.id, req.body);
  res.json(member);
};

exports.deleteMember = async (req, res) => {
  const result = await teamService.deleteMember(req.params.id);
  res.json(result);
};
