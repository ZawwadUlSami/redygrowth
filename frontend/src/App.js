/**
 * Main App Component
 * Simple AI Content Generator
 */

import React from 'react';
import { FaPencilAlt } from 'react-icons/fa';
import './App.css';
import ContentGenerator from './components/ContentGenerator';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <FaPencilAlt className="header-icon" />
            <h1>AI Content Generator</h1>
            <p className="header-subtitle">Create engaging content for any community in seconds</p>
          </div>
        </div>
      </header>

      <main className="main-content">
        <ContentGenerator />
      </main>

      <footer className="footer">
        <div className="container text-center">
          <p className="text-muted">
            Powered by OpenAI • Simple & Fast
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
