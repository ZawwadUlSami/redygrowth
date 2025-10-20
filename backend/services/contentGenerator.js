/**
 * Content Generator Service
 * This service uses OpenAI to generate content for different communities/groups
 * Simple and straightforward - just give it a topic and community, get content back!
 */

const { getOpenAIClient } = require('../config/openai');

/**
 * Generate content using OpenAI
 * 
 * @param {string} community - The community/group name (e.g., "Tech enthusiasts", "Fitness group")
 * @param {string} topic - What to write about (e.g., "productivity tips", "workout motivation")
 * @param {string} contentType - Type of content (comment, post, reply)
 * @param {string} tone - Tone of the content (casual, professional, funny, informative)
 * @returns {Promise<string>} Generated content
 */
const generateContent = async (community, topic, contentType = 'comment', tone = 'casual') => {
  try {
    const openai = getOpenAIClient();
    
    // Create a prompt based on the parameters
    const prompt = createPrompt(community, topic, contentType, tone);
    
    console.log(`🤖 Generating ${contentType} for "${community}" about "${topic}"...`);
    
    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo', // Fast and cost-effective. Can upgrade to gpt-4 for better quality
      messages: [
        {
          role: 'system',
          content: 'You are a helpful content writer who creates engaging, natural-sounding content for online communities. Keep responses concise and authentic.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7, // Balance between creative and coherent
      max_tokens: 300 // Keep it concise (about 200-250 words)
    });
    
    const generatedContent = response.choices[0].message.content.trim();
    
    console.log('✓ Content generated successfully!');
    
    return generatedContent;
    
  } catch (error) {
    console.error('Error generating content:', error.message);
    throw new Error('Failed to generate content: ' + error.message);
  }
};

/**
 * Create a prompt for OpenAI based on parameters
 */
const createPrompt = (community, topic, contentType, tone) => {
  const toneDescriptions = {
    casual: 'friendly and conversational',
    professional: 'professional and polished',
    funny: 'humorous and entertaining',
    informative: 'educational and detailed',
    motivational: 'inspiring and uplifting'
  };
  
  const contentTypeInstructions = {
    comment: 'Write a thoughtful comment (2-3 paragraphs)',
    post: 'Write an engaging post with a clear introduction and conclusion (3-4 paragraphs)',
    reply: 'Write a brief, relevant reply (1-2 paragraphs)',
    question: 'Write an interesting question that sparks discussion'
  };
  
  return `Write a ${toneDescriptions[tone] || 'casual'} ${contentType} for a "${community}" community about "${topic}".

${contentTypeInstructions[contentType] || contentTypeInstructions.comment}

Make it sound natural and authentic, as if written by a real person who's genuinely interested in the topic. 
Don't use overly formal language or marketing speak. Just be helpful and engaging.`;
};

/**
 * Generate multiple content variations
 * Useful for getting options to choose from
 */
const generateVariations = async (community, topic, contentType = 'comment', tone = 'casual', count = 3) => {
  try {
    console.log(`🤖 Generating ${count} variations...`);
    
    // Generate multiple pieces of content in parallel
    const promises = Array(count).fill(null).map(() => 
      generateContent(community, topic, contentType, tone)
    );
    
    const variations = await Promise.all(promises);
    
    console.log(`✓ Generated ${variations.length} variations!`);
    
    return variations;
    
  } catch (error) {
    console.error('Error generating variations:', error.message);
    throw error;
  }
};

/**
 * Improve/refine existing content
 */
const improveContent = async (originalContent, improvement = 'make it more engaging') => {
  try {
    const openai = getOpenAIClient();
    
    console.log('🤖 Improving content...');
    
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a content editor who improves and refines text while maintaining the original message.'
        },
        {
          role: 'user',
          content: `Please ${improvement} for this content:\n\n${originalContent}`
        }
      ],
      temperature: 0.7,
      max_tokens: 300
    });
    
    const improvedContent = response.choices[0].message.content.trim();
    
    console.log('✓ Content improved!');
    
    return improvedContent;
    
  } catch (error) {
    console.error('Error improving content:', error.message);
    throw error;
  }
};

module.exports = {
  generateContent,
  generateVariations,
  improveContent
};

