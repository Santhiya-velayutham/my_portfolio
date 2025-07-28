import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { motion } from "framer-motion";
import { FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaBars, FaTimes, FaBriefcase } from "react-icons/fa";
import { AuthContext } from './Authcontext';
import LoImage from '../Images/Profes.jpg';

function LoginFile() {
  const { login, signup } = useContext(AuthContext);
  const [usernameInput, setUsernameInput] = useState('');
  const [userpassInput, setUserpassInput] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [errors, setErrors] = useState({ username: '', password: '' });
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { path: "/home", label: "Home", icon: <FaHome /> },
    { path: "/about", label: "About", icon: <FaUser /> },
    { path: "/projects", label: "Projects", icon: <FaProjectDiagram /> },
    { path: "/contact", label: "Contact", icon: <FaEnvelope /> },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (usernameInput.length < 3) {
      setErrors({ username: 'Username must be at least 3 characters long.', password: '' });
      return;
    }
    if (userpassInput.length < 5) {
      setErrors({ username: '', password: 'Password must be at least 5 characters long.' });
      return;
    }

    if (isSignup) {
      signup(usernameInput, userpassInput);
      alert('Signup successful! Please log in.');
      setIsSignup(false);
    } else {
      login(usernameInput, userpassInput);
      navigate('/manage');
    }
  };

  const handleGoogleLoginSuccess = (response) => {
    const { credential } = response;
    login(credential, 'dummyPassword');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-blue-500 to-purple-600">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md">
        <div className="flex items-center justify-between py-4 px-6 md:px-12">
          <motion.h1 className="text-2xl font-bold flex items-center space-x-2 transition-all hover:scale-105">
            <FaBriefcase className="text-blue-500 text-3xl" />
            <Link to="/" className="text-gray-900 dark:text-white">Portfolio</Link>
          </motion.h1>

          <div className="hidden md:flex flex-1 justify-center space-x-10">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center px-4 py-2 text-lg font-medium transition-all group text-gray-900 dark:text-white hover:text-blue-500"
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          <motion.button
            className="md:hidden text-3xl text-gray-900 dark:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            animate={{ rotate: menuOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </motion.button>
        </div>

        {menuOpen && (
          <motion.div
            className="absolute top-16 left-0 w-full flex flex-col items-center py-4 bg-white dark:bg-gray-900 shadow-lg md:hidden"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center py-3 text-lg text-gray-900 dark:text-white hover:text-blue-500 transition-all"
                onClick={() => setMenuOpen(false)}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Login Section */}
      <div className="flex justify-center items-center min-h-screen pt-24 px-4">
        <div className="flex flex-col md:flex-row w-full max-w-5xl shadow-2xl bg-white dark:bg-gray-900 rounded-2xl overflow-hidden">

          {/* Left Section - Full Image Cover */}
          <div className="md:w-1/2 hidden md:block">
            <img src={LoImage} alt="Login Visual" className="object-cover w-full h-full" />
          </div>

          {/* Right Section - Form */}
          <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-4">
              {isSignup ? 'Create an Account' : 'Welcome Back'}
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-300">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}
              <button onClick={() => setIsSignup(!isSignup)} className="text-blue-500 hover:underline ml-1">
                {isSignup ? 'Login' : 'Sign Up'}
              </button>
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-gray-700 dark:text-gray-300">Username</label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300"
                  placeholder="Enter your username"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                />
                {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300">Password</label>
                <input
                  type="password"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300"
                  placeholder="Enter your password"
                  value={userpassInput}
                  onChange={(e) => setUserpassInput(e.target.value)}
                />
                {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
              </div>

              <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-3 rounded-lg hover:from-purple-500 hover:to-blue-500 transition">
                {isSignup ? 'Sign Up' : 'Login'}
              </button>
            </form>

            {/* Google Login */}
            <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
              <div className="flex justify-center mt-4">
                <GoogleLogin onSuccess={handleGoogleLoginSuccess} onError={() => console.log('Google login error')} />
              </div>
            </GoogleOAuthProvider>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginFile;
