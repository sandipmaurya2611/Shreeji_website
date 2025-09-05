// src/components/Footer.jsx
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChevronRight,
} from "react-icons/fa";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/Services" },
    { name: "Work", path: "/Product" },
    { name: "Contact Us", path: "/ContactUs" },
  ];

  const services = [
    "International Export",
    "Civil Engineering",
    "Mechanical (HVAC & Piping)",
    "Plumbing",
    "Fire Fighting",
    "Material Supply",
    "Electrical Work",
  ];

  return (
    <footer className="relative text-white text-sm">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Brand Info */}
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-3">

              <h3 className="text-xl font-bold text-yellow-400">
                Shreeji Infrastructure
              </h3>
            </div>
            <p className="text-s text-gray-300 mb-2">
              Reliable logistics solutions for air, sea, and land transport with
              a commitment to excellence.
            </p>

            {/* Social Icons */}
            {/* <div className="flex space-x-4 mt-4">
              {[
                { icon: <FaFacebookF />, link: "#" },
                { icon: <FaTwitter />, link: "#" },
                { icon: <FaInstagram />, link: "#" },
                { icon: <FaLinkedinIn />, link: "#" },
                { icon: <FaYoutube />, link: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="text-gray-300 hover:text-yellow-400 transition-all duration-300 transform hover:scale-110 hover:shadow-[0_0_10px_rgba(250,204,21,0.8)] rounded-full p-2"
                  aria-label="social link"
                >
                  {social.icon}
                </a>
              ))}
            </div> */}
          </div>

          {/* Quick Links */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold mb-2 text-yellow-400 border-b border-yellow-500 pb-1">
              Quick Links
            </h3>
            <ul className="space-y-1">
              {quickLinks.map((link, index) => (
                <li
                  key={index}
                  className="transition-all duration-300 transform hover:scale-105 hover:bg-white/10 hover:shadow-[0_0_12px_rgba(250,204,21,0.7)] rounded-md"
                >
                  <Link
                    to={link.path}
                    className="flex items-center px-2 py-1 text-gray-300 hover:text-yellow-400 transition-colors group"
                  >
                    <FaChevronRight className="w-3 h-3 mr-2 text-yellow-400 group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold mb-2 text-yellow-400 border-b border-yellow-500 pb-1">
              Our Services
            </h3>
            <ul className="space-y-1">
              {services.map((service, index) => (
                <li
                  key={index}
                  className="flex items-center px-2 py-1 text-gray-300 transition-all duration-300 transform hover:scale-105 hover:bg-white/10 hover:shadow-[0_0_12px_rgba(250,204,21,0.7)] rounded-md"
                >
                  <FaChevronRight className="w-3 h-3 mr-2 text-yellow-400" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold mb-2 text-yellow-400 border-b border-yellow-500 pb-1">
              Contact Us
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start px-2 py-1 transition-all duration-300 transform hover:scale-105 hover:bg-white/10 hover:shadow-[0_0_12px_rgba(250,204,21,0.7)] rounded-md">
                <FaMapMarkerAlt className="mt-1 mr-3 text-yellow-400" />
                <a
                  href="https://maps.app.goo.gl/61fBxYwHo4xT92a96"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-yellow-400 transition-colors text-xs"
                >
                  FF-2, Siddhivinayak complex, opposite apparel park metro station new cotton cross road, Amraiwadi, Ahmedabad 380026
                </a>
              </li>

              <li className="flex items-center px-2 py-1 transition-all duration-300 transform hover:scale-105 hover:bg-white/10 hover:shadow-[0_0_12px_rgba(250,204,21,0.7)] rounded-md">
                <FaPhoneAlt className="mr-3 text-yellow-400" />
                <a
                  href="tel:+91"
                  className="text-gray-300 hover:text-yellow-400 transition-colors text-xs"
                >
                  +91 9978210982, +91 8511141422
                </a>
              </li>
              <li className="flex items-center px-2 py-1 transition-all duration-300 transform hover:scale-105 hover:bg-white/10 hover:shadow-[0_0_12px_rgba(250,204,21,0.7)] rounded-md">
                <FaEnvelope className="mr-3 text-yellow-400" />
                <a
                  href="mailto:"
                  className="text-gray-300 hover:text-yellow-400 transition-colors text-xs"
                >
                  info@theshreejiinfrastructure.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-8 pt-4 border-t border-gray-700">
          <p className="text-center text-[10px] text-gray-400">
            {new Date().getFullYear()} Shreeji Infrastructure. All Rights
            Reserved. |{" "}
            {" "}
            <a
              href="https://rbrickkstechnology.com/"
              className="hover:text-yellow-400 transition-colors ml-1"
            >
              Designed by Rbrickks Technology
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
