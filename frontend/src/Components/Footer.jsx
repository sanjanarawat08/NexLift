import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">
            NexLift
          </h2>
          <p className="text-sm">
            Building careers in logistics and supply chain. Grow your future
            with us.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-blue-500">
                Home
              </Link>
            </li>

            <li>
              <Link to="/About" className="hover:text-blue-500">
                About
              </Link>
            </li>

            <li>
              <Link to="/Services" className="hover:text-blue-500">
                Services
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-blue-500">
                Contact
              </Link>
            </li>



          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm">Email: support@NexLift.in</p>
          <p className="text-sm">Phone: +91-9289916169</p>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/people/StackCart/61572672278830/"
              className="bg-gray-700 p-2 rounded-full hover:bg-blue-500 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://x.com/StackCart11"
              className="bg-gray-700 p-2 rounded-full hover:bg-sky-400 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.linkedin.com/company/stackcart-in/posts/?feedView=all&viewAsMember=true"
              className="bg-gray-700 p-2 rounded-full hover:bg-blue-600 transition"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://www.instagram.com/stackcart11/"
              className="bg-gray-700 p-2 rounded-full hover:bg-pink-500 transition"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} NexLift. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
