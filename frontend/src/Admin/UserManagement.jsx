import React, { useEffect, useState } from "react";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      // Since we're using Firebase, we'll fetch applications to get unique users
      const res = await fetch("http://localhost:5000/api/application");
      const data = await res.json();

      if (data.success) {
        // Get unique users from applications
        const uniqueUsers = data.data.reduce((acc, app) => {
          const existingUser = acc.find(user => user.email === app.email);
          if (!existingUser) {
            acc.push({
              id: app.user,
              name: app.name,
              email: app.email,
              phone: app.phone,
              appliedJobs: 1,
              lastApplication: app.appliedAt
            });
          } else {
            existingUser.appliedJobs += 1;
            if (new Date(app.appliedAt) > new Date(existingUser.lastApplication)) {
              existingUser.lastApplication = app.appliedAt;
            }
          }
          return acc;
        }, []);

        setUsers(uniqueUsers);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600">Loading users...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          User Management
        </h1>
        <p className="text-gray-600 mt-1">
          Manage and view all registered users
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto bg-white shadow rounded-lg p-6 mb-8">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Users Table */}
      <div className="max-w-7xl mx-auto bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Applied Jobs</th>
              <th className="p-4">Last Application</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-4 font-medium">{user.name}</td>
                <td className="p-4 text-gray-600">{user.email}</td>
                <td className="p-4 text-gray-600">{user.phone || 'N/A'}</td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm">
                    {user.appliedJobs}
                  </span>
                </td>
                <td className="p-4 text-gray-500">
                  {new Date(user.lastApplication).toLocaleDateString()}
                </td>
                <td className="p-4 flex justify-center gap-2">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                    View Profile
                  </button>
                  <button className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                    View Applications
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUsers.length === 0 && (
          <p className="text-center py-6 text-gray-500">
            {search ? 'No users found matching your search.' : 'No users found.'}
          </p>
        )}
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <h3 className="text-gray-500 text-sm font-medium">Total Users</h3>
          <p className="text-2xl font-bold text-gray-800">{users.length}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <h3 className="text-gray-500 text-sm font-medium">Active Applicants</h3>
          <p className="text-2xl font-bold text-gray-800">
            {users.filter(user => user.appliedJobs > 0).length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-purple-500">
          <h3 className="text-gray-500 text-sm font-medium">Avg Applications</h3>
          <p className="text-2xl font-bold text-gray-800">
            {users.length > 0 ? (users.reduce((sum, user) => sum + user.appliedJobs, 0) / users.length).toFixed(1) : 0}
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserManagement;
