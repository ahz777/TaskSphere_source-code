const asyncHandler = require('../utils/asyncHandler');
const projectService = require('../services/projectService');

exports.createProject = asyncHandler(async (req, res) => {
  const project = await projectService.createProject(req.body);
  res.status(201).json(project);
});

exports.getAllProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.getAllProjects();
  res.json(projects);
});

exports.getProject = asyncHandler(async (req, res) => {
  const project = await projectService.getProject(req.params.id);
  res.json(project);
});

exports.updateProject = asyncHandler(async (req, res) => {
  const project = await projectService.updateProject(req.params.id, req.body);
  res.json(project);
});

exports.deleteProject = asyncHandler(async (req, res) => {
  const result = await projectService.deleteProject(req.params.id);
  res.status(200).json(result);
});
