const express = require("express");
const router = express.Router();

const { getUsers } = require("../controllers/userController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Only logged-in Managers and Administrators can view users.
router.get(
  "/",
  protect,
  authorize("Admin", "Manager"),
  getUsers
);

module.exports = router;