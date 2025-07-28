import React from "react";
import { useNavigate } from "react-router-dom";
import cost from "../Images/cost.jpg";
import online from "../Images/Blogs.png";
import { motion } from "framer-motion";
import { FaProjectDiagram } from "react-icons/fa";

const projectData = [
  {
    id: 1,
    title: "Online Library Management",
    description:
      "An Online Library Management System automates library operations, including managing book availability.",
    image: online,
    route: "/login",
  },
  {
    id: 2,
    title: "Efficient Box Packing System",
    description:
      "A system designed to minimize costs and improve efficiency by optimizing worker productivity.",
    image: cost,
    route: "/costlogin",
  },
];

function Projects() {
  const navigate = useNavigate();

  return (
    <div
      id="project"
      className="relative flex flex-col px-4 sm:px-6 pb-12 mt-[-60px] sm:mt-[-90px]"
    >
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-10 left-8 sm:left-16 w-14 h-14 sm:w-20 sm:h-20 bg-blue-300 opacity-40 blur-3xl rounded-full"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-16 right-8 sm:right-14 w-16 h-16 sm:w-28 sm:h-28 bg-purple-300 opacity-40 blur-3xl rounded-full"
        animate={{ x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      />

      {/* Section Title */}
      <motion.div
        className="flex items-center space-x-3 mb-8 sm:mb-10"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <FaProjectDiagram className="text-blue-600 text-3xl sm:text-5xl" />
        <h2 className="text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-700 to-blue-400 text-transparent bg-clip-text">
          My Projects
        </h2>
      </motion.div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-6xl mx-auto">
        {projectData.map((proj) => (
          <motion.div
            key={proj.id}
            whileHover={{
              scale: 1.03,
              boxShadow: "0px 10px 30px rgba(0,0,0,0.15)",
            }}
            className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md transition-all duration-300"
          >
            <img
              src={proj.image}
              alt={proj.title}
              className="w-full h-48 sm:h-56 md:h-64 object-cover"
            />
            <div className="p-4 sm:p-5">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                {proj.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-2">
                {proj.description}
              </p>
              <button
                onClick={() => navigate(proj.route)}
                className="mt-4 bg-gradient-to-r from-blue-400 to-purple-400 text-white py-2 px-4 sm:px-5 rounded-full font-semibold hover:from-purple-400 hover:to-blue-400 transition-all transform hover:scale-105"
              >
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
