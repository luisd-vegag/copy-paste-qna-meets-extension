# Quick Start Guide

## 🚀 Get Started in 3 Minutes

### Step 1: Handle Icons (Choose One Option)

**Option A: Remove Icons Temporarily** (Fastest)
Edit `manifest.json` and remove these lines:
```json
"icons": {
  "16": "icons/icon16.png",
  "48": "icons/icon48.png",
  "128": "icons/icon128.png"
}
```

**Option B: Create Simple Icons**
Use any PNG images (photos, logos, etc.) and rename them:
- `icons/icon16.png`
- `icons/icon48.png`
- `icons/icon128.png`

### Step 2: Load Extension

1. Open Chrome → `chrome://extensions/`
2. Enable **Developer mode** (top-right toggle)
3. Click **"Load unpacked"**
4. Select this folder: `copy-paste-qna-meets-extension`

### Step 3: Test It!

1. Go to [meet.google.com](https://meet.google.com)
2. Join/start a meeting
3. Click **Activities** → **Q&A**
4. Look for the blue **"Copy Q&A"** button at the top
5. Add some test questions
6. Click **"Copy Q&A"**
7. Paste anywhere!

---

## ✅ What You Get

```
Google Meet Q&A - 3 Questions
Exported: 11/3/2025, 1:37:00 PM
============================================================

1. What is the project timeline?
   Asked by: John Doe | Nov 3 · 1:30 PM | Votes: 5

2. Can you share the slides?
   Asked by: Jane Smith | Nov 3 · 1:32 PM | Votes: 3
```

---

## 📁 Project Structure

```
copy-paste-qna-meets-extension/
├── manifest.json          # Extension configuration
├── content.js             # Main logic
├── icons/                 # (needs icon files)
├── README.md              # Full documentation
├── TESTING_GUIDE.md       # Detailed testing instructions
└── QUICK_START.md         # This file
```

---

## 🐛 Troubleshooting

**Button doesn't appear?**
- ✓ Make sure Q&A panel is open
- ✓ Need Google Workspace Enterprise
- ✓ Press F12 → Console for error messages

**Copy doesn't work?**
- ✓ Check clipboard permissions
- ✓ Try again

**Google Meet changed?**
- ✓ DOM structure may have changed
- ✓ See TESTING_GUIDE.md for selector updates

---

## 📚 More Info

- **Full docs**: See [README.md](README.md)
- **Testing**: See [TESTING_GUIDE.md](TESTING_GUIDE.md)
- **Icons**: See [icons/ICONS_NEEDED.txt](icons/ICONS_NEEDED.txt)

---

**That's it! You're ready to copy Q&A questions! 🎉**
