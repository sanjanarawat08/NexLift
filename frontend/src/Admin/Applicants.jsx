import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Applicants() {
  const { jobId } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [jobTitle, setJobTitle] = useState("");

  useEffect(() => {
    const fetchApplicants = async () => {
      console.log("🔍 Fetching applicants for job:", jobId);

      try {
        // Fetch all applications
        const res = await fetch("http://localhost:5000/api/application");
        console.log("📡 API Response status:", res.status);

        const data = await res.json();
        console.log("📊 API Response data:", data);

        if (data.success) {
          console.log("✅ Total applications found:", data.data.length);

          // Show all job IDs in applications for debugging
          const allJobIds = data.data.map((app) => app.job);
          console.log("🏷️ All job IDs in applications:", allJobIds);
          console.log("🎯 Searching for jobId:", jobId);

          // Filter applications for this specific job
          const jobApplicants = data.data.filter((app) => app.job === jobId);
          console.log("👥 Applicants for job", jobId, ":", jobApplicants);

          setApplicants(jobApplicants);

          // Try to get job title
          try {
            const jobRes = await fetch(
              `http://localhost:5000/api/jobs/${jobId}`,
            );
            const jobData = await jobRes.json();
            if (jobData.success) {
              setJobTitle(jobData.data.title);
            }
          } catch (error) {
            console.log("Could not fetch job details");
          }
        } else {
          console.error("❌ API returned error:", data.message);
        }
      } catch (error) {
        console.error("❌ Error fetching applicants:", error);
      } finally {
        setLoading(false);
      }
    };

    if (jobId) {
      console.log("🚀 Starting fetch for jobId:", jobId);
      fetchApplicants();
    } else {
      console.log("⚠️ No jobId provided");
    }
  }, [jobId]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "selected":
        return "bg-green-100 text-green-700";
      case "shortlisted":
        return "bg-blue-100 text-blue-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const downloadResume = async (applicationId, fileName) => {
    try {
      // Show loading state
      console.log("Downloading resume for application:", applicationId);

      // Use backend download endpoint
      const response = await fetch(
        `http://localhost:5000/api/application/${applicationId}/download`,
      );

      if (!response.ok) {
        throw new Error("Failed to download resume");
      }

      // Get the blob
      const blob = await response.blob();

      // Create a blob URL
      const blobUrl = window.URL.createObjectURL(blob);

      // Create a temporary link element
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = fileName || `resume_${applicationId}.pdf`;

      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up the blob URL
      window.URL.revokeObjectURL(blobUrl);

      console.log("Resume downloaded successfully");
    } catch (error) {
      console.error("Error downloading resume:", error);
      alert("Failed to download resume. Please try again.");
    }
  };

  const deleteApplication = async (applicationId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?",
    );
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token") || "admin-token";

      const res = await fetch(
        `http://localhost:5000/api/application/${applicationId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await res.json();

      if (data.success) {
        // Remove application from local state
        setApplicants((prev) => prev.filter((app) => app.id !== applicationId));
      } else {
        alert(data.message || "Failed to delete application");
      }
    } catch (error) {
      console.error("Error deleting application:", error);
      alert("Something went wrong while deleting the application");
    }
  };

  const updateApplicationStatus = async (applicantId, newStatus) => {
    try {
      const token = localStorage.getItem("token") || "admin-token";

      const res = await fetch(
        `http://localhost:5000/api/application/${applicantId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );

      const data = await res.json();

      if (data.success) {
        // Update local state
        setApplicants((prev) =>
          prev.map((app) =>
            app.id === applicantId ? { ...app, status: newStatus } : app,
          ),
        );
      } else {
        alert(data.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Error updating application status:", error);
      alert("Something went wrong");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600">Loading applicants...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Applicants Management
        </h1>
        <p className="text-gray-600 mt-1">
          Manage candidates who applied for this job
        </p>
      </div>

      {/* JOB INFO CARD */}
      <div className="max-w-7xl mx-auto bg-white shadow rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-700">
          {jobTitle || `Job ID: ${jobId}`}
        </h2>
        <p className="text-gray-500 mt-1">
          {applicants.length} applicant{applicants.length !== 1 ? "s" : ""} for
          this position
        </p>
      </div>

      {/* APPLICANTS TABLE */}
      <div className="max-w-7xl mx-auto bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="p-4">Candidate</th>
              <th className="p-4">Email</th>
              <th className="p-4">Resume</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {applicants.map((applicant) => (
              <tr
                key={applicant.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-4 font-medium">{applicant.name}</td>
                <td className="p-4 text-gray-600">{applicant.email}</td>

                {/* Resume */}
                <td className="p-4">
                  <button
                    onClick={() =>
                      downloadResume(
                        applicant.id,
                        `${applicant.name}_resume.pdf`,
                      )
                    }
                    className="inline-flex items-center gap-2 text-blue-600 hover:underline bg-blue-50 px-3 py-1 rounded hover:bg-blue-100 transition"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Download Resume
                  </button>
                </td>

                {/* Status Badge */}
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                      applicant.status,
                    )}`}
                  >
                    {applicant.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="p-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      {applicant.status !== "pending" && (
                        <button
                          onClick={() =>
                            updateApplicationStatus(applicant.id, "pending")
                          }
                          className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
                        >
                          Pending
                        </button>
                      )}

                      {applicant.status !== "shortlisted" && (
                        <button
                          onClick={() =>
                            updateApplicationStatus(applicant.id, "shortlisted")
                          }
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                        >
                          Shortlist
                        </button>
                      )}

                      {applicant.status !== "selected" && (
                        <button
                          onClick={() =>
                            updateApplicationStatus(applicant.id, "selected")
                          }
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                        >
                          Select
                        </button>
                      )}

                      {applicant.status !== "rejected" && (
                        <button
                          onClick={() =>
                            updateApplicationStatus(applicant.id, "rejected")
                          }
                          className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                        >
                          Reject
                        </button>
                      )}
                    </div>

                    {/* Delete Application Button */}
                    <button
                      onClick={() => deleteApplication(applicant.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition"
                    >
                      Delete Application
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {applicants.length === 0 && (
          <p className="text-center py-6 text-gray-500">No applicants found.</p>
        )}
      </div>
    </div>
  );
}

export default Applicants;
