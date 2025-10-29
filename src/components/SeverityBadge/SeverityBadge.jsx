// src/components/common/SeverityBadge.jsx
import React from 'react';

const SeverityBadge = ({ severity }) => {
  // Define styles based on the severity level
  const severityStyles = {
    High: 'bg-red-100 text-red-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Low: 'bg-green-100 text-green-800',
  };

  // Get the appropriate style or a default
  const badgeStyle = severityStyles[severity] || 'bg-gray-100 text-gray-800';

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeStyle}`}>
      {severity}
    </span>
  );
};

export default SeverityBadge;