// src/components/common/Spinner.jsx
import React from 'react';

const Spinner = () => {
  return (
    <div
      className="h-5 w-5 animate-spin rounded-full border-2 border-solid border-white border-t-transparent"
      role="status"
      aria-label="loading"
    ></div>
  );
};

export default Spinner;