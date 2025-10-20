/**
 * Entry point for React app
 * This is where our React application starts
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Get the root element from HTML
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render our App component
// StrictMode helps catch potential problems in development
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

