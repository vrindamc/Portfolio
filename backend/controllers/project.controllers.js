const Project = require("../models/projects.models.js");

const getProject = async (_req, res) => {
  try {
    const projects = await Project.find();
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

const createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(200).json({
      message: "project created successfully",
      project: project,
    });
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).json({
      message: "Project updated Successfully",
      project: project,
    });
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

const getProjectById = async (req, res) => {
  try {
    const projects = await Project.findById(req.params.id);
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      messages: error.message,
    });
  }
};

const deleteProject = async (req, res) => {
  try {
    const projects = await Project.findByIdAndDelete(req.params.id);
    res.status(200).json(projects, "Project Deleted Successfully");
  } catch {
    res.status(500).json({
      messages: error.message,
    });
  }
};

module.exports = {
  getProject,
  createProject,
  updateProject,
  getProjectById,
  deleteProject,
};
