// src/components/Buttons/PrimaryButton.jsx
import React from 'react';
import Spinner from '../Spinner/Spinner'; // Import the spinner

const PrimaryButton = ({ children, onClick, type = "button", className = "", isLoading = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      // Disable the button when isLoading is true
      disabled={isLoading}
      // Add styles for the disabled state
      className={`px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 flex items-center justify-center ${
        isLoading ? 'cursor-not-allowed opacity-75' : ''
      } ${className}`}
    >
      {/* Conditionally render Spinner or children */}
      {isLoading ? <Spinner /> : children}
    </button>
  );
};

export default PrimaryButton;