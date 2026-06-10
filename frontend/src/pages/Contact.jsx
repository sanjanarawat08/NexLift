import React from "react";
import bg from "../assets/bg.jpg"; // adjust path if needed

function Contact() {
  return (
    <>
      {/* CONTACT SECTION */}
      <section className="bg-gray-100 py-24 px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg grid grid-cols-1 md:grid-cols-2 overflow-hidden">

          {/* LEFT */}
          <div className="p-10">
            <h2 className="text-4xl font-bold mb-6">Contact Us</h2>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
              >
                Submit
              </button>
            </form>
          </div>

          {/* RIGHT */}
          <div
            className="hidden md:block bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
          ></div>

        </div>
      </section>
    </>
  );
}

export default Contact;