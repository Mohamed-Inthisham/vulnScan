// src/components/ScanArea/ScanArea.jsx

import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../Buttons/PrimaryButton';
import SecondaryButton from '../Buttons/SecondaryButton';

const ScanArea = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // --- Component State ---
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [pastedCode, setPastedCode] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // --- Event Handlers ---

  const handleUploadBoxClick = () => {
    // Programmatically click the hidden file input
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles(files);
    if (files.length > 0) {
      setError(null); // Clear error if files are selected
    }
  };

  const handlePastedCodeChange = (e) => {
    setPastedCode(e.target.value);
    if (e.target.value.trim() !== '') {
      setError(null); // Clear error if user starts typing
    }
  };

  const handleClear = () => {
    setPastedCode('');
    setSelectedFiles([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
    setError(null);
  };

  // --- Mock API Call ---
  // This is a fake function to simulate a network request.
  // It waits for 2 seconds then resolves, mimicking a backend process.
  const analyzeCodeWithAPI = (code, files) => {
    console.log("Analyzing code and files...", { code, files });
    return new Promise(resolve => setTimeout(resolve, 2000)); // 2-second delay
  };

  const handleScan = async () => {
    // 1. Validate input: Ensure there's either code or a file
    if (pastedCode.trim() === '' && selectedFiles.length === 0) {
      setError("Cannot scan: Please paste code or upload at least one file.");
      return;
    }

    // 2. Start the loading process
    setError(null);
    setIsLoading(true);

    try {
      // --- REAL API CALL SECTION ---
      // When you have your API, uncomment and replace this section.
      /*
      const formData = new FormData();
      formData.append('code', pastedCode);
      selectedFiles.forEach(file => formData.append('files', file));

      const response = await fetch('YOUR_API_ENDPOINT_URL_HERE', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('API call failed!');
      }

      const results = await response.json();
      */
      // --- END OF REAL API CALL SECTION ---


      // 3. For now, we use the mock function to simulate the delay
      await analyzeCodeWithAPI(pastedCode, selectedFiles);
      const mockResults = { message: "Scan complete!", issuesFound: 5 }; // Fake results data

      // 4. On success, navigate to the results page, passing data via state
      navigate('/results', { state: { scanData: mockResults } });

    } catch (apiError) {
      // Handle any errors from the real or mock API call
      console.error("Failed to scan:", apiError);
      setError("Something went wrong during the scan. Please try again.");
    } finally {
      // 5. This 'finally' block runs whether the API call succeeds or fails
      setIsLoading(false); // Stop the loading process
    }
  };

  // --- JSX Render ---
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-4">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
        Upload or Paste Code for Vulnerability Scan
      </h2>
      <p className="text-gray-600 mt-2 mb-6">
        AI scans your source code for risky patterns (SQL Injection, buffer overflow, hardcoded secrets, etc.)
      </p>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 flex justify-between items-center" role="alert">
          <span className="block sm:inline">{error}</span>
          <button onClick={() => setError(null)} className="text-red-700 hover:text-red-900 font-bold ml-4" aria-label="Close">&times;</button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="md:col-span-2">
          <textarea
            className="w-full h-80 p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            placeholder="Paste code here..."
            value={pastedCode}
            onChange={handlePastedCodeChange}
            disabled={isLoading} // Disable textarea while loading
          ></textarea>

          <div className="flex space-x-4 mt-4">
            <PrimaryButton onClick={handleScan} isLoading={isLoading}>
              {isLoading ? 'Analyzing...' : 'Scan for Vulnerabilities'}
            </PrimaryButton>
            <SecondaryButton onClick={handleClear} disabled={isLoading}>
              Clear
            </SecondaryButton>
          </div>
        </div>

        {/* Right Column */}
        <div className="md:col-span-1">
          <div
            className={`h-40 border-2 border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center text-center p-4 bg-gray-50 transition duration-200 ${!isLoading ? 'hover:bg-gray-100 cursor-pointer' : 'opacity-50'}`}
            onClick={!isLoading ? handleUploadBoxClick : undefined}
          >
            <span className="text-gray-600 text-lg font-medium">Upload file(s)</span>
            <span className="text-gray-400 text-sm mt-2">Choose java.py.c.ts ...</span>
            <input
              type="file"
              multiple
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
              disabled={isLoading}
              accept=".java,.py,.c,.ts,.js,.php,.cpp,.cs,.go,.rb,.swift,.kt,.json,.xml"
            />
          </div>

          {selectedFiles.length > 0 && (
            <div className="mt-4 p-3 bg-gray-50 rounded-md border border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-1">Selected Files:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                {selectedFiles.map((file, index) => (
                  <li key={index} className="truncate">
                    <span className="text-blue-500">📄</span> {file.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScanArea;