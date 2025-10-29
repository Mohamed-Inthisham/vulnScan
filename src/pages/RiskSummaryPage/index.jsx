// src/pages/RiskSummaryPage/index.jsx

import React, { useMemo } from 'react';
// import { useLocation, Link, useNavigate } from 'react-router-dom';
import {  Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import PrimaryButton from '../../components/Buttons/PrimaryButton';
import SecondaryButton from '../../components/Buttons/SecondaryButton';
import { MOCK_SCAN_DATA } from '../../data/mockData';
import VulnerabilityBarChart from '../../components/Charts/VulnerabilityBarChart'; // 1. Import Bar Chart
import SeverityDoughnutChart from '../../components/Charts/SeverityDoughnutChart'; // 2. Import Doughnut Chart

const RiskSummaryPage = () => {
  const navigate = useNavigate();
  const scanData = MOCK_SCAN_DATA;

  // Data Calculation (no changes needed, it's already perfect for our charts)
  const summaryData = useMemo(() => {
    if (!scanData?.issues) return null;
    const severityCounts = { High: 0, Medium: 0, Low: 0 };
    const vulnerabilityCounts = {};
    scanData.issues.forEach(issue => {
      severityCounts[issue.severity]++;
      const shortName = issue.vulnerability.split(' ')[0].replace('Hardcoded', 'Secrets');
      if (vulnerabilityCounts[shortName]) {
        vulnerabilityCounts[shortName].count++;
      } else {
        vulnerabilityCounts[shortName] = { count: 1, severity: issue.severity };
      }
    });
    const chartData = Object.entries(vulnerabilityCounts).map(([label, data]) => ({
      label,
      count: data.count,
      severity: data.severity
    })).sort((a, b) => b.count - a.count);
    return { severityCounts, chartData, totalIssues: scanData.issues.length };
  }, [scanData]);

  // Event Handlers (no change)
  const handleBackToUpload = () => navigate('/');
  const handleExportPdf = () => alert('Exporting PDF report...');

  // Guard Clause (no change)
  if (!summaryData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto p-4 md:p-8 text-center">
          <h1 className="text-2xl font-bold">No Scan Data Found</h1>
          <Link to="/" className="text-blue-600">Back to Home</Link>
        </main>
      </div>
    );
  }

  // The BarChartPlaceholder component is now REMOVED from here.

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Risk Summary Report</h1>

        {/* Stat Cards (no change) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow"><p className="text-sm text-gray-500">High</p><p className="text-4xl font-bold text-red-500">{summaryData.severityCounts.High}</p></div>
          <div className="bg-white p-6 rounded-lg shadow"><p className="text-sm text-gray-500">Medium</p><p className="text-4xl font-bold text-yellow-500">{summaryData.severityCounts.Medium}</p></div>
          <div className="bg-white p-6 rounded-lg shadow"><p className="text-sm text-gray-500">Low</p><p className="text-4xl font-bold text-green-500">{summaryData.severityCounts.Low}</p></div>
        </div>

        {/* Main Content Area with Real Charts */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: Bar Chart and Buttons */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow h-80">
              {/* 3. Render the real bar chart component */}
              <VulnerabilityBarChart chartData={summaryData.chartData} />
            </div>
            <div className="mt-6 flex space-x-4">
              <SecondaryButton onClick={handleExportPdf}>Export PDF</SecondaryButton>
              <PrimaryButton onClick={handleBackToUpload}>Back to Upload</PrimaryButton>
            </div>
          </div>
          
          {/* Right: Doughnut Chart and Summary Box */}
          <div className="w-full space-y-8">
            <div className="bg-white p-6 rounded-lg shadow h-72">
              {/* 4. Render the real doughnut chart component */}
              <SeverityDoughnutChart severityData={summaryData.severityCounts} />
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-gray-800 mb-3">Summary</h3>
              <p className="text-sm text-gray-600">
                Total {summaryData.totalIssues} issues detected.
                <br />
                Prioritize High risks first, then Medium.
                <br />
                Export a PDF and share with your team.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RiskSummaryPage;