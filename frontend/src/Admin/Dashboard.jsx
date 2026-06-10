import React, { useEffect, useState } from "react";

function Dashboard() {
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplicants: 0,
    selectedCandidates: 0,
    recentApplications: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch jobs
        const jobsRes = await fetch("http://localhost:5000/api/jobs");
        const jobsData = await jobsRes.json();

        // Fetch applications
        const appsRes = await fetch("http://localhost:5000/api/application");
        const appsData = await appsRes.json();

        if (jobsData.success && appsData.success) {
          const applications = appsData.data || [];
          const selectedCount = applications.filter(
            (app) => app.status === "selected",
          ).length;
          const recentApps = applications.slice(-5).reverse();

          setStats({
            totalJobs: jobsData.data?.length || 0,
            totalApplicants: applications.length,
            selectedCandidates: selectedCount,
            recentApplications: recentApps,
          });
        }
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <h3 className="text-gray-500 text-sm font-medium">Total Jobs</h3>
          <p className="text-3xl font-bold text-gray-800">{stats.totalJobs}</p>
          <p className="text-sm text-gray-500 mt-1">Active job postings</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 className="text-gray-500 text-sm font-medium">
            Total Applicants
          </h3>
          <p className="text-3xl font-bold text-gray-800">
            {stats.totalApplicants}
          </p>
          <p className="text-sm text-gray-500 mt-1">All time applications</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <h3 className="text-gray-500 text-sm font-medium">
            Selected Candidates
          </h3>
          <p className="text-3xl font-bold text-gray-800">
            {stats.selectedCandidates}
          </p>
          <p className="text-sm text-gray-500 mt-1">Approved candidates</p>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Recent Applications
        </h2>

        {stats.recentApplications.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Applied</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentApplications.map((app) => (
                  <tr key={app.id} className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium">{app.name}</td>
                    <td className="p-3 text-gray-600">{app.email}</td>
                    <td className="p-3 text-gray-500">
                      {new Date(app.appliedAt).toLocaleDateString()}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          app.status === "selected"
                            ? "bg-green-100 text-green-700"
                            : app.status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center py-6 text-gray-500">
            No recent applications
          </p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
