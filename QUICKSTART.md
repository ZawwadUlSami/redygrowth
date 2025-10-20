# ⚡ Quick Start - Run in 3 Steps

## Step 1: Get OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up/login
3. Click "Create new secret key"
4. **Copy the key** (starts with `sk-...`)

## Step 2: Create `.env` File

In the **backend** folder, create `.env`:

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
npm run install-all

# Run the app
npm run dev
```

## Done!

Open: **http://localhost:3000**

---

## Alternative: Run from Backend Folder

```bash
cd backend
npm install
npm run dev
```

---

## Troubleshooting

### OpenAI Error?
- Check `.env` in **backend/** folder
- Verify API key starts with `sk-`

### Can't install?
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

---

That's it! Start generating content! 🚀

