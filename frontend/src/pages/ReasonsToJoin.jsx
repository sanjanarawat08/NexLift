import React from "react";

const reasons = [
  {
    title: "Growth-Focused Culture",
    description:
      "At NexLift, we invest in your growth through mentorship, learning opportunities, and real-world challenges that accelerate your career.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    title: "Innovative Work Environment",
    description:
      "Work on cutting-edge logistics and supply chain solutions that make a real impact across industries.",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70",
  },
  {
    title: "Inclusive & Supportive Team",
    description:
      "We value diversity, collaboration, and respect—ensuring everyone feels heard, supported, and empowered.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
  },
];

function ReasonsToJoin() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Reasons to Join NexLift
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-blue-200 rounded-xl shadow-md hover:shadow-lg transition transform hover:scale-105 overflow-hidden"
            >
              <img
                src={reason.image}
                alt={reason.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-blue-800">
                  {reason.title}
                </h3>
                <p className="text-blue-900 text-sm">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReasonsToJoin;
