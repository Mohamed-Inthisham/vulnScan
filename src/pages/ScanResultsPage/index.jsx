// src/pages/ScanResultsPage/index.jsx

import React from 'react';
// import { useLocation, useNavigate, Link } from 'react-router-dom'; //use this when using real data
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import SeverityBadge from '../../components/SeverityBadge/SeverityBadge';
import PrimaryButton from '../../components/Buttons/PrimaryButton';
import SecondaryButton from '../../components/Buttons/SecondaryButton';
import { MOCK_SCAN_DATA } from '../../data/mockData'; 

// --- Static Mock Data ---
// This data simulates what your real API would return.
// const MOCK_SCAN_DATA = {
//   totalIssues: 16,
//   modelStatus: 'Active',
//   confidenceAvg: 0.89,
//   issues: [
//     { id: 1, file: 'src/db/UserDAO.java', line: 87, vulnerability: 'SQL Injection', severity: 'High', confidence: 0.92 },
//     { id: 2, file: 'src/utils/EncryptionUtil.py', line: 42, vulnerability: 'Hardcoded Secret', severity: 'Medium', confidence: 0.85 },
//     { id: 3, file: 'src/native/buffer.c', line: 133, vulnerability: 'Buffer Overflow', severity: 'High', confidence: 0.90 },
//     { id: 4, file: 'src/web/AuthController.ts', line: 58, vulnerability: 'Weak Password Policy', severity: 'Low', confidence: 0.73 },
//     { id: 5, file: 'src/api/Upload.go', line: 21, vulnerability: 'Path Traversal', severity: 'High', confidence: 0.88 },
//   ],
// };


const ScanResultsPage = () => {
  const navigate = useNavigate();
  
  // --- REAL DATA FETCHING LOGIC (Commented out for now) ---
  // When you switch to real data, you will use the useLocation hook
  // to get the data passed from the homepage.
  /*
  const location = useLocation();
  const scanData = location.state?.scanData;

  if (!scanData) {
    // This is a guard clause to handle cases where a user navigates
    // to this page directly without any scan data.
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <main className="container mx-auto p-4 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">No Scan Data Found</h1>
          <p className="text-gray-600 mb-6">
            Please go back to the homepage and start a new scan.
          </p>
          <Link to="/" className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700">
            Back to Home
          </Link>
        </main>
      </div>
    );
  }
  */
  // For now, we use our static mock data for development:
  const scanData = MOCK_SCAN_DATA;

  // --- Handlers for Buttons ---
  const handleRescan = () => {
    // Navigate back to the homepage to start a new scan
    navigate('/');
  };

  const handleExport = () => {
    // In a real app, this would trigger a file download with the report data.
    navigate('/summary-report', { state: { scanData: scanData } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Scan Results — AI found {scanData.totalIssues} issues
            </h1>
            <div className="mt-2 px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-full inline-block">
              Model status: {scanData.modelStatus} • Confidence avg: {scanData.confidenceAvg}
            </div>
          </div>
          <div className="flex space-x-3 mt-4 md:mt-0">
            <SecondaryButton onClick={handleExport}>Show Report</SecondaryButton>
            <PrimaryButton onClick={handleRescan}>Re-scan Code</PrimaryButton>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-300">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">File</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Line</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vulnerability</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Confidence</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {scanData.issues.map((issue) => (
                <tr key={issue.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">{issue.file}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{issue.line}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 font-medium">{issue.vulnerability}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <SeverityBadge severity={issue.severity} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{(issue.confidence * 100).toFixed(0)}%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <Link to={`/results/${issue.id}`} className="text-blue-600 hover:text-blue-800">
                      View details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default ScanResultsPage;