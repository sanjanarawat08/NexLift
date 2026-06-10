// src/components/UserFeedback.jsx
import React from "react";
import Slider from "react-slick";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const feedbackData = [
  {
    id: 1,
    name: "Rohit Sharma",
    role: "Software Engineer",
    feedback: "NexLift helped me land my first tech job in a top company. The platform is very intuitive and user-friendly.",
    rating: 5,
  },
  {
    id: 2,
    name: "Ananya Singh",
    role: "Product Manager",
    feedback: "Amazing experience! Quick support and easy application process. Highly recommend to job seekers in India.",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Vikram Patel",
    role: "UI/UX Designer",
    feedback: "The interface is smooth, and the jobs listed are relevant to my skills. Very happy with NexLift!",
    rating: 4,
  },
  {
    id: 4,
    name: "Priya Nair",
    role: "Data Analyst",
    feedback: "I love how easy it is to filter jobs based on my skills. The user experience is fantastic.",
    rating: 5,
  },
  {
    id: 5,
    name: "Siddharth Mehta",
    role: "Marketing Specialist",
    feedback: "Great platform for professionals looking to grow their careers. Very satisfied with the features.",
    rating: 4,
  },
  {
    id: 6,
    name: "Sneha Mehrotra",
    role: "HR Manager",
    feedback: "The best job portal I’ve used. Clean design and effective notifications.",
    rating: 4.5,
  }, 

  {
    id: 6,
    name: "Sanjana Rawat",
    role: "Software Engineer",
    feedback: "The best job portal I’ve used. I got my first job with the help of this portal.",
    rating: 5,
  },
  {
    id: 6,
    name: "Saransh Pant",
    role: "Data Analyst",
    feedback: "I really like the portal. It is very helpful in finding job.",
    rating: 4.5,
  },
];

// Helper function to render stars
function renderStars(rating) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<FaStar key={i} className="text-yellow-400 inline-block mr-1" />);
    } else if (i - rating < 1) {
      stars.push(<FaStarHalfAlt key={i} className="text-yellow-400 inline-block mr-1" />);
    } else {
      stars.push(<FaRegStar key={i} className="text-yellow-400 inline-block mr-1" />);
    }
  }
  return stars;
}

function UserFeedback() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="bg-gray-900 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
          What Our Users Say
        </h2>

        <Slider {...settings}>
          {feedbackData.map((item) => (
            <div key={item.id} className="px-4">
              <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="mb-4">{renderStars(item.rating)}</div>
                <p className="text-gray-200 mb-6 text-justify">"{item.feedback}"</p>
                <h3 className="font-semibold text-lg text-white">{item.name}</h3>
                <p className="text-sm text-gray-400">{item.role}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default UserFeedback;
