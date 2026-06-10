import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import JobCard from "../Components/JobCard";

function JobsAvailable() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);

  // ✅ Filter States
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("All");
  const [experience, setExperience] = useState("All");
  const [workMode, setWorkMode] = useState("All");

  // Fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/jobs");
        const data = await res.json();

        if (data.success) {
          setJobs(data.data);
        } else {
          console.error("Failed to fetch jobs:", data.message);
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchJobs();
  }, []);

  // Delete Job
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?",
    );
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token") || "admin-token";

      const res = await fetch(`http://localhost:5000/api/jobs/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        // Remove job from local state
        const updatedJobs = jobs.filter((job) => job.id !== id);
        setJobs(updatedJobs);
      } else {
        alert(data.message || "Failed to delete job");
      }
    } catch (error) {
      console.error("Error deleting job:", error);
      alert("Something went wrong while deleting the job");
    }
  };

  // ✅ FILTER LOGIC
  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      job.title?.toLowerCase().includes(search.toLowerCase()) ||
      job.company?.toLowerCase().includes(search.toLowerCase());

    const matchType = jobType === "All" || job.type === jobType;

    const matchExperience =
      experience === "All" || job.experience === experience;

    const matchWorkMode = workMode === "All" || job.workMode === workMode;

    return matchSearch && matchType && matchExperience && matchWorkMode;
  });

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      {/* Header */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Jobs Available</h1>
          <p className="text-gray-600 mt-1">Manage and create job postings</p>
        </div>

        <button
          onClick={() => navigate("/Admin/add-job")}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          + Create Job
        </button>
      </div>

      {/* ✅ FILTER BAR */}
      <div className="max-w-6xl mx-auto bg-white p-4 rounded-lg shadow mb-8 flex flex-wrap gap-4">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-60"
        />

        {/* Job Type */}
        <select
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Types</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Internship">Internship</option>
        </select>

        {/* Experience */}
        <select
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Experience</option>
          <option value="Fresher">Fresher</option>
          <option value="Junior">Junior</option>
          <option value="Mid-Level">Mid-Level</option>
          <option value="Senior">Senior</option>
        </select>

        {/* Work Mode */}
        <select
          value={workMode}
          onChange={(e) => setWorkMode(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Modes</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Onsite">Onsite</option>
        </select>
      </div>

      {/* Jobs Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div key={job.id} className="bg-white shadow rounded-lg p-4">
              <JobCard {...job} showActions={true} adminView={true} />

              {/* Admin Action Buttons */}
              <div className="flex flex-wrap gap-2 mt-4 justify-between">
                <button
                  onClick={() => navigate(`/Admin/edit-job/${job.id}`)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(job.id)}
                  className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No jobs found.
          </p>
        )}
      </div>
    </div>
  );
}

export default JobsAvailable;
