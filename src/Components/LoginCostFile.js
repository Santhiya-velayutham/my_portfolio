import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGoogle, FaGithub, FaFacebookF } from 'react-icons/fa';
import background from '../Images/backimg.jpg';
import profileImage from '../Images/profile.jpg';

function LoginCostFile() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const validateForm = () => {
    let isValid = true;
    const newErrors = { username: '', password: '' };

    if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters long.';
      isValid = false;
    }
    if (password.length < 5) {
      newErrors.password = 'Password must be at least 5 characters long.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (validateForm()) {
      navigate('/empmaster');
    }
  };

  const handleSocialLogin = (provider) => {
    alert(`${provider} login coming soon...`);
  };

  return (
    <div
      className="w-full min-h-screen pt-[90px] px-4 overflow-x-hidden bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${background})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white bg-opacity-95 rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-sm mx-auto"
      >
        {/* Profile Image */}
        <div className="flex justify-center mb-4">
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            src={profileImage}
            alt="Profile"
            className="w-14 h-14 rounded-full shadow-md object-cover"
          />
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-800 mb-5">
          Login
        </h2>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-400"
              placeholder="Enter username"
            />
            {errors.username && (
              <p className="text-xs text-red-500 mt-1">{errors.username}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-400"
              placeholder="Enter password"
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
            )}
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md text-sm transition-all duration-200"
          >
            Login
          </motion.button>
        </form>

        {/* Social Login */}
        <div className="my-4 text-center text-gray-500 text-sm">or login with</div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSocialLogin('Google')}
            className="p-2.5 bg-red-500 hover:bg-red-600 text-white rounded-full"
          >
            <FaGoogle size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSocialLogin('GitHub')}
            className="p-2.5 bg-gray-800 hover:bg-gray-900 text-white rounded-full"
          >
            <FaGithub size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSocialLogin('Facebook')}
            className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full"
          >
            <FaFacebookF size={16} />
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default LoginCostFile;
