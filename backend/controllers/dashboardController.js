
const Project = require("../models/Project");
const Task = require("../models/Task");

exports.getDashboardStats = async (req, res) => {
  try {
    let projectFilter = {};
    let taskFilter = {};

    if (req.user.role === "Manager") {
      projectFilter.manager = req.user.id;

      const projects = await Project.find(projectFilter).select("_id");

      taskFilter.project = {
        $in: projects.map(project => project._id)
      };
    } else if (req.user.role === "Team Member") {
      projectFilter.members = req.user.id;
      taskFilter.assignedTo = req.user.id;
    }

    const [
      totalProjects,
      totalTasks,
      openTasks,
      inProgressTasks,
      completedTasks
    ] = await Promise.all([
      Project.countDocuments(projectFilter),
      Task.countDocuments(taskFilter),
      Task.countDocuments({ ...taskFilter, status: "To Do" }),
      Task.countDocuments({ ...taskFilter, status: "In Progress" }),
      Task.countDocuments({ ...taskFilter, status: "Completed" })
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalProjects,
        totalTasks,
        openTasks,
        inProgressTasks,
        completedTasks
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to load dashboard statistics"
    });
  }
};
