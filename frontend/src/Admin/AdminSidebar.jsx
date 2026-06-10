import { Link } from "react-router-dom";

function AdminSidebar() {
  return (
    <aside className="w-64 bg-indigo-600 text-white p-6">
      <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>

      <nav className="flex flex-col gap-4">
        <Link
          to="/Admin"
          className="hover:bg-indigo-700 p-2 rounded transition"
        >
          Dashboard
        </Link>
        <Link
          to="/Admin/jobs"
          className="hover:bg-indigo-700 p-2 rounded transition"
        >
          Jobs Management
        </Link>
        <Link
          to="/Admin/add-job"
          className="hover:bg-indigo-700 p-2 rounded transition"
        >
          Create Job
        </Link>
      </nav>
    </aside>
  );
}

export default AdminSidebar;
