const ApiError = require('../utils/ApiError');
const Project = require('../models/mongo/Project');
const projectRepo = require('../repositories/mongo/projectRepository');
const teamRepo = require('../repositories/mongo/teamRepository');
const { SqlProject, SqlTask } = require('../models/sql');
const validateObjectId = require('../utils/validateObjectId');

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
  if (isNaN(date.getTime())) {
    throw new ApiError('Invalid deadline date format', 400);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (date < today) {
    throw new ApiError('Deadline cannot be in the past', 400);
  }
};

const createProject = async (payload) => {
  if (!payload || !payload.title) {
    throw new ApiError('Project title is required', 400);
  }

  if (payload.teamMembers !== undefined) {
    if (!Array.isArray(payload.teamMembers)) {
      payload.teamMembers = [payload.teamMembers];
    }

    payload.teamMembers = payload.teamMembers.filter((id) => id && id.trim().length > 0);

    if (payload.teamMembers.length === 0) {
      delete payload.teamMembers;
    }
  }

  validateDeadline(payload.deadline);

  try {
    const temp = new Project(payload);
    await temp.validate();
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msg = Object.values(err.errors)[0].message;
      throw new ApiError(msg, 400);
    }
    throw err;
  }

  if (payload.teamMembers) {
    await validateTeamMembers(payload.teamMembers);
  }

  let mongoProject;
  try {
    mongoProject = await projectRepo.createProject(payload);
  } catch (err) {
    if (err.code === 11000) {
      throw new ApiError('A project with this title already exists', 409);
    }
    throw err;
  }

  await SqlProject.create({
    id: mongoProject._id.toString(),
    title: mongoProject.title,
  });

  return mongoProject;
};

const getAllProjects = async () => {
  const projects = await projectRepo.getAllProjects();
  if (!projects.length) throw new ApiError('No projects found', 404);
  return projects;
};

const getProject = async (id) => {
  validateObjectId(id);

  const project = await projectRepo.getProjectById(id);
  if (!project) throw new ApiError(`No project found with ID: ${id}`, 404);

  return project;
};

const updateProject = async (id, payload) => {
  validateObjectId(id);

  if (!payload || Object.keys(payload).length === 0) {
    throw new ApiError('No update data provided', 400);
  }

  if (payload.deadline === '') {
    delete payload.deadline;
  } else if (payload.deadline !== undefined) {
    validateDeadline(payload.deadline);
  }

  if (payload.description === '') {
    payload.description = '';
  }

  if (payload.teamMembers !== undefined) {
    if (!Array.isArray(payload.teamMembers)) {
      payload.teamMembers = [payload.teamMembers];
    }

    payload.teamMembers = payload.teamMembers.filter((id) => id && id.trim().length > 0);

    if (payload.teamMembers.length === 0) {
      payload.teamMembers = [];
    } else {
      payload.teamMembers.forEach((id) => validateObjectId(id));
      await validateTeamMembers(payload.teamMembers);
    }
  }

  try {
    const temp = await Project.findById(id);
    if (!temp) throw new ApiError(`Cannot update. No project found with ID: ${id}`, 404);

    Object.assign(temp, payload);
    await temp.validate();
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msg = Object.values(err.errors)[0].message;
      throw new ApiError(msg, 400);
    }
    throw err;
  }

  const updated = await projectRepo.updateProjectById(id, payload);
  if (!updated) throw new ApiError(`Cannot update. No project found with ID: ${id}`, 404);

  await SqlProject.update({ title: updated.title }, { where: { id } });

  return updated;
};

const deleteProject = async (id) => {
  validateObjectId(id);

  const deleted = await projectRepo.deleteProjectById(id);
  if (!deleted) throw new ApiError(`Cannot delete. No project found with ID: ${id}`, 404);

  await SqlProject.destroy({ where: { id } });
  await SqlTask.destroy({ where: { projectId: id } });

  return {
    message: 'Project deleted successfully',
    id,
  };
};

module.exports = {
  createProject,
  getAllProjects,
  getProject,
  updateProject,
  deleteProject,
};
