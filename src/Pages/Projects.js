import React from "react";
import { useNavigate, Link } from "react-router-dom"; // Import Link and useNavigate for navigation
import cost from '../Images/cost.jpg';
import online from '../Images/Blogs.png';

const projectData = [
  {
    id: 1,
    title: "Online Library Management",
    description: "An Online Library Management System is a web-based application that automates library operations, including managing the lifecycle of library resources.",
    image: online,
    route: "/manage",
  },

  {
    id: 3,
    title: "Reduce Cost",
    description: "Cost reduction in this context means lowering the expense incurred per box by improving worker efficiency.",
    image: cost,
    route: "/costlogin",
  },
];

function Projects() {
  const navigate = useNavigate(); // Move useNavigate inside the component

  return (
    <div className="container mx-auto px-4 pt-32 py-16">
      <h2 className="text-3xl font-bold text-left text-gray-800 mb-8">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectData.map((proj) => (
          <div key={proj.id} className="bg-white shadow-lg rounded-lg p-4">
            <img src={proj.image} alt={proj.title} className="w-full h-80 object-cover rounded" />
            <h3 className="text-xl font-semibold mt-4">{proj.title}</h3>
            <p className="text-gray-700 mt-2">{proj.description}</p>
            <button
              onClick={() => navigate(proj.route)} // Use proj.route here
              className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;