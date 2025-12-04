const ApiError = require('../utils/ApiError');
const teamRepo = require('../repositories/mongo/teamRepository');
const projectRepo = require('../repositories/mongo/projectRepository');
const taskRepo = require('../repositories/mongo/taskRepository');

const createMember = async (payload) => {
  if (!payload.name || !payload.role) {
    throw new ApiError('Name and role are required', 400);
  }

  try {
    return await teamRepo.createMember(payload);
  } catch (err) {
    if (err.name === 'ValidationError') {
      throw new ApiError('Invalid member data', 400, err);
    }
    throw err;
  }
};

const getMembers = async () => {
  const members = await teamRepo.getMembers();
  if (!members.length) throw new ApiError('No team members found', 404);
  return members;
};

const getMember = async (id) => {
  const member = await teamRepo.getMemberById(id);
  if (!member) throw new ApiError(`No team member found with ID: ${id}`, 404);
  return member;
};

const updateMember = async (id, payload) => {
  const member = await teamRepo.updateMemberById(id, payload);
  if (!member) throw new ApiError(`Cannot update. No team member found with ID: ${id}`, 404);
  return member;
};

const deleteMember = async (id) => {
  const member = await teamRepo.getMemberById(id);
  if (!member) throw new ApiError(`Cannot delete. No team member found with ID: ${id}`, 404);

  await projectRepo.removeMemberFromAllProjects(id);

  await taskRepo.removeMemberFromTasks(id);

  await teamRepo.deleteMemberById(id);

  return {
    message: 'Member deleted successfully',
    id: member._id,
  };
};

module.exports = {
  createMember,
  getMembers,
  getMember,
  updateMember,
  deleteMember,
};
