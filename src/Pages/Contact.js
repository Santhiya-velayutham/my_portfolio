import React, { useState } from "react";
import { MdEmail, MdContactMail } from "react-icons/md";
import { FiPhoneCall } from "react-icons/fi";
import { HiLocationMarker } from "react-icons/hi";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const location = useLocation();
  const isContactPage = location.pathname === "/contact";

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: `Thank you ${formData.name}, your message has been received.`,
        showConfirmButton: false,
        timer: 2000,
        toast: true,
        position: "top-end",
      });
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.message) newErrors.message = "Message is required";
    return newErrors;
  };

  return (
    <div className={`relative w-full px-4 sm:px-6 md:px-10 pb-12 ${isContactPage ? "mt-28 sm:mt-32" : "mt-[-60px] sm:mt-[-100px]"}`}>
      {/* Title */}
      <motion.div
        className="flex items-center gap-4 mb-8 text-left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <MdContactMail className="text-blue-600 text-2xl sm:text-4xl" />
        <h2 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-blue-700 to-purple-500 text-transparent bg-clip-text">
          Contact Me
        </h2>
      </motion.div>

      {/* Grid Layout */}
      <motion.div
        className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/80 dark:bg-gray-900/90 backdrop-blur-md rounded-2xl shadow-lg p-4 sm:p-8"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Contact Info */}
        <motion.div
          className="flex flex-col space-y-6 dark:text-white"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold">Let's Connect</h2>
          <p className="text-base sm:text-lg text-gray-800 dark:text-gray-300">
            I'm happy to connect! Feel free to reach out using the details below or send me a message.
          </p>

          <div className="space-y-4">
            {[ 
              { icon: MdEmail, text: "santhiyara088@gmail.com", color: "text-blue-500" },
              { icon: FiPhoneCall, text: "+91 95856 99387", color: "text-green-500" },
              { icon: HiLocationMarker, text: "Coimbatore, Tamil Nadu, India", color: "text-red-500" }
            ].map(({ icon: Icon, text, color }, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-300 dark:border-gray-700"
                whileHover={{ scale: 1.05 }}
              >
                <Icon className={`text-3xl sm:text-4xl ${color}`} />
                <span className="text-sm sm:text-base font-medium break-words text-gray-800 dark:text-white">{text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="flex flex-col space-y-6 bg-gray-100 dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">
            Send a Message
          </h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            {["name", "email", "message"].map((field, index) => (
              <div key={index}>
                {field !== "message" ? (
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    placeholder={`Your ${field.charAt(0).toUpperCase() + field.slice(1)}`}
                    className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-sm sm:text-base text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <textarea
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    placeholder="Your Message"
                    className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-sm sm:text-base text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                  />
                )}
                {errors[field] && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1">{errors[field]}</p>
                )}
              </div>
            ))}
            <motion.button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white dark:text-white text-base sm:text-lg font-semibold rounded-lg hover:bg-blue-700 transition duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Contact;
