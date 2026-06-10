import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Application() {
  const navigate = useNavigate();
  const { id } = useParams(); // job id from route

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resume: null,
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Handle Input Change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // ✅ Submit Form (UPDATED)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    // 🔐 Check Login
    if (!token) {
      navigate("/login", { state: { from: "/apply-now" } });
      return;
    }

    // Resume validation
    if (!formData.resume) {
      alert("Please upload your resume");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("job", id);
      data.append("user", user?._id);
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("resume", formData.resume);

      const res = await fetch("http://localhost:5000/api/application", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      // 🔥 FIX: handle non-JSON response safely
      const text = await res.text();
      console.log("RAW RESPONSE:", text);

      let result;

      try {
        result = JSON.parse(text);
      } catch (err) {
        console.error("❌ Not JSON response:", text);
        throw new Error("Server returned HTML instead of JSON (backend error)");
      }

      if (!res.ok) {
        throw new Error(result.message || "Application failed");
      }

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        resume: null,
      });

    } catch (error) {
      console.error("❌ ERROR:", error);
      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Apply for Your Dream Job
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Fill in your details below and upload your resume.
        </p>

        {submitted && (
          <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded mb-6 text-center">
            ✅ Application submitted successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded"
            />
          </div>

          {/* Resume */}
          <div>
            <label className="block mb-2">Upload Resume</label>
            <input
              type="file"
              name="resume"
              accept=".pdf,.doc,.docx"
              onChange={handleChange}
              required
              className="w-full"
            />

            {formData.resume && (
              <p className="text-sm mt-2">
                Selected: {formData.resume.name}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Application;