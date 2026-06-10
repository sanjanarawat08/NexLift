import { useParams } from "react-router-dom";
import React, { useState } from "react";

function JobDetails() {
  const { id } = useParams();

  const [jobs, setJobs] = useState([]);

  // Fetch jobs from backend
  React.useEffect(() => {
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

  const job = jobs.find((job) => job.id === id);

  if (!job) {
    return <h2 className="p-10 text-xl">Job not found</h2>;
  }

  return (
    <div className="max-w-4xl mx-auto p-10">
      {/* Header */}
      <h1 className="text-3xl font-bold">{job.title}</h1>
      <p className="text-gray-600 mt-1">
        {job.company} • {job.location}
      </p>

      {/* Overview */}
      <div className="grid grid-cols-2 gap-4 mt-6 text-gray-700">
        <p>
          📍 <strong>Location:</strong> {job.location}
        </p>
        <p>
          🧑‍💼 <strong>Experience:</strong> {job.experience}
        </p>
        <p>
          ⏱ <strong>Job Type:</strong> {job.type}
        </p>
        <p>
          💰 <strong>Salary:</strong> {job.salary}
        </p>
      </div>

      {/* Job Description */}
      <h2 className="text-2xl font-semibold mt-8">🧑‍💻 Job Description</h2>
      <p className="mt-3 text-gray-700 leading-relaxed">{job.description}</p>

      {/* Responsibilities */}
      {job.responsibilities && (
        <>
          <h2 className="text-2xl font-semibold mt-8">
            ✅ Key Responsibilities
          </h2>
          <ul className="list-disc list-inside mt-3 text-gray-700">
            {job.responsibilities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </>
      )}

      {/* Required Skills */}
      {job.requiredSkills && (
        <>
          <h2 className="text-2xl font-semibold mt-8">🎯 Required Skills</h2>
          <ul className="list-disc list-inside mt-3 text-gray-700">
            {job.requiredSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </>
      )}

      {/* Good to Have */}
      {job.goodToHave && (
        <>
          <h2 className="text-2xl font-semibold mt-8">
            ⭐ Good to Have (Not Mandatory)
          </h2>
          <ul className="list-disc list-inside mt-3 text-gray-700">
            {job.goodToHave.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </>
      )}

      {/* Benefits */}
      {job.benefits && (
        <>
          <h2 className="text-2xl font-semibold mt-8">🎁 Benefits & Perks</h2>
          <ul className="list-disc list-inside mt-3 text-gray-700">
            {job.benefits.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default JobDetails;
