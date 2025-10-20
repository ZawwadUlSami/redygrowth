/**
 * OpenAI Configuration
 * This file sets up the connection to OpenAI API for generating content
 * OpenAI is the AI that will write comments and content for us
 */

const OpenAI = require('openai');

/**
 * Create OpenAI client
 * This is what we use to generate AI content
 */
let openaiClient = null;

const getOpenAIClient = () => {
  // If we already have a client, return it
  if (openaiClient) {
    return openaiClient;
  }

  // Check if we have the API key
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('Missing OpenAI API key. Please check your .env file');
  }

  try {
    // Create the OpenAI client
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    console.log('✓ OpenAI client initialized');
    return openaiClient;

  } catch (error) {
    console.error('✗ Error initializing OpenAI client:', error.message);
    throw error;
  }
};

/**
 * Test the OpenAI connection
 */
const testConnection = async () => {
  try {
    const client = getOpenAIClient();
    // Try a simple API call to test connection
    await client.models.list();
    console.log('✓ OpenAI connection test successful');
    return true;
  } catch (error) {
    console.error('✗ OpenAI connection test failed:', error.message);
    return false;
  }
};

module.exports = {
  getOpenAIClient,
  testConnection
};

