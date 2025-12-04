const Task = require('../../models/mongo/Task');

const createTask = (data) => Task.create(data);

const getTasks = (filter = {}) => Task.find(filter).populate('project').populate('assignedMember');

const getTaskById = (id) => Task.findById(id).populate('project').populate('assignedMember');

const updateTaskByIdRaw = (id, data) =>
  Task.findByIdAndUpdate(id, data, { new: true, runValidators: true });

const updateTaskById = (id, data) =>
  Task.findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate('project')
    .populate('assignedMember');

const deleteTaskById = (id) => Task.findByIdAndDelete(id);

const removeMemberFromTasks = async (memberId) =>
  Task.updateMany({ assignedMember: memberId }, { $unset: { assignedMember: '' } });

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTaskByIdRaw,
  updateTaskById,
  deleteTaskById,
  removeMemberFromTasks,
};
