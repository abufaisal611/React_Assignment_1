// src/components/error/FallbackUI.jsx
import React from 'react';

const FallbackUI = ({ error, onReset, isGlobal = false }) => {
  return (
    <div className="p-6 max-w-xl mx-auto my-8 bg-red-50 border border-red-200 rounded-xl shadow-sm text-center">
      <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center justify-center gap-2">
        <span className="text-red-600">⚠️</span> Something went wrong
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        {isGlobal 
          ? "A critical dashboard crash occurred. Please reload the browser application." 
          : "This section could not be displayed. The rest of the page is still working."}
      </p>
      
      {error && (
        <details className="text-left bg-white p-3 border border-red-100 rounded mb-4 text-xs font-mono text-red-700 whitespace-pre-wrap">
          <summary className="cursor-pointer font-semibold text-slate-700 mb-1 select-none">
            Show error details
          </summary>
          {error.toString()}
        </details>
      )}

      {!isGlobal && onReset && (
        <button
          onClick={onReset}
          className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white font-medium text-sm rounded-lg transition-colors shadow-sm"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default FallbackUI;