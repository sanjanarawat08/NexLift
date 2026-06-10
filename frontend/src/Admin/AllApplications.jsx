import React, { useEffect, useState } from "react";

function AllApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/application");
      const data = await res.json();

      if (data.success) {
        setApplications(data.data || []);
      }
    } catch (error) {
      console.error("Error fetching applications:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateApplicationStatus = async (appId, newStatus) => {
    try {
      const token = localStorage.getItem("token") || "admin-token";
      
      const res = await fetch(`http://localhost:5000/api/application/${appId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();

      if (data.success) {
        setApplications(prev => 
          prev.map(app => 
            app.id === appId ? { ...app, status: newStatus } : app
          )
        );
      } else {
        alert(data.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Error updating application status:", error);
      alert("Something went wrong");
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesFilter = filter === "all" || app.status === filter;
    const matchesSearch = app.name.toLowerCase().includes(search.toLowerCase()) ||
                         app.email.toLowerCase().includes(search.toLowerCase()) ||
                         app.job.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case "selected":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const stats = {
    total: applications.length,
    pending: applications.filter(app => app.status === "pending").length,
    selected: applications.filter(app => app.status === "selected").length,
    rejected: applications.filter(app => app.status === "rejected").length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600">Loading applications...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          All Applications
        </h1>
        <p className="text-gray-600 mt-1">
          Manage all job applications in one place
        </p>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <h3 className="text-gray-500 text-sm font-medium">Total</h3>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
          <h3 className="text-gray-500 text-sm font-medium">Pending</h3>
          <p className="text-2xl font-bold text-gray-800">{stats.pending}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <h3 className="text-gray-500 text-sm font-medium">Selected</h3>
          <p className="text-2xl font-bold text-gray-800">{stats.selected}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
          <h3 className="text-gray-500 text-sm font-medium">Rejected</h3>
          <p className="text-2xl font-bold text-gray-800">{stats.rejected}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto bg-white shadow rounded-lg p-6 mb-8">
        <div className="flex flex-wrap gap-4">
          <input
            type="text"
            placeholder="Search by name, email, or job..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-64 border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="selected">Selected</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="max-w-7xl mx-auto bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="p-4">Applicant</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Job ID</th>
              <th className="p-4">Applied</th>
              <th className="p-4">Status</th>
              <th className="p-4">Resume</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredApplications.map((app) => (
              <tr
                key={app.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-4 font-medium">{app.name}</td>
                <td className="p-4 text-gray-600">{app.email}</td>
                <td className="p-4 text-gray-600">{app.phone || 'N/A'}</td>
                <td className="p-4 text-gray-600">{app.job}</td>
                <td className="p-4 text-gray-500">
                  {new Date(app.appliedAt).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(app.status)}`}>
                    {app.status}
                  </span>
                </td>
                <td className="p-4">
                  <a
                    href={app.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    View Resume
                  </a>
                </td>
                <td className="p-4 flex justify-center gap-2">
                  {app.status !== 'selected' && (
                    <button 
                      onClick={() => updateApplicationStatus(app.id, 'selected')}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      Accept
                    </button>
                  )}

                  {app.status !== 'rejected' && (
                    <button 
                      onClick={() => updateApplicationStatus(app.id, 'rejected')}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Reject
                    </button>
                  )}

                  {app.status !== 'pending' && (
                    <button 
                      onClick={() => updateApplicationStatus(app.id, 'pending')}
                      className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                    >
                      Reset
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredApplications.length === 0 && (
          <p className="text-center py-6 text-gray-500">
            {search || filter !== "all" ? 'No applications found matching your criteria.' : 'No applications found.'}
          </p>
        )}
      </div>
    </div>
  );
}

export default AllApplications;
