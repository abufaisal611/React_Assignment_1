// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import ErrorBoundary from './components/error/ErrorBoundary.jsx';
import { logError } from './utils/logger.js';

// [REQ-12] Register global runtime error mapping handlers for exceptions caught outside standard React rendering loops
window.onerror = (message, source, lineno, colno, error) => {
  logError('GlobalWindowRuntimeError', error || new Error(message));
  return false;
};

window.addEventListener('unhandledrejection', (event) => {
  logError('GlobalPromiseRejectionError', event.reason || new Error('Unhandled promise exception occurred.'));
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Wrap whole root shell frame under fallback protection layouts securely */}
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);