
const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const { protect, authorize } = require("../middleware/authMiddleware");

// All task routes require authentication
router.use(protect);

// Create task
router.post(
  "/",
  authorize("Admin", "Manager"),
  createTask
);

// Get all accessible tasks
router.get("/", getTasks);

// Get one task
router.get("/:id", getTaskById);

// Update task
router.put("/:id", updateTask);

// Delete task
router.delete(
  "/:id",
  authorize("Admin", "Manager"),
  deleteTask
);

module.exports = router;
