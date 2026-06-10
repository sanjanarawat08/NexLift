const admin = require("firebase-admin");
const db = admin.firestore();

//
// 👉 CREATE JOB
//
exports.createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      experience,
      salary,
      type,
      description,
      skills,
    } = req.body;

    // ✅ CHECK USER AUTHENTICATION
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login first.",
      });
    }

    // Handle both Firebase UID and admin-token
    const postedBy = req.user.userId || req.user.id; // Firebase UID or admin ID

    const jobData = {
      title,
      company,
      location,
      experience,
      salary,
      type,
      description,
      skills,
      postedBy,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    const jobRef = await db.collection("jobs").add(jobData);

    res.status(201).json({
      success: true,
      message: "Job posted successfully",
      data: {
        id: jobRef.id,
        ...jobData,
      },
    });
  } catch (error) {
    console.error("Create Job Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//
// 👉 GET ALL JOBS
//
exports.getAllJobs = async (req, res) => {
  try {
    const snapshot = await db
      .collection("jobs")
      .orderBy("createdAt", "desc")
      .get();

    const jobs = [];
    snapshot.forEach((doc) => {
      jobs.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    res.status(200).json({
      success: true,
      data: jobs,
    });
  } catch (error) {
    console.error("Get Jobs Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//
// 👉 GET SINGLE JOB
//
exports.getJobById = async (req, res) => {
  try {
    const jobDoc = await db.collection("jobs").doc(req.params.id).get();

    if (!jobDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: jobDoc.id,
        ...jobDoc.data(),
      },
    });
  } catch (error) {
    console.error("Get Job Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//
// 👉 UPDATE JOB
//
exports.updateJob = async (req, res) => {
  try {
    // ✅ CHECK AUTH
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const jobDoc = await db.collection("jobs").doc(req.params.id).get();

    if (!jobDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const jobData = jobDoc.data();

    // ✅ OWNER CHECK - Skip for admin or check proper user ID
    const currentUserId = req.user.userId || req.user.id;
    if (currentUserId !== "admin" && jobData.postedBy !== currentUserId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this job",
      });
    }

    const updateData = {
      ...req.body,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    await db.collection("jobs").doc(req.params.id).update(updateData);

    const updatedDoc = await db.collection("jobs").doc(req.params.id).get();

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      data: {
        id: updatedDoc.id,
        ...updatedDoc.data(),
      },
    });
  } catch (error) {
    console.error("Update Job Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//
// 👉 DELETE JOB
//
exports.deleteJob = async (req, res) => {
  try {
    // ✅ CHECK AUTH
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const jobDoc = await db.collection("jobs").doc(req.params.id).get();

    if (!jobDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const jobData = jobDoc.data();

    // ✅ OWNER CHECK - Skip for admin or check proper user ID
    const currentUserId = req.user.userId || req.user.id;
    if (currentUserId !== "admin" && jobData.postedBy !== currentUserId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this job",
      });
    }

    await db.collection("jobs").doc(req.params.id).delete();

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error("Delete Job Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
