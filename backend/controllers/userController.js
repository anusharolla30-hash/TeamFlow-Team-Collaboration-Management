const User = require("../models/User");

// GET USERS
exports.getUsers = async (req, res) => {
  try {
    let filter = {};

    // Managers can assign tasks to team members.
    // Administrators can view all users.
    if (req.user.role === "Manager") {
      filter.role = "Team Member";
    }

    const users = await User.find(filter)
      .select("name email role")
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch users"
    });
  }
};