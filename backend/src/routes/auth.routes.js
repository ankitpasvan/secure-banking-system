const express = require("express");
const router = express.Router();

const {
  userRegistrerController,
  userLoginController,
} = require("../controllers/auth.controller");

// Register Route
router.post("/register", userRegistrerController);

// Login Route
router.post("/login", userLoginController);

module.exports = router;
