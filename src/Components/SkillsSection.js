import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaMicrosoft,
  FaServer,
} from "react-icons/fa";
import { SiJavascript, SiMongodb } from "react-icons/si";
import { MdBuildCircle } from "react-icons/md";

const skills = [
  { name: "JavaScript", icon: <SiJavascript />, color: "bg-yellow-400", description: "JavaScript is a versatile scripting language used to create dynamic web content." },
  { name: "React", icon: <FaReact />, color: "bg-blue-500", description: "React is a JavaScript library for building user interfaces with reusable components." },
  { name: "Node.js", icon: <FaNodeJs />, color: "bg-green-500", description: "Node.js is a runtime environment that allows JavaScript to run on the server." },
  { name: "MongoDB", icon: <SiMongodb />, color: "bg-green-400", description: "MongoDB is a NoSQL database designed for high performance and scalability." },
  { name: "Express.js", icon: <FaServer />, color: "bg-gray-700", description: "Express.js is a web framework for Node.js, simplifying backend development." },
  { name: "C#", icon: <FaMicrosoft />, color: "bg-purple-600", description: "C# is a modern, object-oriented programming language for .NET development." },
  { name: "HTML", icon: <FaHtml5 />, color: "bg-orange-400", description: "HTML structures the content of web pages using elements and tags." },
  { name: "CSS", icon: <FaCss3Alt />, color: "bg-blue-400", description: "CSS styles web pages by defining layouts, colors, and animations." },
];

const SkillsGrid = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skill" className="relative w-full px-4 sm:px-6 md:px-10 pb-10 mt-[-60px] sm:mt-[-90px]">
      {/* Section Title */}
      <motion.div
        className="flex items-center justify-left gap-3 mb-12"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <MdBuildCircle className="text-blue-600 text-3xl sm:text-4xl" />
        <h2 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-700 to-blue-400 text-transparent bg-clip-text">
          Technical Skills
        </h2>
      </motion.div>

      {/* Skills Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="relative w-full h-40 sm:h-44 md:h-48 perspective"
              onMouseEnter={() => setHoveredSkill(index)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <motion.div
                className="w-full h-full relative transition-transform duration-500 rounded-2xl shadow-lg"
                animate={{
                  rotateY: hoveredSkill === index ? 180 : 0,
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Front Side */}
                <div
                  className={`absolute w-full h-full flex flex-col items-center justify-center p-3 rounded-2xl ${skill.color} text-white text-3xl sm:text-4xl font-bold`}
                  style={{ backfaceVisibility: "hidden" }}
                >
                  {skill.icon}
                  <span className="text-sm sm:text-base mt-2">{skill.name}</span>
                </div>

                {/* Back Side */}
                <div
                  className="absolute w-full h-full flex items-center justify-center p-4 bg-white dark:bg-gray-800 rounded-2xl text-gray-700 dark:text-gray-300 text-center text-xs sm:text-sm md:text-base shadow-lg"
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  {skill.description}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsGrid;
