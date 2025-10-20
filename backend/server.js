/**
 * Main Server File
 * This is the entry point for our Express backend server
 * Simple AI Content Generator - no database complexity, just OpenAI!
 */

// Import required modules
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Create Express app
const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000'
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Initialize services
 */
const initializeServices = async () => {
  try {
    // Test OpenAI connection
    const { testConnection: testOpenAI } = require('./config/openai');
    await testOpenAI();
    
    // Test Supabase connection (optional - only if you want to save generated content)
    try {
      const { testConnection: testSupabase } = require('./config/supabase');
      await testSupabase();
    } catch (error) {
      console.log('⚠️  Supabase not configured (optional). Content will not be saved.');
    }
    
    console.log('✓ All services initialized successfully!');
  } catch (error) {
    console.error('✗ Service initialization error:', error.message);
    if (error.message.includes('OpenAI')) {
      console.log('\n📝 Make sure you have OPENAI_API_KEY in your .env file');
      console.log('Get your API key from: https://platform.openai.com/api-keys\n');
    }
  }
};

// Initialize services
initializeServices();

/**
 * API Routes
 */
const contentRoutes = require('./routes/content');
app.use('/api/content', contentRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'AI Content Generator API is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to AI Content Generator API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      generate: '/api/content/generate',
      history: '/api/content/history'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found',
    path: req.path 
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health\n`);
});

// Handle shutdown gracefully
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down server...');
  process.exit(0);
});
