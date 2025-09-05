import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const [active, setActive] = useState(location.pathname);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ensure active route updates when navigating programmatically or via browser controls
  useEffect(() => {
    setActive(location.pathname);
  }, [location.pathname]);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/Services" },
    { name: "Work", path: "/Product" },
    { name: "Contact Us", path: "/ContactUs" },
  ];

  const renderLink = (item) => (
    <Link
      key={item.name}
      to={item.path}
      onClick={() => {
        setActive(item.path);
        setIsOpen(false); // close menu on mobile click
      }}
      className={`group relative block py-2 md:py-0 text-sm font-medium transition duration-300 ${
        active === item.path
          ? "text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-500"
          : "text-black hover:text-yellow-500"
      }`}
    >
      {item.name}
      <span
        className={`absolute left-0 -bottom-1 h-0.5 bg-yellow-500 transition-all duration-300 ${
          active === item.path ? "w-full" : "w-0 group-hover:w-full"
        }`}
      ></span>
    </Link>
  );

  return (
    <nav
      className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-lg shadow-lg"
          : "bg-white shadow-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-4">
        {/* Logo and Company Name */}
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-full">
            <img
              src="/images/Shreeji_Infrastucture_Logo.png"
              alt="logo"
              className="h-8"
            />
          </div>
          <span className="text-2xl font-bold text-black tracking-wide">
            Shreeji <span className="text-yellow-500">Infrastructure</span>
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {menuItems.map(renderLink)}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col space-y-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md shadow-md px-6 py-4 space-y-2">
          {menuItems.map(renderLink)}
        </div>
      )}
    </nav>
  );
}
