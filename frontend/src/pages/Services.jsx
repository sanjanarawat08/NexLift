import React from "react";
import Slider from "react-slick";
import { FaUserGraduate, FaBriefcase, FaChalkboardTeacher, FaFileAlt, FaUsers, FaNetworkWired } from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const services = [
  { id: 1, title: "Career Guidance", description: "Expert advice on building your career in logistics and supply chain management.", icon: <FaUserGraduate size={30} /> },
  { id: 2, title: "Job Placement", description: "Connect with top companies and get placement support.", icon: <FaBriefcase size={30} /> },
  { id: 3, title: "Skill Development", description: "Enhance your professional skills with our training programs.", icon: <FaChalkboardTeacher size={30} /> },
  { id: 4, title: "Interview Preparation", description: "Mock sessions and expert tips to ace interviews.", icon: <FaFileAlt size={30} /> },
  { id: 5, title: "Resume Building", description: "Create professional resumes that stand out.", icon: <FaUsers size={30} /> },
  { id: 6, title: "Networking Opportunities", description: "Connect with industry professionals and grow your network.", icon: <FaNetworkWired size={30} /> },
];

function Services() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">Our Services</h1>
        <Slider {...settings}>
          {services.map((service) => (
            <div key={service.id} className="px-4">
              <div className="bg-blue-200 p-8 rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300">
                <div className="flex justify-center mb-6 text-blue-600">{service.icon}</div>
                <h2 className="text-xl font-semibold mb-2 text-center text-blue-800">{service.title}</h2>
                <p className="text-blue-900 text-center text-sm">{service.description}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default Services;
