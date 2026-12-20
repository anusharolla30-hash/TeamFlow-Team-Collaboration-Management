
const express = require("express");
const router = express.Router();

const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require("../controllers/projectController");

const { protect, authorize } = require("../middleware/authMiddleware");

// All routes require login
router.use(protect);

// Create project
router.post(
  "/",
  authorize("Admin", "Manager"),
  createProject
);

// Get all accessible projects
router.get("/", getProjects);

// Get one project
router.get("/:id", getProjectById);

// Update project
router.put(
  "/:id",
  authorize("Admin", "Manager"),
  updateProject
);

// Delete project
router.delete(
  "/:id",
  authorize("Admin", "Manager"),
  deleteProject
);

module.exports = router;
