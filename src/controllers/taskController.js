const asyncHandler = require('../utils/asyncHandler');
const taskService = require('../services/taskService');

exports.createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body);
  res.status(201).json(task);
});

exports.getTasks = asyncHandler(async (req, res) => {
  const tasks = await taskService.getTasks(req.query);
  res.json(tasks);
});

exports.getTask = asyncHandler(async (req, res) => {
  const task = await taskService.getTask(req.params.id);
  res.json(task);
});

exports.updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body);
  res.json(task);
});

exports.deleteTask = asyncHandler(async (req, res) => {
  const result = await taskService.deleteTask(req.params.id);
  res.status(200).json(result);
});
