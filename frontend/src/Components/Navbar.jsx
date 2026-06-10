import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Check auth status on route change
  useEffect(() => {
    const token = localStorage.getItem("token");
    const admin = localStorage.getItem("isAdmin");

    setIsLoggedIn(Boolean(token));
    setIsAdmin(admin === "true"); // safer check
  }, [location]);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.clear(); // cleaner

    setIsLoggedIn(false);
    setIsAdmin(false);

    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-xl font-bold">
        NexLift
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/">Home</Link>
        <Link to="/career">Career</Link>
        <Link to="/jobs">Jobs</Link>

        {/* ✅ Admin Dashboard */}
        {isAdmin && <Link to="/Admin">Dashboard</Link>}

        {/* My Applications for regular users */}
        {isLoggedIn && !isAdmin && (
          <Link to="/my-applications">My Applications</Link>
        )}

        {/* ✅ Auth Buttons */}
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="bg-white text-blue-600 px-4 py-1 rounded"
          >
            Logout
          </button>
        ) : (
          <>
            <Link
              to="/signup"
              className="bg-white text-blue-600 px-4 py-1 rounded"
            >
              Sign Up
            </Link>

            <Link to="/login" className="border border-white px-4 py-1 rounded">
              Sign IN
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
