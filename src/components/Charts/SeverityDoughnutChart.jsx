// src/components/charts/SeverityDoughnutChart.jsx
import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const SeverityDoughnutChart = ({ severityData }) => {
  const data = {
    labels: ['High', 'Medium', 'Low'],
    datasets: [
      {
        label: 'Issues by Severity',
        data: [severityData.High, severityData.Medium, severityData.Low],
        backgroundColor: [
          'rgba(239, 68, 68, 0.7)',  // Red
          'rgba(245, 158, 11, 0.7)', // Yellow
          'rgba(34, 197, 94, 0.7)',   // Green
        ],
        borderColor: [
          'rgba(255, 255, 255, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Risk Distribution',
        font: { size: 16 }
      },
    },
  };

  return <Doughnut data={data} options={options} />;
};

export default SeverityDoughnutChart;