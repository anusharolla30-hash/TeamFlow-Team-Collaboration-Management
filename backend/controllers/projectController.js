
const Project = require("../models/Project");
const Task = require("../models/Task");

// CREATE PROJECT
exports.createProject = async (req, res) => {
  try {
    const { name, description, members, status, deadline } = req.body;

    if (!name || !deadline) {
      return res.status(400).json({
        success: false,
        message: "Project name and deadline are required"
      });
    }

    if (new Date(deadline) <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Deadline must be in the future"
      });
    }

    const project = await Project.create({
      name,
      description,
      manager: req.user.id,
      members: [req.user.id, ...(members || [])],
      status: status || "Planning",
      deadline
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to create project"
    });
  }
};

// GET PROJECTS
exports.getProjects = async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === "Manager") {
      filter = { manager: req.user.id };
    } else if (req.user.role === "Team Member") {
      filter = { members: req.user.id };
    }

    const projects = await Project.find(filter)
      .populate("manager", "name email")
      .populate("members", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch projects"
    });
  }
};

// GET SINGLE PROJECT
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("manager", "name email")
      .populate("members", "name email role");

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    const allowed =
      req.user.role === "Admin" ||
      project.manager._id.toString() === req.user.id.toString() ||
      project.members.some(
        member => member._id.toString() === req.user.id.toString()
      );

    if (!allowed) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    res.status(200).json({
      success: true,
      project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch project"
    });
  }
};

// UPDATE PROJECT
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    if (
      req.user.role !== "Admin" &&
      project.manager.toString() !== req.user.id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Only the project manager or administrator can update this project"
      });
    }

    const allowedFields = [
      "name",
      "description",
      "members",
      "status",
      "deadline"
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        project[field] = req.body[field];
      }
    });

    await project.save();

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update project"
    });
  }
};

// DELETE PROJECT
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    if (
      req.user.role !== "Admin" &&
      project.manager.toString() !== req.user.id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Only the project manager or administrator can delete this project"
      });
    }

    await Task.deleteMany({ project: project._id });
    await project.deleteOne();

    res.status(200).json({
      success: true,
      message: "Project and its tasks deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to delete project"
    });
  }
};
