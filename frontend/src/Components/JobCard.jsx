import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function JobCard({
  id,
  title,
  company,
  location,
  experience,
  salary,
  type = "Full Time",
  workMode,
  description,
  skills,
  postedAt,
  showActions = true,
  adminView = false,
}) {
  const navigate = useNavigate();
  const [hasApplied, setHasApplied] = useState(false);
  const [checkingApplication, setCheckingApplication] = useState(false);

  // Check if user has already applied to this job
  useEffect(() => {
    const checkApplication = async () => {
      if (!id || adminView) return;

      setCheckingApplication(true);
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        // Fetch all applications
        const res = await fetch("http://localhost:5000/api/application");
        const data = await res.json();

        if (data.success) {
          // Check if current user has applied to this job
          // For now, we'll use a placeholder user ID
          const userId = "507f1f77bcf86cd799439011";
          const userApplication = data.data.find(
            (app) => app.user === userId && app.job === id,
          );
          setHasApplied(!!userApplication);
        }
      } catch (error) {
        console.error("Error checking application:", error);
      } finally {
        setCheckingApplication(false);
      }
    };

    checkApplication();
  }, [id, adminView]);

  const getSalaryDisplay = (salary) => {
    if (!salary) return "Competitive";
    if (salary.includes("LPA") || salary.includes("per annum")) {
      return `💰 ${salary}`;
    }
    return `💰 ${salary}/year`;
  };

  const getTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case "full-time":
        return "bg-blue-100 text-blue-700";
      case "part-time":
        return "bg-yellow-100 text-yellow-700";
      case "internship":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getExperienceColor = (experience) => {
    switch (experience?.toLowerCase()) {
      case "fresher":
        return "bg-green-100 text-green-700";
      case "junior":
        return "bg-blue-100 text-blue-700";
      case "mid-level":
        return "bg-orange-100 text-orange-700";
      case "senior":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getWorkModeColor = (mode) => {
    switch (mode?.toLowerCase()) {
      case "remote":
        return "bg-indigo-100 text-indigo-700";
      case "hybrid":
        return "bg-teal-100 text-teal-700";
      case "onsite":
        return "bg-pink-100 text-pink-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-300 group">
      {/* Header with Company and Title */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
            {title}
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {company?.charAt(0) || "C"}
            </div>
            <div>
              <p className="font-semibold text-gray-700">{company}</p>
              <p className="text-sm text-gray-500 flex items-center gap-1">
                📍 {location}
              </p>
            </div>
          </div>
        </div>

        {/* Posted Date */}
        {postedAt && (
          <div className="text-xs text-gray-500">
            {new Date(postedAt).toLocaleDateString()}
          </div>
        )}
      </div>

      {/* Description Preview */}
      {description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(type)}`}
        >
          {type || "Full-Time"}
        </span>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${getExperienceColor(experience)}`}
        >
          {experience || "Not specified"}
        </span>

        {workMode && (
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${getWorkModeColor(workMode)}`}
          >
            {workMode}
          </span>
        )}
      </div>

      {/* Skills */}
      {skills && Array.isArray(skills) && skills.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2">Key Skills:</p>
          <div className="flex flex-wrap gap-1">
            {skills.slice(0, 4).map((skill, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
              >
                {skill}
              </span>
            ))}
            {skills.length > 4 && (
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                +{skills.length - 4} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Salary */}
      <div className="border-t pt-4 mb-4">
        <p className="text-lg font-bold text-green-600">
          {getSalaryDisplay(salary)}
        </p>
      </div>

      {/* ✅ Buttons (Conditionally Rendered) */}
      {showActions && (
        <div className="flex gap-3">
          {!adminView && (
            <button
              onClick={() => {
                if (!hasApplied && id) {
                  navigate(`/apply-now/${id}`);
                }
              }}
              disabled={hasApplied || checkingApplication}
              className={`flex-1 px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm ${
                hasApplied
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : checkingApplication
                    ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md"
              }`}
            >
              {checkingApplication
                ? "Checking..."
                : hasApplied
                  ? "Applied"
                  : "Apply Now"}
            </button>
          )}

          <button
            onClick={() =>
              navigate(adminView ? `/Admin/applicants/${id}` : `/jobs/${id}`)
            }
            className={
              adminView
                ? "w-full border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
                : "flex-1 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
            }
          >
            {adminView ? "View Applicants" : "View Details"}
          </button>
        </div>
      )}
    </div>
  );
}

export default JobCard;
