import React from 'react';

const AIDescription = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6 text-center"> {/* Added text-center here */}
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        What does the AI do?
      </h3>
      {/* Wrap the ul content in a div that is centered and has a max-width, OR
          make the ul itself inline-block and center it with text-center on parent.
          Let's try the inline-block approach for the ul: */}
      <ul className="list-disc text-gray-700 space-y-1 inline-block text-left"> {/* Make ul inline-block and then left-align its own text */}
        <li>Analyzes code tokens & patterns</li>
        <li>Flags risky lines with severity & confidence</li>
        <li>Explains why and suggests a secure fix</li>
      </ul>
    </div>
  );
};

export default AIDescription;