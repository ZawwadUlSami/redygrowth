/**
 * Content Routes
 * Simple API endpoints for generating content with AI
 */

const express = require('express');
const router = express.Router();
const { generateContent, generateVariations, improveContent } = require('../services/contentGenerator');
const { getSupabaseClient } = require('../config/supabase');

/**
 * POST /api/content/generate
 * Generate content for a community
 * 
 * Request body:
 * {
 *   community: string (e.g., "Tech enthusiasts", "Fitness group")
 *   topic: string (e.g., "AI tools", "morning routines")
 *   contentType: string (comment, post, reply, question) - optional, default: comment
 *   tone: string (casual, professional, funny, informative, motivational) - optional, default: casual
 *   variations: number (how many versions to generate) - optional, default: 1
 * }
 */
router.post('/generate', async (req, res) => {
  try {
    const { 
      community, 
      topic, 
      contentType = 'comment', 
      tone = 'casual',
      variations = 1
    } = req.body;
    
    // Validate required fields
    if (!community || !topic) {
      return res.status(400).json({ 
        error: 'Missing required fields: community and topic are required' 
      });
    }
    
    console.log(`📝 Request: Generate ${contentType} for "${community}" about "${topic}"`);
    
    let content;
    
    // Generate single or multiple variations
    if (variations > 1) {
      content = await generateVariations(community, topic, contentType, tone, variations);
    } else {
      content = await generateContent(community, topic, contentType, tone);
    }
    
    // Try to save to Supabase (optional - won't fail if Supabase not configured)
    try {
      const supabase = getSupabaseClient();
      const saveData = variations > 1 ? content : [content];
      
      for (const item of saveData) {
        await supabase.from('generated_content').insert({
          community,
          topic,
          content_type: contentType,
          tone,
          content: item,
          created_at: new Date().toISOString()
        });
      }
      console.log('✓ Content saved to database');
    } catch (dbError) {
      console.log('⚠️  Could not save to database (this is OK if Supabase not configured)');
    }
    
    // Return success response
    res.json({
      success: true,
      data: {
        community,
        topic,
        contentType,
        tone,
        content: variations > 1 ? content : content,
        variations: variations > 1 ? content.length : 1,
        timestamp: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Error in /generate:', error);
    res.status(500).json({ 
      error: 'Failed to generate content',
      message: error.message 
    });
  }
});

/**
 * POST /api/content/improve
 * Improve/refine existing content
 * 
 * Request body:
 * {
 *   content: string (the content to improve)
 *   improvement: string (what to improve, e.g., "make it shorter", "add more details")
 * }
 */
router.post('/improve', async (req, res) => {
  try {
    const { content, improvement = 'make it more engaging' } = req.body;
    
    if (!content) {
      return res.status(400).json({ 
        error: 'Content is required' 
      });
    }
    
    console.log(`✏️  Request: Improve content - ${improvement}`);
    
    const improvedContent = await improveContent(content, improvement);
    
    res.json({
      success: true,
      data: {
        original: content,
        improved: improvedContent,
        improvement,
        timestamp: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Error in /improve:', error);
    res.status(500).json({ 
      error: 'Failed to improve content',
      message: error.message 
    });
  }
});

/**
 * GET /api/content/history
 * Get previously generated content from database
 * (Only works if Supabase is configured)
 */
router.get('/history', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    
    const supabase = getSupabaseClient();
    
    const { data, error } = await supabase
      .from('generated_content')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    
    res.json({
      success: true,
      count: data.length,
      data
    });
    
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ 
      error: 'Failed to fetch history. Make sure Supabase is configured.',
      message: error.message 
    });
  }
});

/**
 * GET /api/content/templates
 * Get example templates/prompts for different scenarios
 */
router.get('/templates', (req, res) => {
  const templates = {
    techCommunity: [
      { community: 'Software Developers', topic: 'Best VS Code extensions', type: 'post' },
      { community: 'AI Enthusiasts', topic: 'ChatGPT use cases', type: 'comment' },
      { community: 'Web Developers', topic: 'React vs Vue', type: 'reply' }
    ],
    fitness: [
      { community: 'Gym Beginners', topic: 'First week workout tips', type: 'post' },
      { community: 'Running Club', topic: 'Marathon training motivation', type: 'comment' },
      { community: 'Yoga Practitioners', topic: 'Morning yoga routine', type: 'post' }
    ],
    business: [
      { community: 'Entrepreneurs', topic: 'Startup funding strategies', type: 'post' },
      { community: 'Marketing Professionals', topic: 'Social media trends 2024', type: 'comment' },
      { community: 'Remote Workers', topic: 'Productivity tools', type: 'post' }
    ],
    general: [
      { community: 'Book Lovers', topic: 'Fantasy novel recommendations', type: 'comment' },
      { community: 'Photography', topic: 'Landscape photography tips', type: 'post' },
      { community: 'Cooking Enthusiasts', topic: 'Quick dinner recipes', type: 'post' }
    ]
  };
  
  res.json({
    success: true,
    templates
  });
});

module.exports = router;

