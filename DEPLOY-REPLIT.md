# Deploy to Replit - Quick Guide

## Step 1: Push to GitHub

1. Go to https://github.com and create a new repository:
   - Name: `cloud-kitchen-os-prototype`
   - Description: "Demo prototype for Cloud Kitchen OS"
   - Make it Public
   - Don't initialize with README (we already have one)

2. Open terminal in the prototype folder:

```bash
cd "C:\Users\Asus\.openclaw\workspace\prototype"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial prototype - Cloud Kitchen OS Demo"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/cloud-kitchen-os-prototype.git

# Push to GitHub
git push -u origin main
```

## Step 2: Import to Replit

1. Go to https://replit.com
2. Sign in with GitHub
3. Click "Create" → "Import from GitHub"
4. Search for `cloud-kitchen-os-prototype`
5. Click "Import"
6. Replit will automatically detect `package.json` and install dependencies

## Step 3: Run and Share

1. Click "Run" button in Replit
2. The app will start (port 3000)
3. Click the URL to open it
4. Share this URL with investors/co-founders

## Replit Tips

- The URL is permanent (unless you delete the Replit)
- You can edit code directly in Replit's browser editor
- Changes deploy automatically on save
- Free tier is sufficient for demo

## Demo URL Format

Your Replit URL will look like:
```
https://cloud-kitchen-os-prototype-YOUR_USERNAME.replit.app
```

Share this link with anyone!

## Troubleshooting

**"Module not found" errors:**
- Click the "Shell" tab in Replit
- Run: `npm install`
- Click "Run" again

**Port not loading:**
- Wait a few seconds after clicking "Run"
- Check the "Console" tab for errors

**Want to make changes:**
- Edit files in the Replit browser editor
- Changes deploy automatically
- No git commands needed in Replit

---

## Alternative: Deploy to GitHub Pages

If you want a simpler URL:

1. Go to your GitHub repository
2. Settings → Pages
3. Source: "Deploy from a branch"
4. Branch: "main" → "/ (root)"
5. Click Save

Your demo will be at:
```
https://YOUR_USERNAME.github.io/cloud-kitchen-os-prototype/
```

Note: GitHub Pages may need the `dist` folder (run `npm run build` first).
