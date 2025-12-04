const ApiError = require('../utils/ApiError');
const Project = require('../models/mongo/Project');
const projectRepo = require('../repositories/mongo/projectRepository');
const teamRepo = require('../repositories/mongo/teamRepository');
const { SqlProject, SqlTask } = require('../models/sql');
const validateObjectId = require('../utils/validateObjectId');
const { cleanMongoValidation, handleSqlError } = require('../utils/errorUtils');

// ----------- VALIDATION HELPERS -----------

const validateTeamMembers = async (memberIds = []) => {
  if (!Array.isArray(memberIds) || memberIds.length === 0) return;

  memberIds.forEach((id) => validateObjectId(id));

  const members = await teamRepo.getMembersByIds(memberIds);
  if (members.length !== memberIds.length) {
    throw new ApiError('One or more team members do not exist', 400);
  }
};

const validateDeadline = (deadline) => {
  if (!deadline) return;

  const date = new Date(deadline);
  if (isNaN(date.getTime())) throw new ApiError('Invalid deadline date format', 400);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (date < today) throw new ApiError('Deadline cannot be in the past', 400);
};

// ----------- SERVICE LOGIC -----------

exports.createProject = async (payload) => {
  if (!payload?.title) throw new ApiError('Project title is required', 400);

  // Normalize teamMembers
  if (payload.teamMembers !== undefined) {
    if (!Array.isArray(payload.teamMembers)) {
      payload.teamMembers = [payload.teamMembers];
    }

    payload.teamMembers = payload.teamMembers.filter((id) => id && id.trim().length > 0);
    if (payload.teamMembers.length === 0) delete payload.teamMembers;
  }

  validateDeadline(payload.deadline);

  // Manual validation before saving
  try {
    const temp = new Project(payload);
    await temp.validate();
  } catch (err) {
    cleanMongoValidation(err);
  }

  if (payload.teamMembers) {
    await validateTeamMembers(payload.teamMembers);
  }

  // Save MONGO
  let mongoProject;
  try {
    mongoProject = await projectRepo.createProject(payload);
  } catch (err) {
    if (err.code === 11000) throw new ApiError('A project with this title already exists', 409);
    throw err;
  }

  // Save SQL copy
  try {
    await SqlProject.create({
      id: mongoProject._id.toString(),
      title: mongoProject.title,
    });
  } catch (err) {
    handleSqlError(err);
  }

  return mongoProject;
};

exports.getAllProjects = async () => {
  const projects = await projectRepo.getAllProjects();
  if (!projects.length) throw new ApiError('No projects found', 404);
  return projects;
};

exports.getProject = async (id) => {
  validateObjectId(id);

  const project = await projectRepo.getProjectById(id);
  if (!project) throw new ApiError('Project not found', 404);

  return project;
};

exports.updateProject = async (id, payload) => {
  validateObjectId(id);

  if (!payload || Object.keys(payload).length === 0) {
    throw new ApiError('No update data provided', 400);
  }

  // Handle deadline
  if (payload.deadline === '') {
    delete payload.deadline;
  } else if (payload.deadline !== undefined) {
    validateDeadline(payload.deadline);
  }

  // Normalize description
  if (payload.description === '') payload.description = '';

  // Normalize teamMembers
  if (payload.teamMembers !== undefined) {
    if (!Array.isArray(payload.teamMembers)) {
      payload.teamMembers = [payload.teamMembers];
    }

    payload.teamMembers = payload.teamMembers.filter((id) => id && id.trim().length > 0);

    if (payload.teamMembers.length > 0) {
      payload.teamMembers.forEach((id) => validateObjectId(id));
      await validateTeamMembers(payload.teamMembers);
    }
  }

  // Validate before saving
  try {
    const existing = await Project.findById(id);
    if (!existing) throw new ApiError('Project not found', 404);

    Object.assign(existing, payload);
    await existing.validate();
  } catch (err) {
    cleanMongoValidation(err);
  }

  // Update MONGO
  const updated = await projectRepo.updateProjectById(id, payload);
  if (!updated) throw new ApiError('Project not found', 404);

  // Update SQL
  try {
    await SqlProject.update({ title: updated.title }, { where: { id } });
  } catch (err) {
    handleSqlError(err);
  }

  return updated;
};

exports.deleteProject = async (id) => {
  validateObjectId(id);

  const deleted = await projectRepo.deleteProjectById(id);
  if (!deleted) throw new ApiError('Project not found', 404);

  // Delete from SQL
  try {
    await SqlProject.destroy({ where: { id } });
    await SqlTask.destroy({ where: { projectId: id } });
  } catch (err) {
    handleSqlError(err);
  }

  return { message: 'Project deleted successfully', id };
};
