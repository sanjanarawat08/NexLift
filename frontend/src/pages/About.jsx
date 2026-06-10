import React from "react";
import stackcartImg from "../assets/Stackcart.jpg"; // Make sure this path matches your project

function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-blue-800 text-white px-6">
        {/* Logo Image */}
        <img
          src={stackcartImg}
          alt="NexLift Logo"
          className="w-40 h-40 object-contain mb-6 rounded-full shadow-lg"
        />
        <div className="text-center max-w-3xl">
          <h1 className="text-5xl font-bold mb-4">About NexLift</h1>
          <p className="text-lg md:text-xl">
            NexLift connects talented professionals with top opportunities in logistics and supply chain management. Grow your career with us!
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-100 text-gray-800 text-center px-6">
        <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
        <p className="max-w-2xl mx-auto text-lg">
          We provide a seamless platform for job seekers and employers, making career growth accessible, efficient, and impactful.
        </p>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white text-gray-800 text-center px-6">
        <h2 className="text-3xl font-bold mb-10">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-6 bg-gray-50 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold mb-2">Integrity</h3>
            <p>Transparency, honesty, and ethics in everything we do.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold mb-2">Innovation</h3>
            <p>Creative solutions and technology to improve career connections.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold mb-2">Growth</h3>
            <p>Empowering individuals and organizations to reach their full potential.</p>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-20 bg-blue-900 text-white text-center px-6">
        <h2 className="text-3xl font-bold mb-6">Join NexLift Today</h2>
        <p className="max-w-2xl mx-auto text-lg mb-6">
          Discover opportunities or find top talent with NexLift.
        </p>
        <a
          href="/signup"
          className="bg-blue-600 hover:bg-blue-700 py-3 px-8 rounded-lg font-semibold transition"
        >
          Get Started
        </a>
      </section>
    </div>
  );
}

export default About; 