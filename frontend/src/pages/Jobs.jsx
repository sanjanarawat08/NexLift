import React, { useEffect, useState } from "react";
import JobCard from "../Components/JobCard";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  // ✅ Filter States
  const [jobType, setJobType] = useState("All");
  const [experience, setExperience] = useState("All");
  const [workMode, setWorkMode] = useState("All");

  // Fetch jobs from backend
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

  // ✅ FILTER LOGIC
  const filteredJobs = jobs.filter((job) => {
    const matchType =
      jobType === "All" || job.type === jobType;

    const matchExperience =
      experience === "All" || job.experience === experience;

    const matchWorkMode =
      workMode === "All" || job.workMode === workMode;

    return matchType && matchExperience && matchWorkMode;
  });

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Find Your Dream Job
        </h1>
        <p className="text-gray-600 mt-2">
          Explore top opportunities from leading companies
        </p>
      </div>

      {/* ✅ FILTER SECTION */}
      <div className="max-w-6xl mx-auto bg-white p-4 rounded-lg shadow mb-8 flex flex-wrap gap-4">

        {/* Job Type */}
        <select
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Job Types</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Internship">Internship</option>
        </select>

        {/* Experience Level */}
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
          <option value="All">All Work Modes</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Onsite">Onsite</option>
        </select>

      </div>

      {/* Job Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No jobs match selected filters.
          </p>
        )}
      </div>
    </div>
  );
}

export default Jobs;