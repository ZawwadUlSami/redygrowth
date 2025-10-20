/**
 * Content Generator Component
 * Main interface for generating AI content
 */

import React, { useState, useEffect } from 'react';
import { FaMagic, FaCopy, FaRedo, FaCheck } from 'react-icons/fa';
import { generateContent, healthCheck } from '../services/api';
import './ContentGenerator.css';

function ContentGenerator() {
  // Form state
  const [community, setCommunity] = useState('');
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState('comment');
  const [tone, setTone] = useState('casual');
  const [variations, setVariations] = useState(1);
  
  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);
  const [serverStatus, setServerStatus] = useState('checking');
  const [copiedIndex, setCopiedIndex] = useState(null);

  // Check server status on load
  useEffect(() => {
    checkServer();
  }, []);

  const checkServer = async () => {
    try {
      await healthCheck();
      setServerStatus('connected');
    } catch {
      setServerStatus('error');
    }
  };

  // Handle form submission
  const handleGenerate = async (e) => {
    e.preventDefault();
    
    if (!community.trim() || !topic.trim()) {
      setError('Please fill in both community and topic');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await generateContent(
        community,
        topic,
        contentType,
        tone,
        parseInt(variations)
      );
      setResults(response.data);
    } catch (err) {
      setError(err.error || err.message || 'Failed to generate content');
    } finally {
      setLoading(false);
    }
  };

  // Copy content to clipboard
  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      alert('Failed to copy to clipboard');
    }
  };

  // Quick fill examples
  const fillExample = (example) => {
    setCommunity(example.community);
    setTopic(example.topic);
    setContentType(example.type);
  };

  const examples = [
    { community: 'Tech Enthusiasts', topic: 'AI tools for productivity', type: 'post' },
    { community: 'Fitness Community', topic: 'Morning workout motivation', type: 'comment' },
    { community: 'Book Lovers', topic: 'Science fiction recommendations', type: 'comment' }
  ];

  return (
    <div className="container">
      {/* Server Status */}
      <div className={`alert ${serverStatus === 'connected' ? 'alert-success' : serverStatus === 'error' ? 'alert-error' : 'alert-info'}`}>
        {serverStatus === 'connected' && '✓ Connected to server'}
        {serverStatus === 'error' && '✗ Server not running. Please start the backend.'}
        {serverStatus === 'checking' && '⏳ Checking server...'}
      </div>

      {/* Generator Form */}
      <div className="generator-card">
        <h2 className="card-title">Generate Content</h2>
        
        <form onSubmit={handleGenerate}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="community">Community/Group *</label>
              <input
                type="text"
                id="community"
                className="input"
                placeholder="e.g., Tech Enthusiasts, Fitness Group"
                value={community}
                onChange={(e) => setCommunity(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="topic">Topic/Subject *</label>
              <input
                type="text"
                id="topic"
                className="input"
                placeholder="e.g., AI tools, morning routines"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contentType">Content Type</label>
              <select
                id="contentType"
                className="input"
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                disabled={loading}
              >
                <option value="comment">Comment (2-3 paragraphs)</option>
                <option value="post">Post (3-4 paragraphs)</option>
                <option value="reply">Reply (1-2 paragraphs)</option>
                <option value="question">Question</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="tone">Tone</label>
              <select
                id="tone"
                className="input"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                disabled={loading}
              >
                <option value="casual">Casual & Friendly</option>
                <option value="professional">Professional</option>
                <option value="funny">Funny & Humorous</option>
                <option value="informative">Informative</option>
                <option value="motivational">Motivational</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="variations">Variations: {variations}</label>
              <input
                type="range"
                id="variations"
                min="1"
                max="5"
                value={variations}
                onChange={(e) => setVariations(e.target.value)}
                disabled={loading}
                className="slider"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
            {loading ? (
              <>
                <div className="spinner"></div>
                Generating...
              </>
            ) : (
              <>
                <FaMagic /> Generate Content
              </>
            )}
          </button>
        </form>

        {/* Quick Examples */}
        <div className="examples-section">
          <p className="examples-label">Quick Examples:</p>
          <div className="examples-buttons">
            {examples.map((example, index) => (
              <button
                key={index}
                className="btn btn-example"
                onClick={() => fillExample(example)}
                disabled={loading}
              >
                {example.community}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Results */}
      {results && (
        <div className="results-section fade-in">
          <h2 className="section-title">Generated Content</h2>
          
          <div className="results-info">
            <span className="badge badge-success">
              {results.community}
            </span>
            <span className="badge badge-info">
              {results.topic}
            </span>
            <span className="badge badge-warning">
              {results.contentType}
            </span>
            <span className="badge badge-purple">
              {results.tone}
            </span>
          </div>

          {Array.isArray(results.content) ? (
            // Multiple variations
            <div className="variations-grid">
              {results.content.map((item, index) => (
                <div key={index} className="result-card">
                  <div className="result-header">
                    <span className="result-number">Version {index + 1}</span>
                    <button
                      className="btn btn-small btn-copy"
                      onClick={() => handleCopy(item, index)}
                    >
                      {copiedIndex === index ? (
                        <>
                          <FaCheck /> Copied!
                        </>
                      ) : (
                        <>
                          <FaCopy /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div className="result-content">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Single result
            <div className="result-card">
              <div className="result-header">
                <span className="result-number">Generated Content</span>
                <button
                  className="btn btn-small btn-copy"
                  onClick={() => handleCopy(results.content, 0)}
                >
                  {copiedIndex === 0 ? (
                    <>
                      <FaCheck /> Copied!
                    </>
                  ) : (
                    <>
                      <FaCopy /> Copy
                    </>
                  )}
                </button>
              </div>
              <div className="result-content">
                {results.content}
              </div>
            </div>
          )}

          <div className="result-actions">
            <button
              className="btn btn-secondary"
              onClick={() => {
                setResults(null);
                setError(null);
              }}
            >
              <FaRedo /> Generate New
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !results && !error && serverStatus === 'connected' && (
        <div className="empty-state">
          <FaMagic className="empty-icon" />
          <h3>Ready to Generate</h3>
          <p>Fill in the form above and let AI create engaging content for you!</p>
        </div>
      )}
    </div>
  );
}

export default ContentGenerator;

