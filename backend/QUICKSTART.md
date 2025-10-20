# ⚡ Quick Start - 3 Steps to Running Locally

## Step 1: Get OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up/login
3. Click "Create new secret key"
4. **Copy the key** (starts with `sk-...`)

## Step 2: Create `.env` File

In the project root folder, create a file named `.env`:

```env
PORT=5000
OPENAI_API_KEY=sk-paste-your-key-here
CLIENT_URL=http://localhost:3000
SUPABASE_URL=
SUPABASE_KEY=
```

**Replace `sk-paste-your-key-here` with your actual OpenAI key!**

## Step 3: Install & Run

```bash
# Install dependencies
npm install
cd frontend && npm install && cd ..

# Run the app
npm run dev
```

## Done!

Open your browser to: **http://localhost:3000**

You should see the AI Content Generator! 🎉

---

## Using the App

1. **Enter Community**: "Tech Enthusiasts", "Fitness Group", etc.
2. **Enter Topic**: What you want to write about
3. **Choose Settings**: Type, tone, variations
4. **Click Generate**: Wait 5-10 seconds
5. **Copy & Use**: Click copy button!

---

## Troubleshooting

### OpenAI Error?
- Check your API key in `.env`
- Verify you have credits at platform.openai.com/usage

### Can't install?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port in use?
Change `PORT=5000` to `PORT=5001` in `.env`

---

## Need Database? (Optional)

See `SUPABASE_SETUP.md` for instructions. **Not required** - app works without it!

---

That's it! You're ready to generate content. 🚀

