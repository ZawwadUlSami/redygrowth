/**
 * API Service
 * Simple functions to communicate with our backend
 */

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 seconds (AI generation can take time)
});

/**
 * Generate content
 */
export const generateContent = async (community, topic, contentType = 'comment', tone = 'casual', variations = 1) => {
  try {
    const response = await api.post('/content/generate', {
      community,
      topic,
      contentType,
      tone,
      variations
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Improve existing content
 */
export const improveContent = async (content, improvement = 'make it more engaging') => {
  try {
    const response = await api.post('/content/improve', {
      content,
      improvement
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get content history
 */
export const getHistory = async (limit = 20) => {
  try {
    const response = await api.get('/content/history', {
      params: { limit }
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get templates
 */
export const getTemplates = async () => {
  try {
    const response = await api.get('/content/templates');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Health check
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default api;
