const projectService = require('../services/projectService');

exports.createProject = async (req, res) => {
  const project = await projectService.createProject(req.body);
  res.status(201).json(project);
};

exports.getAllProjects = async (req, res) => {
  const projects = await projectService.getAllProjects();
  res.json(projects);
};

exports.getProject = async (req, res) => {
  const project = await projectService.getProject(req.params.id);
  res.json(project);
};

exports.updateProject = async (req, res) => {
  const updated = await projectService.updateProject(req.params.id, req.body);
  res.json(updated);
};

exports.deleteProject = async (req, res) => {
  const result = await projectService.deleteProject(req.params.id);
  res.json(result);
};
