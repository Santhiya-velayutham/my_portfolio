import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { FaBullseye, FaSuitcase, FaGraduationCap } from "react-icons/fa";

const ExperienceItem = ({ item }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03, boxShadow: "0px 8px 20px rgba(0,0,0,0.2)" }}
      className="relative p-4 sm:p-6 lg:p-8 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xl shadow-md transition-all duration-300 h-full"
    >
      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2">
        {item.title}
      </h3>
      <p className="text-base sm:text-lg font-medium text-gray-700 dark:text-gray-400">
        {item.company || item.institution}
      </p>
      <span className="block text-sm sm:text-base font-semibold text-gray-600 dark:text-gray-400 mb-4">
        {item.date}
      </span>

      <ul className="ml-2 sm:ml-4 space-y-2">
        {item.responsibilities?.map((resp, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 text-sm sm:text-base text-gray-800 dark:text-gray-300"
          >
            <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
            {resp}
          </li>
        ))}
        {item.description?.map((desc, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 text-sm sm:text-base text-gray-800 dark:text-gray-300"
          >
            <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
            {desc}
          </li>
        ))}
      </ul>

      {item.technologies && (
        <p className="text-sm sm:text-base text-gray-700 dark:text-gray-400 mt-3">
          <strong>Technologies:</strong> {item.technologies.join(", ")}
        </p>
      )}
    </motion.div>
  );
};

const WorkExperience = () => {
  const experiences = [
    {
      title: "Software Developer",
      company: "Jothi Software Pvt Ltd.",
      date: "Jan 2019 – Aug 2020",
      responsibilities: [
        "Developed and optimized a BAM project for real-time data tracking.",
        "Implemented a Procurement Search module using .NET and SQL.",
        "Designed RESTful APIs for seamless client-server communication.",
        "Integrated secure authentication mechanisms with JWT.",
      ],
      technologies: ["C#", ".NET", "SQL Server", "JavaScript", "HTML", "CSS"],
    },
  ];

  const courses = [
    {
      title: "Full-Stack Developer",
      institution: "GT Software Academy",
      date: "Feb 2025 – April 2025",
      description: [
        "Comprehensive training covering JavaScript, React, Node.js, Express.js, and MongoDB.",
        "Handle server-side logic, API requests, and real-time data processing.",
        "Build fast and scalable backend APIs with middleware and routing.",
        "Use React Hooks or Redux for better data handling.",
      ],
      technologies: ["React", "Node.js", "Express.js", "MongoDB Server"],
    },
  ];

  return (
    <div
      id="work"
       className="relative w-full px-4 sm:px-6 md:px-10 pb-10 mt-[-60px] sm:mt-[-90px]"
    >
      {/* Section Header */}
      <motion.div
        className="flex items-center space-x-3 mb-8"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <FaBullseye className="text-blue-600 text-3xl sm:text-4xl" />
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-purple-700 to-blue-400 text-transparent bg-clip-text">
          My Experience
        </h2>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl mx-auto">
        {/* Work Experience */}
        <div className="flex flex-col space-y-4">
          <motion.div
            className="flex items-center gap-2 mb-1"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <FaSuitcase className="text-purple-500 text-xl sm:text-2xl" />
            <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-800 to-purple-400 text-transparent bg-clip-text">
              Work Experience
            </h3>
          </motion.div>
          {experiences.map((job, index) => (
            <ExperienceItem key={index} item={job} />
          ))}
        </div>

        {/* Learning Experience */}
        <div className="flex flex-col space-y-4">
          <motion.div
            className="flex items-center gap-2 mb-1"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <FaGraduationCap className="text-purple-500 text-xl sm:text-2xl" />
            <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-800 to-purple-400 text-transparent bg-clip-text">
              Learning Experience
            </h3>
          </motion.div>
          {courses.map((course, index) => (
            <ExperienceItem key={index} item={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkExperience;
