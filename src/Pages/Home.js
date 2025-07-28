import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ProjectSlideshow from "../Components/ProjectSlideshow";
import EducationSection from "../Components/EducationSection";
import SkillsSection from "../Components/SkillsSection";
import Contact from "./Contact";
import About from "./About";
import WorkExperience from "../Components/WorkExperience";
import { ReactTyped } from "react-typed";
import { FaSun, FaMoon } from "react-icons/fa";
import Footer from "../Components/Footer";

function Home() {
  const [isExplored, setIsExplored] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <motion.section
      className={`min-h-screen font-[Poppins] transition-colors duration-300 flex flex-col items-center overflow-x-hidden ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Theme Toggle Button */}
      <div className="fixed bottom-5 right-5 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-11 h-11 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 text-yellow-500 shadow-lg hover:rotate-90 transition-transform duration-300 border border-gray-300 dark:border-gray-700"
          aria-label="Toggle Theme"
        >
          {darkMode ? (
            <FaSun className="text-yellow-300 text-base" />
          ) : (
            <FaMoon className="text-gray-800 text-base" />
          )}
        </button>
      </div>

      {/* Welcome Section */}
      {!isExplored && (
        <motion.div
          className="flex items-center justify-center w-full px-4 sm:px-6 md:px-8 pt-32 sm:pt-40 pb-24 min-h-screen text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="w-full max-w-6xl flex flex-col items-center"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Typed Title with Multiline */}
            <div className="mb-10 font-extrabold font-[Playfair Display] text-center drop-shadow-md">
              <div className="text-6xl sm:text-7xl md:text-8xl lg:text-8xl bg-gradient-to-r from-blue-500 to-indigo-600 text-transparent bg-clip-text leading-tight whitespace-pre-line">
                <ReactTyped
                  strings={["WELCOME","FULL STACK\nDEVELOPER"]}
                  typeSpeed={70}
                  backSpeed={30}
                  backDelay={1000}
                  startDelay={300}
                  loop
                  showCursor={true}
                />
              </div>
            </div>

            {/* Subtext */}
            <p className="text-lg sm:text-xl md:text-2xl font-medium mt-2 px-4 sm:px-12 md:px-24 max-w-4xl leading-relaxed text-center">
              Hi, I’m <span className="text-blue-600 font-semibold">Santhiya Velayutham</span> — a passionate developer who loves crafting{" "}
              <span className="font-semibold text-indigo-600">beautiful</span> and{" "}
              <span className="font-semibold text-indigo-600">functional</span> web applications using the MERN Stack.
            </p>

            {/* Button */}
            <motion.button
              onClick={() => setIsExplored(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-4 py-3 text-xl sm:text-2xl bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-full shadow-xl hover:from-indigo-600 hover:to-blue-700 transition-all duration-300"
            >
              🚀 Explore My Portfolio
            </motion.button>
          </motion.div>
        </motion.div>
      )}

      {/* Main Sections */}
      {isExplored && (
        <motion.div
          className="w-full px-4 sm:px-6 md:px-10 lg:px-16 py-12 flex flex-col items-center gap-20 sm:gap-24 md:gap-28"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {[About, WorkExperience, ProjectSlideshow, SkillsSection, EducationSection, Contact, Footer].map((Component, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="w-full max-w-6xl"
            >
              <Component />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.section>
  );
}

export default Home;
