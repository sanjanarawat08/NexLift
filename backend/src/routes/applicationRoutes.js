const express = require("express");

const {
  applyJob,
  getApplications,
  updateStatus,
} = require("../controllers/applicationController");

const upload = require("../middleware/upload");

const router = express.Router();

// Apply Job + Resume Upload
router.post("/", upload.single("resume"), applyJob);

// Get All Applicants
router.get("/", getApplications);

// Update Status
router.put("/:id", updateStatus);

module.exports = router;