// src/components/Navbar/Navbar.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import the Link component

const Navbar = () => {
  return (
    <nav className="bg-white p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        {/* 2. Make the logo a Link to the homepage */}
        <Link to="/" className="text-2xl font-bold text-gray-800">
          VulnScan
        </Link>

        {/* 3. Replace all <a> tags with <Link> components */}
        <div>
          <ul className="flex space-x-6">
            <li>
              <Link to="/" className="text-gray-600 hover:text-blue-600 transition duration-300">Home</Link>
            </li>
            <li>
              <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 transition duration-300">Dashboard</Link>
            </li>
            <li>
              <Link to="/saved" className="text-gray-600 hover:text-blue-600 transition duration-300">Saved</Link>
            </li>
            <li>
              <Link to="/help" className="text-gray-600 hover:text-blue-600 transition duration-300">Help</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;