const db = require("../config/firebase");

// Upload resume to Cloudinary
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "No file uploaded",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume uploaded successfully",
      fileUrl: req.file.path,
      fileName: req.file.originalname,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// APPLY FOR A JOB
exports.applyJob = async (req, res) => {
  try {
    console.log("method called");

    const { name, email, phone, job } = req.body;

    const resume = req.file ? req.file.path : null;

    if (!resume) {
      return res.status(400).json({
        success: false,
        message: "Resume upload failed",
      });
    }

    const user = req.user ? req.user.id : "507f1f77bcf86cd799439011";
    const jobId = job || "default-job-id";

    // rest same...
    // Save to Firebase Firestore
    const applicationRef = await db
      .collection("applications")
      .add(applicationData);
    const application = { id: applicationRef.id, ...applicationData };

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL APPLICATIONS
exports.getApplications = async (req, res) => {
  try {
    const applicationsSnapshot = await db.collection("applications").get();
    const applications = [];

    applicationsSnapshot.forEach((doc) => {
      applications.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    res.status(200).json({
      success: true,
      data: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE APPLICATION
exports.deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if application exists
    const applicationDoc = await db.collection("applications").doc(id).get();

    if (!applicationDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Delete the application
    await db.collection("applications").doc(id).delete();

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting application:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DOWNLOAD RESUME
exports.downloadResume = async (req, res) => {
  try {
    const { id } = req.params;

    // Get application to find resume URL
    const applicationDoc = await db.collection("applications").doc(id).get();

    if (!applicationDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const application = applicationDoc.data();
    const resumeUrl = application.resume;

    if (!resumeUrl) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Fetch the resume from Cloudinary
    const response = await fetch(resumeUrl);

    if (!response.ok) {
      throw new Error("Failed to fetch resume");
    }

    // Get the file data
    const buffer = await response.arrayBuffer();

    // Set appropriate headers
    const contentType =
      response.headers.get("content-type") || "application/pdf";
    res.setHeader("Content-Type", contentType);
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="resume_${id}.pdf"`,
    );
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    // Send the file
    res.send(Buffer.from(buffer));
  } catch (error) {
    console.error("Error downloading resume:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE APPLICATION STATUS
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["pending", "shortlisted", "selected", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    // Update application in Firebase
    await db.collection("applications").doc(id).update({ status });

    // Get updated application
    const updatedDoc = await db.collection("applications").doc(id).get();

    if (!updatedDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const application = { id: updatedDoc.id, ...updatedDoc.data() };

    res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      data: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
