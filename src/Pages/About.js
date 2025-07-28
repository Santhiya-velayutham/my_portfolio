import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import profile from "../Images/JW.png.jpeg";
import cvFile from "../Images/MyCV.pdf";

function About() {
  const [selectedTopic, setSelectedTopic] = useState("overview");

  const topics = {
    overview:
      "Passionate software developer skilled in JavaScript, React, and Node.js. Love solving complex problems and building fast, scalable web applications.",
    skills:
      "Proficient in JavaScript, React.js, Node.js, Tailwind CSS, and MongoDB. Strong focus on performance and user experience.",
    experience:
      "Worked as a Software Engineer for 2 years. Currently enhancing my full-stack development skills.",
    passion:
      "I enjoy coding, problem-solving, and bringing innovative ideas to life with clean, efficient code. Also passionate about tech blogging and mentoring!",
  };

  return (
    <div className="font-[Poppins] pt-24 relative w-full pb-10 px-4 sm:px-6 md:px-10 scroll-mt-24 dark:bg-gray-900 text-gray-900 dark:text-white">
      {/* Background Animation Circles */}
      <div className="absolute top-5 left-5 w-24 h-24 bg-purple-500 opacity-20 blur-3xl rounded-full animate-pulse" />
      <div className="absolute bottom-5 right-5 w-24 h-24 bg-teal-400 opacity-20 blur-3xl rounded-full animate-pulse delay-1000" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto max-w-6xl w-full grid grid-cols-1 sm:grid-cols-5 items-center gap-6 sm:gap-10 rounded-2xl shadow-lg p-4 sm:p-8 bg-white dark:bg-transparent"
      >
        {/* Profile Image */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="sm:col-span-2 flex justify-center items-center"
        >
          <img
            src={profile}
            alt="Profile"
            className="w-44 h-44 sm:w-64 sm:h-64 object-cover shadow-xl border-4 border-white dark:border-gray-700 rounded-full"
          />
        </motion.div>

        {/* Text Content */}
        <div className="sm:col-span-3 flex flex-col justify-center text-center sm:text-left space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-purple-700 to-blue-400 text-transparent bg-clip-text"
          >
            About Me
          </motion.h2>

          {/* Topic Buttons */}
          <div className="flex justify-center sm:justify-start flex-wrap gap-3">
            {Object.keys(topics).map((topic) => (
              <motion.button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 text-sm sm:text-base rounded-full font-semibold border transition duration-300 ${
                  selectedTopic === topic
                    ? "bg-blue-600 text-white shadow-md"
                    : "border-gray-300 text-blue-500 dark:text-white dark:border-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {topic.charAt(0).toUpperCase() + topic.slice(1)}
              </motion.button>
            ))}
          </div>

          {/* Topic Description */}
          <motion.p
            key={selectedTopic}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-sm sm:text-lg leading-relaxed"
          >
            {topics[selectedTopic]}
          </motion.p>

          {/* Download CV */}
          <motion.a
            href={cvFile}
            download="MyCV.pdf"
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center justify-center px-5 py-2 mt-4 bg-blue-600 text-white font-medium rounded-full shadow-md hover:bg-blue-700 transition w-fit mx-auto sm:mx-0"
          >
            <FaDownload className="mr-2" /> Download CV
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}

export default About;
