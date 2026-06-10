import { useNavigate } from "react-router-dom";
import ReasonsToJoin from "../pages/ReasonsToJoin";
import Services from "../pages/Services";
import About from "../pages/About";
import slide1 from "../assets/slide1.jpg";
import React from "react";
import bg from "../assets/bg.jpg";
import UserFeedback from "../Components/UserFeedback";
import Contact from "./Contact";


function Home() {
  const navigate = useNavigate();
  return (
    <div className="w-full">

     <section
  className="min-h-screen flex items-center bg-cover bg-center relative"
  style={{ backgroundImage: `url(${slide1})` }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Content */}
  <div className="relative z-10 max-w-6xl mx-auto px-6 text-white">
    <h1 className="text-5xl md:text-6xl font-bold mb-6">
      Welcome to NexLift
    </h1>

    <p className="text-lg max-w-xl mb-8">
      Discover exciting career opportunities in logistics and supply chain.
      Grow your career with us.
    </p>

   <div className="flex gap-4">
  <button
    onClick={() => navigate("/explore-jobs")} // navigate to Explore Jobs page
    className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-100"
  >
    Explore Jobs
  </button>

  <button
    onClick={() => navigate("/contact-us")} // navigate to Contact Us page
    className="border border-white px-6 py-3 rounded hover:bg-white hover:text-blue-600"
  >
    Contact Us
  </button>
</div>
  </div>
</section>

      {/* ABOUT SECTION */}
<section className="bg-gray-50">
  <About />
</section>


      {/* SERVICES SECTION */}
<section className="bg-gray-50">
  <Services />
</section>
 
 
      {/* Reason to join NexLift*/}
      <section className="bg-gray-50">
  <ReasonsToJoin />
</section>


{/* User Feedback */}
<section className="bg-gray-50">
  <UserFeedback />
</section>



{/* Contact */}
<section className="bg-gray-50">
  <Contact />
</section>


     
    </div>
  );
}

export default Home;