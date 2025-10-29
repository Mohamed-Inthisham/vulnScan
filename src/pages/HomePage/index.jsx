// src/pages/HomePage/index.jsx
import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import ScanArea from '../../components/ScanArea/ScanArea';
import AIDescription from '../../components/AIDescription/AIDescription';
// Removed './index.css' import here, it belongs in main.jsx or App.jsx for global styles.

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="container mx-auto p-4">
        <ScanArea />
        <AIDescription />
      </main>
    </div>
  );
};

export default HomePage;