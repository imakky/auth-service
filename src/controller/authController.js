const User = require("../models/userModel");
const Workspace = require("../models/workspaceModel");
const bcrypt = require("bcryptjs");
const {
  generateToken,
  generateRefreshToken,
} = require("../utils/generateToken");

exports.registerUser = async (req, res) => {
  const { name, email, password, workspaceName, role } = req.body;
  try {
    if (!name || !email || !password || !workspaceName) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const workspace = new Workspace({ name: workspaceName });
    await workspace.save();

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      roles: [{ workspace: workspace._id, role }],
    });
    await user.save();

    return res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error, please try again later" });
  }
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(401)
        .json({ message: "User Not Found Please Register" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Wrong Password" });
    }

    const token = generateToken(user._id);
    const refreshToken = generateRefreshToken(user);

    const userInfo = {
      id: user._id,
      name: user.name,
      email: user.email,
      roles: user.roles,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    res.status(200).json({
      user: userInfo,
      token,
      refreshToken,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error, please try again later" });
  }
};
