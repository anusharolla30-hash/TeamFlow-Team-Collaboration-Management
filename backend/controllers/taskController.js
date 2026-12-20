
const Task = require("../models/Task");
const Project = require("../models/Project");
const User = require("../models/User");

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      project,
      assignedTo,
      priority,
      dueDate
    } = req.body;

    if (!title || !project || !assignedTo || !dueDate) {
      return res.status(400).json({
        success: false,
        message: "Title, project, assigned user and due date are required"
      });
    }

    if (new Date(dueDate) <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Due date must be in the future"
      });
    }

    const selectedProject = await Project.findById(project);

    if (!selectedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    if (
      req.user.role !== "Admin" &&
      selectedProject.manager.toString() !== req.user.id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Only the project manager or administrator can assign tasks"
      });
    }

    const member = await User.findById(assignedTo);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Assigned user not found"
      });
    }

    if (
      !selectedProject.members.some(
        id => id.toString() === assignedTo
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Assigned user must be a member of this project"
      });
    }

    const task = await Task.create({
      title,
      description,
      project,
      assignedTo,
      assignedBy: req.user.id,
      priority: priority || "Medium",
      dueDate
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to create task"
    });
  }
};

// GET TASKS
exports.getTasks = async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === "Team Member") {
      filter.assignedTo = req.user.id;
    } else if (req.user.role === "Manager") {
      const projects = await Project.find({
        manager: req.user.id
      }).select("_id");

      filter.project = {
        $in: projects.map(project => project._id)
      };
    }

    const tasks = await Task.find(filter)
      .populate("project", "name")
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch tasks"
    });
  }
};

// GET SINGLE TASK
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("project", "name manager members")
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email");

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const project = task.project;

    const allowed =
      req.user.role === "Admin" ||
      project.manager.toString() === req.user.id.toString() ||
      task.assignedTo._id.toString() === req.user.id.toString();

    if (!allowed) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch task"
    });
  }
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const project = await Project.findById(task.project);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Related project not found"
      });
    }

    const isManager =
      req.user.role === "Admin" ||
      project.manager.toString() === req.user.id.toString();

    const isAssignee =
      task.assignedTo.toString() === req.user.id.toString();

    if (!isManager && !isAssignee) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    if (!isManager) {
      const requestedFields = Object.keys(req.body);

      if (
        requestedFields.length !== 1 ||
        requestedFields[0] !== "status"
      ) {
        return res.status(403).json({
          success: false,
          message: "Team members can only update task status"
        });
      }
    }

    const allowedFields = [
      "title",
      "description",
      "assignedTo",
      "priority",
      "status",
      "dueDate"
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        task[field] = req.body[field];
      }
    });

    await task.save();

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update task"
    });
  }
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const project = await Project.findById(task.project);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Related project not found"
      });
    }

    if (
      req.user.role !== "Admin" &&
      project.manager.toString() !== req.user.id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Only the project manager or administrator can delete tasks"
      });
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to delete task"
    });
  }
};
