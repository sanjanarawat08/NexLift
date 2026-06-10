const express = require("express");

const {
  signup,
  login,
  getUserProfile,
} = require("../Controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

router.get("/profile", protect, getUserProfile);

module.exports = router;