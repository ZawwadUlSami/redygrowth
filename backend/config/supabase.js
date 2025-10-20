/**
 * Supabase Configuration
 * This file sets up the connection to Supabase (our database)
 * Supabase is like a simpler alternative to MongoDB - it's a PostgreSQL database with a nice API
 */

const { createClient } = require('@supabase/supabase-js');

/**
 * Create Supabase client
 * This is what we use to talk to our database
 */
let supabase = null;

const getSupabaseClient = () => {
  // If we already have a client, return it (don't create multiple connections)
  if (supabase) {
    return supabase;
  }

  // Check if we have the required credentials
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
    throw new Error('Missing Supabase credentials. Please check your .env file');
  }

  try {
    // Create the Supabase client
    supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_KEY
    );

    console.log('✓ Supabase client initialized');
    return supabase;

  } catch (error) {
    console.error('✗ Error initializing Supabase client:', error.message);
    throw error;
  }
};

/**
 * Test the Supabase connection
 */
const testConnection = async () => {
  try {
    const client = getSupabaseClient();
    // Try a simple query to test connection
    const { error } = await client.from('generated_content').select('count');
    
    if (error && error.code !== 'PGRST116') { // PGRST116 means table doesn't exist yet (that's ok)
      throw error;
    }
    
    console.log('✓ Supabase connection test successful');
    return true;
  } catch (error) {
    console.error('✗ Supabase connection test failed:', error.message);
    return false;
  }
};

module.exports = {
  getSupabaseClient,
  testConnection
};

