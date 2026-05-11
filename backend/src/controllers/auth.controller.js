const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

// Register Controller
async function userRegistrerController(req, res) {
  const { email, name, password } = req.body;

  const isUserExist = await userModel.findOne({
    email: email,
  });

  if (isUserExist) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  const user = await userModel.create({
    email,
    name,
    password,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 2 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    message: "User registered successfully",
    token,
    expiresIn: "2d",
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    tokenType: "Bearer",
  });
}

// Login Controller
async function userLoginController(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({
    email: email,
  });

  if (!user) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }

  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 2 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    message: "User logged in successfully",
    token,
    expiresIn: "2d",
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    tokenType: "Bearer",
  });
}

module.exports = {
  userRegistrerController,
  userLoginController,
};
