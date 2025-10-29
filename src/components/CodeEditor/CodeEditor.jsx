// src/components/common/CodeEditor.jsx
import React, { useState, useEffect } from 'react';

const CodeEditor = ({ codeSnippet, suggestedFix }) => {
  const [activeTab, setActiveTab] = useState('vulnerable');
  const [editedCode, setEditedCode] = useState(suggestedFix);

  // This effect ensures that if the component receives a new suggestedFix prop,
  // the editor's state updates accordingly.
  useEffect(() => {
    setEditedCode(suggestedFix);
  }, [suggestedFix]);

  const tabStyle = "px-4 py-2 text-sm font-medium rounded-t-lg focus:outline-none";
  const activeTabStyle = "bg-gray-900 text-white";
  const inactiveTabStyle = "bg-gray-700 text-gray-300 hover:bg-gray-800";

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Tab Headers */}
      <div className="bg-gray-800 rounded-t-lg">
        <button 
          onClick={() => setActiveTab('vulnerable')}
          className={`${tabStyle} ${activeTab === 'vulnerable' ? activeTabStyle : inactiveTabStyle}`}
        >
          Vulnerable Code
        </button>
        <button 
          onClick={() => setActiveTab('suggested')}
          className={`${tabStyle} ${activeTab === 'suggested' ? activeTabStyle : inactiveTabStyle}`}
        >
          Suggested Fix
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-4 bg-gray-900 rounded-b-lg">
        {activeTab === 'vulnerable' && (
          <pre className="text-white text-sm font-mono overflow-x-auto">
            <code>
              {codeSnippet.map((line) => (
                <div
                  key={line.line}
                  className={`block whitespace-pre-wrap ${line.isVulnerable ? 'bg-red-900 bg-opacity-50' : ''}`}
                >
                  {line.code}
                </div>
              ))}
            </code>
          </pre>
        )}

        {activeTab === 'suggested' && (
          <textarea
            className="w-full h-48 bg-gray-900 text-green-300 p-2 border border-gray-700 rounded-md font-mono text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={editedCode}
            onChange={(e) => setEditedCode(e.target.value)}
          />
        )}
      </div>
    </div>
  );
};

export default CodeEditor;