import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserApplications = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        // Fetch all applications
        const res = await fetch("http://localhost:5000/api/application");
        const data = await res.json();

        if (data.success) {
          // Filter applications for current user
          // For now, we'll use a placeholder user ID since we don't have proper auth
          // In a real app, you'd get this from the token or auth context
          const userId = "507f1f77bcf86cd799439011"; // Placeholder
          const userApplications = data.data.filter(
            (app) => app.user === userId,
          );

          // Fetch job details for each application
          const applicationsWithJobs = await Promise.all(
            userApplications.map(async (app) => {
              try {
                const jobRes = await fetch(
                  `http://localhost:5000/api/jobs/${app.job}`,
                );
                const jobData = await jobRes.json();
                return {
                  ...app,
                  jobDetails: jobData.success ? jobData.data : null,
                };
              } catch (error) {
                return {
                  ...app,
                  jobDetails: null,
                };
              }
            }),
          );

          setApplications(applicationsWithJobs);
        }
      } catch (error) {
        console.error("Error fetching applications:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserApplications();
  }, [navigate]);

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
        setApplications(applications.filter((app) => app.id !== applicationId));
      } else {
        alert(data.message || "Failed to delete application");
      }
    } catch (error) {
      console.error("Error deleting application:", error);
      alert("Something went wrong while deleting the application");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600">
          Loading your applications...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Applications</h1>
        <p className="text-gray-600 mt-1">
          Track the status of your job applications
        </p>
      </div>

      {/* Applications */}
      <div className="max-w-7xl mx-auto">
        {applications.length > 0 ? (
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
                <tr>
                  <th className="p-4">Job Details</th>
                  <th className="p-4">Applied Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Resume</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((application) => (
                  <tr
                    key={application.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-4">
                      {application.jobDetails ? (
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {application.jobDetails.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {application.jobDetails.company}
                          </p>
                          <p className="text-sm text-gray-500">
                            {application.jobDetails.location}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            Job Not Found
                          </h3>
                          <p className="text-sm text-gray-500">
                            Job ID: {application.job}
                          </p>
                        </div>
                      )}
                    </td>

                    <td className="p-4 text-gray-600">
                      {new Date(application.appliedAt).toLocaleDateString()}
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                          application.status,
                        )}`}
                      >
                        {application.status}
                      </span>
                    </td>

                    {/* Resume */}
                    <td className="p-4">
                      <button
                        onClick={() =>
                          downloadResume(application.id, `my_resume.pdf`)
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
                        Download
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => deleteApplication(application.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">
              You haven't applied to any jobs yet
            </div>
            <button
              onClick={() => navigate("/jobs")}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
            >
              Browse Jobs
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyApplications;
