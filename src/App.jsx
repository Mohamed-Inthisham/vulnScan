// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ScanResultsPage from './pages/ScanResultsPage';
import VulnerabilityDetailPage from './pages/VulnerabilityDetailPage';
import RiskSummaryPage from './pages/RiskSummaryPage'; 
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<HomePage />} />

        {/* Scan Results Routes */}
        <Route path="/results" element={<ScanResultsPage />} />
        {/* 2. Add the dynamic route for a single issue */}
        <Route path="/results/:issueId" element={<VulnerabilityDetailPage />} />
        <Route path="/summary-report" element={<RiskSummaryPage />} />

        {/* Placeholder routes for future pages */}
        {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
        {/* <Route path="/saved" element={<SavedScansPage />} /> */}
        {/* <Route path="/help" element={<HelpPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;