import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaBriefcase,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/home", label: "Home", icon: <FaHome /> },
    { path: "/about", label: "About", icon: <FaUser /> },
    { path: "/projects", label: "Projects", icon: <FaProjectDiagram /> },
    { path: "/contact", label: "Contact", icon: <FaEnvelope /> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <motion.h1 className="text-xl sm:text-2xl font-bold flex items-center space-x-2 transition-all hover:scale-105">
            <FaBriefcase className="text-blue-500 text-2xl sm:text-3xl" />
            <Link to="/" className="text-gray-900 dark:text-white">Portfolio</Link>
          </motion.h1>

          {/* Nav Links - visible from md and up */}
          <div className="hidden md:flex flex-1 justify-center space-x-6 lg:space-x-12">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative flex items-center px-2 py-2 text-base lg:text-lg font-medium transition-all group ${
                  location.pathname === item.path
                    ? "text-blue-600 font-bold"
                    : "text-gray-900 dark:text-white hover:text-blue-500"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-1 bg-blue-500 rounded-full transition-all group-hover:w-full group-hover:left-0"></span>
              </Link>
            ))}
          </div>

          {/* Hamburger Icon - only on small screens */}
          <motion.button
            className="md:hidden text-2xl text-gray-900 dark:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            animate={{ rotate: menuOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu - dropdown only for small screens */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden flex flex-col items-center py-4 bg-white dark:bg-gray-900 shadow-lg"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center py-3 text-base text-gray-900 dark:text-white hover:text-blue-500 transition-all"
                onClick={() => setMenuOpen(false)}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
