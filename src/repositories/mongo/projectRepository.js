const Project = require('../../models/mongo/Project');

const createProject = (data) => Project.create(data);

const getAllProjects = () => Project.find().populate('teamMembers');

const getProjectById = (id) => Project.findById(id).populate('teamMembers');

const updateProjectById = (id, data) =>
  Project.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate('teamMembers');

const deleteProjectById = (id) => Project.findByIdAndDelete(id);

const removeMemberFromAllProjects = async (memberId) =>
  Project.updateMany({ teamMembers: memberId }, { $pull: { teamMembers: memberId } });

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProjectById,
  deleteProjectById,
  removeMemberFromAllProjects,
};
