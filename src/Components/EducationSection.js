import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaSchool, FaUniversity } from "react-icons/fa";

const educationData = [
  {
    title: "SSLC",
    institution: "GHSS",
    years: "2008 - 2009",
    summary: "Studied core subjects including Mathematics and Science. Scored 78%. Participated in school events.",
    icon: <FaSchool className="text-yellow-500 text-4xl" />,
  },
  {
    title: "HSC",
    institution: "GHSS",
    years: "2010 - 2011",
    summary: "Completed higher secondary education with a focus on Physics, Chemistry, and Maths. Scored 85%.",
    icon: <FaGraduationCap className="text-blue-500 text-4xl" />,
  },
  {
    title: "Bachelor's Degree",
    institution: "Shanmuga College, Tiruvannamalai",
    years: "2013 - 2016",
    summary: "Graduated with a degree in Computer Applications. Specialized in Web Development. Scored 85%.",
    icon: <FaUniversity className="text-green-500 text-4xl" />,
  },
];

const EducationGrid = () => {
  return (
    <div id="edu" className="relative flex flex-col px-6 sm:px-8 pb-12 overflow-hidden mt-[-60px] sm:mt-[-100px]">
      <motion.div
        className="flex flex-col text-gray-900"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="text-2xl sm:text-4xl font-extrabold text-left bg-gradient-to-r from-purple-700 to-blue-400 text-transparent bg-clip-text mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          🎓 Education Journey
        </motion.h2>

        <motion.div
          className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.2 } },
          }}
        >
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl shadow-md border border-gray-300 bg-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-3">
                {edu.icon}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{edu.title}</h3>
                  <p className="text-sm font-medium text-gray-600">{edu.institution}</p>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-600">{edu.years}</p>
              <p className="text-gray-700 mt-2">{edu.summary}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default EducationGrid;
