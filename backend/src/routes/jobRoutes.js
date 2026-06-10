const express = require("express");

const {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
} = require("../Controllers/jobController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllJobs);
router.get("/:id", getJobById);

router.post("/", protect, createJob);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

module.exports = router;