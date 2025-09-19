const User = require("../models/userModel");
const Workspace = require("../models/workspaceModel");
const bcrypt = require("bcryptjs");

exports.getUsersByWorkspace = async (req, res) => {
  const { workspaceId } = req.params;

  try {
    const users = await User.find({ "roles.workspace": workspaceId }).select(
      "-password"
    );
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.assignRole = async (req, res) => {
  const { userId, workspaceId, role } = req.body;

  if (!["Admin", "Manager", "Member"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const existingRoleIndex = user.roles.findIndex(
      (r) => r.workspace.toString() === workspaceId
    );

    if (existingRoleIndex >= 0) {
      user.roles[existingRoleIndex].role = role;
    } else {
      user.roles.push({ workspace: workspaceId, role });
    }

    await user.save();
    res.json({ message: "Role assigned successfully", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateUser = async (req, res) => {
  const { userId } = req.params;
  const { name, password } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (name) user.name = name;
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      user.password = hashedPassword;
    }

    await user.save();
    res.status(201).json({ message: "User updated", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  const { userId } = req.params;

  try {
    await User.findByIdAndDelete(userId);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
