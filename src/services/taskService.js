const ApiError = require('../utils/ApiError');
const validateObjectId = require('../utils/validateObjectId');

const taskRepo = require('../repositories/mongo/taskRepository');
const projectRepo = require('../repositories/mongo/projectRepository');
const teamRepo = require('../repositories/mongo/teamRepository');

const { SqlTask } = require('../models/sql');

const validateDueDate = (dueDate) => {
  if (!dueDate) return;

  const date = new Date(dueDate);
  if (isNaN(date.getTime())) {
    throw new ApiError('Invalid due date format', 400);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (date < today) {
    throw new ApiError('Due date cannot be in the past', 400);
  }
};

const createTask = async (payload) => {
  if (!payload || !payload.project || !payload.assignedMember) {
    throw new ApiError('project and assignedMember are required', 400);
  }

  validateObjectId(payload.project);
  validateObjectId(payload.assignedMember);

  validateDueDate(payload.dueDate);

  const projectExists = await projectRepo.getProjectById(payload.project);
  if (!projectExists) throw new ApiError('Project not found for task', 400);

  const memberExists = await teamRepo.getMemberById(payload.assignedMember);
  if (!memberExists) throw new ApiError('Assigned member not found', 400);

  let mongoTask;
  try {
    mongoTask = await taskRepo.createTask(payload);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msg = Object.values(err.errors)[0].message;
      throw new ApiError(msg, 400);
    }
    throw err;
  }

  await SqlTask.create({
    id: mongoTask._id.toString(),
    title: mongoTask.title,
    status: mongoTask.status,
    projectId: mongoTask.project.toString(),
  });

  return mongoTask;
};

const getTasks = async (query) => {
  const filter = {};

  if (query.projectId) {
    validateObjectId(query.projectId);
    filter.project = query.projectId;
  }

  if (query.status) {
    const validStatuses = ['todo', 'in-progress', 'done'];
    if (!validStatuses.includes(query.status)) {
      throw new ApiError('Invalid task status filter', 400);
    }
    filter.status = query.status;
  }

  return taskRepo.getTasks(filter);
};

const getTask = async (id) => {
  validateObjectId(id);

  const task = await taskRepo.getTaskById(id);
  if (!task) throw new ApiError(`No task found with ID: ${id}`, 404);

  return task;
};

const updateTask = async (id, payload) => {
  validateObjectId(id);

  if (!payload || Object.keys(payload).length === 0) {
    throw new ApiError('No update data provided', 400);
  }

  if (payload.project) {
    validateObjectId(payload.project);
    const proj = await projectRepo.getProjectById(payload.project);
    if (!proj) throw new ApiError('Project not found for task', 400);
  }

  if (payload.assignedMember) {
    validateObjectId(payload.assignedMember);
    const member = await teamRepo.getMemberById(payload.assignedMember);
    if (!member) throw new ApiError('Assigned member not found', 400);
  }

  if (payload.dueDate === '') {
    delete payload.dueDate;
  } else if (payload.dueDate !== undefined) {
    validateDueDate(payload.dueDate);
  }

  try {
    const temp = await taskRepo.getTaskById(id);
    if (!temp) throw new ApiError(`Cannot update. No task found with ID: ${id}`, 404);

    Object.assign(temp, payload);
    await temp.validate();
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msg = Object.values(err.errors)[0].message;
      throw new ApiError(msg, 400);
    }
    throw err;
  }

  const updatedRaw = await taskRepo.updateTaskByIdRaw(id, payload);
  if (!updatedRaw) throw new ApiError(`Cannot update. No task found with ID: ${id}`, 404);

  const projectIdString = updatedRaw.project?.toString();

  await SqlTask.update(
    {
      title: updatedRaw.title,
      status: updatedRaw.status,
      projectId: projectIdString,
    },
    { where: { id: updatedRaw._id.toString() } }
  );

  const updated = await taskRepo.getTaskById(id);
  return updated;
};

const deleteTask = async (id) => {
  validateObjectId(id);

  const deleted = await taskRepo.deleteTaskById(id);
  if (!deleted) throw new ApiError(`Cannot delete. No task found with ID: ${id}`, 404);

  await SqlTask.destroy({ where: { id } });

  return {
    message: 'Task deleted successfully',
    id,
  };
};

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
};
