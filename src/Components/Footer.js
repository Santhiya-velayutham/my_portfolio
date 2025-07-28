import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="w-full relative flex flex-col px-4 sm:px-6 md:px-8 pb-8 overflow-hidden mt-[-40px] sm:mt-[-100px]">
      {/* Lookup Separator */}
      <motion.div 
        className="w-full h-1 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full my-6 md:my-8"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1 }}
      ></motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {/* Company Info */}
        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl font-bold mb-3">My Portfolio</h2>
          <p className="text-gray-400 text-sm sm:text-base">
            A passionate full-stack developer dedicated to building modern, responsive, and user-friendly applications.
          </p>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl font-bold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-sm sm:text-base ">
            <li><a href="/home" className="hover:text-blue-400 text-blue-900">Home</a></li>
            <li><a href="/about" className="hover:text-blue-400 text-blue-900">About</a></li>
            <li><a href="/projects" className="hover:text-blue-400 text-blue-900">Projects</a></li>
            <li><a href="/contact" className="hover:text-blue-400 text-blue-900">Contact</a></li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl font-bold mb-3">Contact</h2>
          <div className="flex items-center justify-center md:justify-start space-x-2 text-sm sm:text-base mb-2">
            <FaEnvelope className="text-blue-400" />
            <span>santhiyara088@gmail.com</span>
          </div>
          <div className="flex items-center justify-center md:justify-start space-x-2 text-sm sm:text-base mb-2">
            <FaPhone className="text-green-400" />
            <span>+91 95856 99387</span>
          </div>
          <div className="flex items-center justify-center md:justify-start space-x-2 text-sm sm:text-base">
            <FaMapMarkerAlt className="text-red-400" />
            <span>Coimbatore, Tamil Nadu, India</span>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="flex justify-center space-x-4 sm:space-x-6 mt-6 sm:mt-8">
        <a href="#" className="text-blue-500 text-xl sm:text-2xl hover:text-blue-400"><FaFacebook /></a>
        <a href="#" className="text-blue-300 text-xl sm:text-2xl hover:text-blue-200"><FaTwitter /></a>
        <a href="#" className="text-blue-600 text-xl sm:text-2xl hover:text-blue-500"><FaLinkedin /></a>
        <a href="#" className="text-gray-400 text-xl sm:text-2xl hover:text-gray-300"><FaGithub /></a>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 text-xs sm:text-sm mt-4 sm:mt-6">
        &copy; {new Date().getFullYear()} My Portfolio. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
