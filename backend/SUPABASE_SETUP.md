# 📦 Optional: Supabase Setup

**Note**: The app works perfectly without Supabase! This is only if you want to save your generated content to a database.

---

## Why Supabase?

- **Free tier available** - No credit card required
- **Easy to use** - PostgreSQL database with simple API
- **No server needed** - Fully managed cloud database
- **Optional** - App works great without it

---

## Step 1: Create Supabase Account

1. Go to: https://supabase.com
2. Click **"Start your project"**
3. Sign up with GitHub, Google, or email
4. Create a new organization (name it anything)

---

## Step 2: Create Project

1. Click **"New Project"**
2. Fill in:
   - **Name**: `ai-content-generator` (or anything)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to you
3. Click **"Create new project"**
4. Wait 1-2 minutes for setup

---

## Step 3: Create Database Table

1. In your project, click **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Paste this SQL code:

```sql
-- Create table for storing generated content
CREATE TABLE generated_content (
  id BIGSERIAL PRIMARY KEY,
  community TEXT NOT NULL,
  topic TEXT NOT NULL,
  content_type TEXT NOT NULL,
  tone TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add index for faster queries
CREATE INDEX idx_created_at ON generated_content(created_at DESC);
CREATE INDEX idx_community ON generated_content(community);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE generated_content ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (since this is for personal use)
CREATE POLICY "Allow all operations" ON generated_content
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

4. Click **"Run"** (or press F5)
5. You should see: **"Success. No rows returned"**

---

## Step 4: Get API Credentials

1. Click **"Settings"** (gear icon in sidebar)
2. Click **"API"**
3. Find these two values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)
4. Copy both!

---

## Step 5: Add to .env File

Open your `.env` file and add:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=eyJhbGc...your-anon-key-here
```

---

## Step 6: Restart Your App

```bash
# Stop the app (Ctrl+C)
# Start it again
npm run dev
```

You should see:
```
✓ Supabase connection test successful
```

---

## ✅ That's It!

Now when you generate content, it'll be automatically saved to your database!

### View Your Data

1. Go to Supabase dashboard
2. Click **"Table Editor"**
3. Select **"generated_content"** table
4. See all your generated content!

---

## 🔍 Useful Queries

### See recent content
```sql
SELECT * FROM generated_content
ORDER BY created_at DESC
LIMIT 10;
```

### Count by community
```sql
SELECT community, COUNT(*) as total
FROM generated_content
GROUP BY community
ORDER BY total DESC;
```

### Search by topic
```sql
SELECT * FROM generated_content
WHERE topic ILIKE '%AI%'
ORDER BY created_at DESC;
```

---

## 🗑️ Delete Old Data

To clear old content:

```sql
-- Delete content older than 30 days
DELETE FROM generated_content
WHERE created_at < NOW() - INTERVAL '30 days';

-- Delete everything (careful!)
TRUNCATE TABLE generated_content;
```

---

## 💡 Tips

1. **Free Tier Limits**: 500MB database, more than enough
2. **Backups**: Supabase automatically backs up your data
3. **API Key**: The `anon` key is safe to use in frontend
4. **Monitor Usage**: Check dashboard for storage/bandwidth

---

## ❌ Want to Remove Supabase?

Simply remove these lines from `.env`:
```env
SUPABASE_URL=
SUPABASE_KEY=
```

The app will continue working, just won't save content!

---

That's all there is to it! Simple and optional. 🎉

