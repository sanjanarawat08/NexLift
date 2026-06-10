import React from "react";

function Shortlisted() {
  return (
    <div className="min-h-screen p-10 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Shortlisted Applicants</h1>
      <p className="text-gray-600">List of applicants who have been shortlisted.</p>
      {/* You can render a table or cards of applicants here */}
    </div>
  );
}

export default Shortlisted; // ✅ this is the default export Vite expects
