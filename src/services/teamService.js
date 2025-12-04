const ApiError = require('../utils/ApiError');
const teamRepo = require('../repositories/mongo/teamRepository');
const projectRepo = require('../repositories/mongo/projectRepository');
const taskRepo = require('../repositories/mongo/taskRepository');
const validateObjectId = require('../utils/validateObjectId');
const { cleanMongoValidation } = require('../utils/errorUtils');

// ---------------- CREATE MEMBER ----------------

exports.createMember = async (payload) => {
  if (!payload?.name || !payload?.role) {
    throw new ApiError('Name and role are required', 400);
  }

  try {
    return await teamRepo.createMember(payload);
  } catch (err) {
    cleanMongoValidation(err);
  }
};

// ---------------- GET ALL MEMBERS ----------------

exports.getMembers = async () => {
  const members = await teamRepo.getMembers();
  if (!members.length) throw new ApiError('No team members found', 404);
  return members;
};

// ---------------- GET ONE MEMBER ----------------

exports.getMember = async (id) => {
  validateObjectId(id);

  const member = await teamRepo.getMemberById(id);
  if (!member) throw new ApiError('Team member not found', 404);

  return member;
};

// ---------------- UPDATE MEMBER ----------------

exports.updateMember = async (id, payload) => {
  validateObjectId(id);

  try {
    const updated = await teamRepo.updateMemberById(id, payload);
    if (!updated) throw new ApiError('Team member not found', 404);
    return updated;
  } catch (err) {
    cleanMongoValidation(err);
  }
};

// ---------------- DELETE MEMBER ----------------

exports.deleteMember = async (id) => {
  validateObjectId(id);

  const member = await teamRepo.getMemberById(id);
  if (!member) throw new ApiError('Team member not found', 404);

  // Remove member from all projects
  await projectRepo.removeMemberFromAllProjects(id);

  // Remove member from tasks
  await taskRepo.removeMemberFromTasks(id);

  // Delete member
  await teamRepo.deleteMemberById(id);

  return {
    message: 'Member deleted successfully',
    id,
  };
};
