# 🤖 AI Content Generator

**Simple AI-powered tool to generate engaging content for any community using OpenAI**

---

## 🚀 Quick Start (3 Steps!)

### Step 1: Get OpenAI API Key (2 minutes)

1. Go to: https://platform.openai.com/api-keys
2. Sign up or log in
3. Click **"Create new secret key"**
4. Copy the key (starts with `sk-...`)
5. Save it! You'll need it in Step 3

💡 **Free $5 credit included to start!**

---

### Step 2: Install Dependencies

```bash
# Option A: Install from root
npm run install-all

# Option B: Install manually
cd backend
npm install
cd ../frontend
npm install
cd ..
```

---

### Step 3: Create `.env` File

In the **backend folder**, create a file called `.env`:

```bash
cd backend
# Create .env file (or use a text editor)
```

**Contents of `.env`:**
```env
# Server Port
PORT=5000

# OpenAI API Key (REQUIRED)
OPENAI_API_KEY=sk-your-actual-key-here

# Frontend URL
CLIENT_URL=http://localhost:3000

# Supabase (OPTIONAL - leave empty if you don't need database)
SUPABASE_URL=
SUPABASE_KEY=
```

**⚠️ Replace `sk-your-actual-key-here` with your real OpenAI API key!**

---

### Step 4: Run the App

```bash
# Option A: From root folder
npm run dev

# Option B: From backend folder
cd backend
npm run dev
```

You'll see:
```
✓ OpenAI client initialized
✓ All services initialized successfully!
🚀 Server running on port 5000

[Frontend]
webpack compiled successfully
```

---

### Step 5: Open Browser

Go to: **http://localhost:3000**

🎉 **You're live!**

---

## 📝 How to Use

1. **Community**: Enter the group/community name (e.g., "Tech Enthusiasts")
2. **Topic**: What to write about (e.g., "AI productivity tools")
3. **Content Type**: Choose Comment, Post, Reply, or Question
4. **Tone**: Select Casual, Professional, Funny, Informative, or Motivational
5. **Variations**: Pick 1-5 (generates multiple versions!)
6. **Generate**: Click button and wait 5-10 seconds
7. **Copy & Use**: Click copy button! ✨

---

## 📁 Project Structure

```
Reddit_Growth_Tool/
├── package.json              ← Root workspace scripts
├── backend/
│   ├── package.json          ← Backend dependencies
│   ├── .env                  ← Your API keys (create this!)
│   ├── server.js             ← Main server
│   ├── config/
│   │   ├── openai.js         ← OpenAI setup
│   │   └── supabase.js       ← Supabase setup (optional)
│   ├── services/
│   │   └── contentGenerator.js  ← AI generation logic
│   └── routes/
│       └── content.js        ← API endpoints
└── frontend/
    ├── package.json          ← React dependencies
    └── src/
        ├── App.js            ← Main app
        ├── components/
        │   └── ContentGenerator.js  ← Main UI
        └── services/
            └── api.js        ← API calls
```

---

## 🎯 Example Use Cases

### Tech Community
```
Community: "Software Developers"
Topic: "Best VS Code extensions for productivity"
Type: Post
Tone: Informative
```

### Fitness Community
```
Community: "Gym Beginners"
Topic: "First week workout motivation"
Type: Comment
Tone: Motivational
```

### Business Community
```
Community: "Entrepreneurs"
Topic: "Startup funding strategies"
Type: Post
Tone: Professional
```

---

## 💡 Features

✅ **No Database Required** - Works instantly  
✅ **AI-Powered** - OpenAI GPT-3.5-Turbo  
✅ **Multiple Variations** - Generate 1-5 versions at once  
✅ **Different Tones** - 5 tone options  
✅ **Content Types** - Comments, Posts, Replies, Questions  
✅ **One-Click Copy** - Easy clipboard functionality  
✅ **Fast** - Results in 5-10 seconds  
✅ **Beautiful UI** - Clean gradient design  
✅ **Optional Database** - Add Supabase if needed  

---

## 🔧 Optional: Add Supabase

Want to save your generated content? See `SUPABASE_SETUP.md` for instructions.

**Note**: The app works perfectly without Supabase!

---

## 🐛 Troubleshooting

### "Cannot find module"
```bash
# Reinstall backend dependencies
cd backend
rm -rf node_modules package-lock.json
npm install
```

### "OpenAI API error"
- Check your `.env` file in the **backend/** folder
- Make sure API key starts with `sk-`
- Verify you have credits: https://platform.openai.com/usage

### "Port already in use"
Change `PORT=5000` to `PORT=5001` in `backend/.env`

### Frontend won't start
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

---

## 💰 Costs

**OpenAI Pricing**:
- GPT-3.5-Turbo: ~$0.001 per generation
- Free $5 credit = ~5,000 generations
- Very affordable!

**Supabase**: Free tier (optional)

---

## 🚀 Quick Commands

```bash
# Install everything
npm run install-all

# Run the app (from root)
npm run dev

# Or run from backend
cd backend && npm run dev

# Backend only
cd backend && npm start

# Frontend only
cd frontend && npm start
```

---

## 🔐 Security

- ✅ `.env` file is gitignored
- ✅ Keep your OpenAI API key private
- ✅ Don't commit secrets
- ✅ Monitor your OpenAI usage

---

## 🎓 Learning

This project teaches:
- **OpenAI API Integration**
- **Express.js Backend**
- **React Frontend**
- **RESTful APIs**
- **Environment Variables**
- **Async/Await Patterns**

All code is **heavily commented** to help you learn!

---

## ✨ That's It!

You're ready to generate amazing AI content. Follow the 5 steps above and start creating!

**Need help?** Check the troubleshooting section.

---

Made with ❤️ using OpenAI GPT-3.5-Turbo

