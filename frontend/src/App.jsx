import "./App.css";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import UserFeedback from "./Components/UserFeedback";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import About from "./pages/About";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Application from "./pages/Application";
import ExploreJobs from "./pages/ExploreJobs";
import ContactUs from "./pages/Contact";
import ReasonsToJoin from "./pages/ReasonsToJoin";
import Career from "./pages/Career";
import MyApplications from "./pages/MyApplications";

// Admin
import AdminLayout from "./Admin/AdminLayout";
import Dashboard from "./Admin/Dashboard";
import JobsAvailable from "./Admin/JobsAvailable";
import Shortlisted from "./Admin/Shortlisted";
import AddJob from "./Admin/AddJob";
import EditJob from "./Admin/EditJob";
import Applicants from "./Admin/Applicants";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/apply-now" element={<Application />} />
        <Route path="/apply-now/:jobId" element={<Application />} />
        <Route path="/explore-jobs" element={<ExploreJobs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/career" element={<Career />} />
        <Route path="/reason" element={<ReasonsToJoin />} />
        <Route path="/my-applications" element={<MyApplications />} />

        {/* ADMIN ROUTES (NESTED PROPERLY) */}
        <Route path="/Admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="jobs" element={<JobsAvailable />} />
          <Route path="shortlisted" element={<Shortlisted />} />
          <Route path="applicants/:jobId" element={<Applicants />} />
          <Route path="add-job" element={<AddJob />} />
          <Route path="edit-job/:id" element={<EditJob />} />
        </Route>
      </Routes>

      <Footer />
    </>
  );
}

export default App;
