# 🤖 AI Content Generator

**Simple AI-powered tool to generate engaging content for any community using OpenAI**

No complicated setup. No database required (Supabase is optional). Just OpenAI and you're ready to go!

---

## 🚀 Quick Start (Localhost)

### Step 1: Get OpenAI API Key (2 minutes)

1. Go to: https://platform.openai.com/api-keys
2. Sign up or log in
3. Click **"Create new secret key"**
4. Copy the key (starts with `sk-...`)
5. **Save it somewhere safe!** You'll need it in Step 3

💡 **Free trial**: OpenAI gives you $5 free credit to start

---

### Step 2: Install Dependencies

```bash
# Make sure you're in the project folder
cd Reddit_Growth_Tool

# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

This takes 1-2 minutes. Grab a coffee ☕

---

### Step 3: Create `.env` File

In the **main folder** (Reddit_Growth_Tool), create a file called `.env`:

```env
# Server Port
PORT=5000

# OpenAI API Key (REQUIRED)
OPENAI_API_KEY=sk-your-key-here

# Frontend URL
CLIENT_URL=http://localhost:3000

# Supabase (OPTIONAL - only if you want to save generated content)
# Leave these empty if you don't need database
SUPABASE_URL=
SUPABASE_KEY=
```

**Replace** `sk-your-key-here` with your actual OpenAI API key from Step 1!

That's it! No database setup needed. The app works perfectly without Supabase.

---

### Step 4: Run the App

```bash
npm run dev
```

This starts both backend and frontend together!

You'll see:
```
✓ OpenAI client initialized
✓ All services initialized successfully!
🚀 Server running on port 5000

[Frontend]
webpack compiled successfully
```

---

### Step 5: Open in Browser

Go to: **http://localhost:3000**

You should see the AI Content Generator! 🎉

---

## 📝 How to Use

1. **Enter Community**: E.g., "Tech Enthusiasts", "Fitness Group"
2. **Enter Topic**: E.g., "AI tools", "morning workout tips"
3. **Choose Type**: Comment, Post, Reply, or Question
4. **Select Tone**: Casual, Professional, Funny, etc.
5. **Choose Variations**: How many versions to generate (1-5)
6. **Click Generate**: Wait 5-10 seconds
7. **Copy & Use**: Click copy button to use the content!

---

## 🎯 Example Use Cases

### Tech Community
- **Community**: "Software Developers"
- **Topic**: "Best VS Code extensions"
- **Type**: Post
- **Tone**: Informative

### Fitness Community
- **Community**: "Gym Beginners"
- **Topic**: "First week workout motivation"
- **Type**: Comment
- **Tone**: Motivational

### Business Community
- **Community**: "Entrepreneurs"
- **Topic**: "Startup funding strategies"
- **Type**: Post
- **Tone**: Professional

---

## 💡 Features

✅ **No Database Required** - Works instantly without setup  
✅ **Multiple Variations** - Generate up to 5 versions at once  
✅ **Different Tones** - Casual, Professional, Funny, Informative, Motivational  
✅ **Content Types** - Comments, Posts, Replies, Questions  
✅ **One-Click Copy** - Easy clipboard copying  
✅ **Fast Generation** - Results in 5-10 seconds  
✅ **Clean Interface** - Simple and beautiful UI  

---

## 🔧 Optional: Add Supabase (Save History)

If you want to save generated content to a database:

### 1. Create Supabase Account
- Go to: https://supabase.com
- Sign up (free tier available)
- Create a new project

### 2. Create Table
In Supabase SQL Editor, run:

```sql
CREATE TABLE generated_content (
  id SERIAL PRIMARY KEY,
  community TEXT NOT NULL,
  topic TEXT NOT NULL,
  content_type TEXT NOT NULL,
  tone TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 3. Add Credentials to `.env`
Get your Project URL and API key from Supabase settings:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key-here
```

### 4. Restart the App
```bash
npm run dev
```

Now your generated content will be saved automatically!

---

## 🐛 Troubleshooting

### "OpenAI API error"
- Check your API key in `.env`
- Make sure it starts with `sk-`
- Verify you have credits: https://platform.openai.com/usage

### "Cannot find module"
```bash
# Reinstall dependencies
npm install
cd frontend && npm install && cd ..
```

### "Port already in use"
Change `PORT=5000` to `PORT=5001` in `.env`

### "Server not running" message
- Make sure you ran `npm run dev`
- Check terminal for errors
- Try restarting: `Ctrl+C` then `npm run dev` again

---

## 💰 Costs

**OpenAI Pricing (as of 2024)**:
- GPT-3.5-Turbo: ~$0.001 per generation
- You get $5 free credit to start
- That's approximately **5,000 free generations**!

**Supabase**:
- Free tier: 500MB database, 2GB bandwidth
- Plenty for personal use
- **Completely optional** - app works great without it

---

## 📁 Project Structure

```
Reddit_Growth_Tool/
├── backend/
│   ├── config/
│   │   ├── openai.js      # OpenAI setup
│   │   └── supabase.js    # Supabase setup (optional)
│   ├── services/
│   │   └── contentGenerator.js  # AI generation logic
│   ├── routes/
│   │   └── content.js     # API endpoints
│   └── server.js          # Main server
├── frontend/
│   └── src/
│       ├── components/
│       │   └── ContentGenerator.js  # Main UI
│       ├── services/
│       │   └── api.js     # API calls
│       └── App.js         # App root
├── .env                   # Your config (create this!)
└── package.json           # Dependencies
```

---

## 🎓 How It Works

1. **You fill the form** → Frontend collects your input
2. **Frontend sends request** → API call to backend
3. **Backend calls OpenAI** → Sends prompt to GPT-3.5-Turbo
4. **AI generates content** → Returns natural text
5. **You see the result** → Copy and use!

Simple as that! No complex algorithms, just straightforward AI generation.

---

## 🔐 Security Tips

1. **Never commit `.env`** - Already in .gitignore
2. **Keep API key private** - Don't share your OpenAI key
3. **Use environment variables** - Don't hardcode secrets
4. **Monitor usage** - Check OpenAI dashboard for costs

---

## 🚢 Ready for More?

Once comfortable with localhost:
1. Deploy backend to **Railway** or **Render** (free tiers)
2. Deploy frontend to **Vercel** or **Netlify** (free)
3. Add more features (improve content, save favorites, etc.)

But start with localhost first! Get comfortable with the basics.

---

## 📞 Quick Commands Reference

```bash
# Install everything
npm install && cd frontend && npm install && cd ..

# Run app
npm run dev

# Run backend only
npm run server

# Run frontend only
npm run client

# Stop app
Ctrl + C
```

---

## ✨ That's It!

You now have a working AI content generator. It's that simple!

**Questions?** Check the troubleshooting section above.

**Working?** Start generating awesome content! 🚀

---

Made with ❤️ using OpenAI GPT-3.5-Turbo

