function Career() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* HERO SECTION */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Build Your Career With Us
        </h1>
        <p className="max-w-2xl mx-auto text-lg">
          Join a team where innovation, growth, and collaboration shape the
          future. Discover opportunities that help you learn, grow, and succeed.
        </p>
      </section>

      {/* WHY JOIN US */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Work With Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold mb-3">Career Growth</h3>
            <p className="text-gray-600">
              Continuous learning opportunities, mentorship programs, and clear
              career progression paths.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold mb-3">Work-Life Balance</h3>
            <p className="text-gray-600">
              Flexible work culture designed to help you stay productive while
              maintaining personal well-being.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold mb-3">Innovative Culture</h3>
            <p className="text-gray-600">
              Work with modern technologies and collaborate with talented teams
              solving real-world challenges.
            </p>
          </div>
        </div>
      </section>

      {/* CAREER PATHS */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Career Opportunities
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="border rounded-lg p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">
              Software Development
            </h3>
            <p className="text-gray-600">
              Build scalable applications using modern frameworks and cloud
              technologies.
            </p>
          </div>

          <div className="border rounded-lg p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">
              Data & AI Engineering
            </h3>
            <p className="text-gray-600">
              Work on machine learning, analytics, and intelligent systems that
              drive business decisions.
            </p>
          </div>

          <div className="border rounded-lg p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">
              Cloud & DevOps
            </h3>
            <p className="text-gray-600">
              Manage scalable infrastructure and automate deployments using
              cloud platforms.
            </p>
          </div>

          <div className="border rounded-lg p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">
              Product & Design
            </h3>
            <p className="text-gray-600">
              Create intuitive user experiences and impactful product solutions.
            </p>
          </div>
        </div>
      </section>

      {/* COMPANY VALUES */}
      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Values
        </h2>

        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 text-center">
          <div>
            <h4 className="font-semibold text-lg">Integrity</h4>
            <p className="text-gray-600">We build trust through honesty.</p>
          </div>

          <div>
            <h4 className="font-semibold text-lg">Innovation</h4>
            <p className="text-gray-600">
              We embrace creativity and new ideas.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg">Collaboration</h4>
            <p className="text-gray-600">
              Success comes from teamwork and respect.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-blue-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Start Your Journey?
        </h2>
        <p className="mb-6">
          Explore open roles and take the next step in your career today.
        </p>

        <a
          href="/jobs"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Explore Jobs
        </a>
      </section>

    </div>
  );
}

export default Career;