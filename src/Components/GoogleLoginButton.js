import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';

const GoogleLoginButton = () => {
  const navigate = useNavigate();

  const handleLoginSuccess = (response) => {
    // The response contains the Google login token.
    console.log('Login successful, Google response:', response);

    // You can send this token to your backend to verify and log the user in
    // For example, you can use fetch/axios to send it to your backend API

    // On successful login, navigate to dashboard
    navigate('/dashboard');
  };

  const handleLoginFailure = (error) => {
    console.log('Login failed', error);
  };

  return (
    <div>
      <GoogleLogin
        onSuccess={handleLoginSuccess}
        onError={handleLoginFailure}
      />
    </div>
  );
};

export default GoogleLoginButton;