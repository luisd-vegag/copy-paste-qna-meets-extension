# Project Structure

Complete directory structure and file overview for the Google Meet Q&A to CSV extension.

## Directory Tree

```
copy-paste-qna-meets-extension/
├── .github/                      # GitHub-specific files
│   └── README.md                # Guide for issue templates and workflows
├── docs/                         # Documentation assets
│   └── screenshots/             # Extension screenshots
│       └── README.md            # Screenshot guidelines
├── icons/                        # Extension icons
│   ├── icon16.png               # 16x16 - Browser toolbar
│   ├── icon48.png               # 48x48 - Extensions management page
│   └── icon128.png              # 128x128 - Chrome Web Store
├── .gitignore                    # Git ignore rules
├── CHANGELOG.md                  # Version history and changes
├── CONTRIBUTING.md               # Contribution guidelines
├── LICENSE                       # MIT License
├── PROJECT_STRUCTURE.md          # This file
├── QUICK_START.md                # 3-minute setup guide
├── README.md                     # Main documentation
├── TESTING_GUIDE.md              # Comprehensive testing instructions
├── content.js                    # Main extension logic
└── manifest.json                 # Chrome extension configuration
```

## Core Files

### Extension Files

| File | Lines | Purpose | Key Contents |
|------|-------|---------|--------------|
| **manifest.json** | 22 | Extension configuration | Manifest V3, permissions, content scripts, icons |
| **content.js** | 373 | Main logic | DOM detection, question extraction, CSV export, button UI |

### Documentation Files

| File | Purpose | Target Audience |
|------|---------|----------------|
| **README.md** | Main project documentation | All users, developers, contributors |
| **QUICK_START.md** | Fast 3-minute setup | First-time users |
| **TESTING_GUIDE.md** | Detailed testing procedures | Developers, testers, contributors |
| **CONTRIBUTING.md** | Contribution guidelines | Contributors, maintainers |
| **CHANGELOG.md** | Version history | All users tracking updates |
| **LICENSE** | MIT license terms | Legal reference |
| **PROJECT_STRUCTURE.md** | Project organization | Developers, contributors |

### Assets

| Directory | Contents | Purpose |
|-----------|----------|---------|
| **icons/** | 3 PNG files (16px, 48px, 128px) | Extension icons for toolbar, management, store |
| **docs/screenshots/** | (empty, prepared) | Screenshots for README and documentation |
| **.github/** | GitHub config guide | Issue templates, PR templates, workflows |

## File Relationships

```
manifest.json
    ├── References: icons/icon*.png (3 files)
    └── Injects: content.js (on meet.google.com/*)

content.js
    ├── Detects: Google Meet Q&A panel (ARIA labels)
    ├── Extracts: Questions, authors, dates, times, votes
    ├── Formats: CSV output (RFC 4180 compliant)
    └── Uses: Clipboard API

README.md
    ├── Links to: QUICK_START.md, TESTING_GUIDE.md
    ├── Links to: CONTRIBUTING.md, CHANGELOG.md, LICENSE
    └── Should reference: docs/screenshots/* (when added)

CONTRIBUTING.md
    ├── Links to: README.md, TESTING_GUIDE.md, CHANGELOG.md
    └── References: content.js, manifest.json

CHANGELOG.md
    └── Tracks: All version changes and updates
```

## Key Code Sections

### content.js Structure

```
Lines 1-25:    Configuration and constants (CONFIG object)
Lines 27-28:   Global state (observer, buttonInjected)
Lines 30-73:   parseTimestamp() - Convert Google Meet timestamps
Lines 75-109:  extractQuestions() - Scrape Q&A DOM
Lines 111-124: escapeCSV() - RFC 4180 CSV field escaping
Lines 126-150: formatQuestionsForClipboard() - Generate CSV output
Lines 152-163: copyToClipboard() - Clipboard API wrapper
Lines 165-223: showNotification() - Success/error toasts
Lines 225-255: handleCopyClick() - Button click handler
Lines 257-321: injectCopyButton() - Create and style button
Lines 323-337: checkAndInjectButton() - Q&A panel detection
Lines 339-363: init() - Extension initialization
Lines 365-372: DOMContentLoaded trigger
```

### manifest.json Sections

```json
{
  "manifest_version": 3,           // Chrome Extension V3
  "name": "...",                   // Extension name
  "version": "1.0.0",              // Current version
  "description": "...",            // One-line description
  "permissions": [...],            // activeTab, clipboardWrite
  "content_scripts": [...],        // Inject content.js on Meet
  "icons": {...}                   // 3 icon sizes
}
```

## File Sizes

| File | Size | Type |
|------|------|------|
| content.js | ~12 KB | JavaScript |
| manifest.json | ~0.5 KB | JSON |
| icon16.png | ~763 B | PNG Image |
| icon48.png | ~3.4 KB | PNG Image |
| icon128.png | ~17.5 KB | PNG Image |
| README.md | ~8 KB | Markdown |
| TESTING_GUIDE.md | ~9 KB | Markdown |
| QUICK_START.md | ~2.5 KB | Markdown |
| CONTRIBUTING.md | ~10 KB | Markdown |
| CHANGELOG.md | ~2 KB | Markdown |
| LICENSE | ~1 KB | Text |

**Total**: ~66 KB (without screenshots)

## Dependencies

### Runtime Dependencies
- **None** - Pure vanilla JavaScript, no external libraries

### Browser APIs Used
- `navigator.clipboard.writeText()` - Clipboard API
- `MutationObserver` - DOM change detection
- `document.querySelector()` / `querySelectorAll()` - DOM selection
- `setInterval()` - Periodic checking fallback

### Development Dependencies
- **None** - No build process, bundlers, or transpilation

## Browser Compatibility

| Browser | Supported | Notes |
|---------|-----------|-------|
| Chrome | ✅ Yes | Primary target (Manifest V3) |
| Edge | ✅ Yes | Chromium-based, fully compatible |
| Brave | ✅ Yes | Chromium-based, fully compatible |
| Firefox | ❌ No | Different extension API (WebExtensions) |
| Safari | ❌ No | Different extension system |

## Maintenance Notes

### Files That Change Frequently
1. **content.js** - DOM selectors when Google Meet updates
2. **CHANGELOG.md** - Every version update
3. **README.md** - Feature additions, updates

### Files That Rarely Change
- manifest.json (only for version bumps or new permissions)
- LICENSE (never, unless changing license type)
- icons/* (only for rebranding)

### Files Requiring User Action
- **docs/screenshots/** - Users should add screenshots for better presentation
- **.github/** - Set up issue templates before going public

## Version Control

### Always Commit
- Source code (content.js, manifest.json)
- Documentation (all .md files)
- Icons (icon*.png)
- Configuration (.gitignore)

### Never Commit
- .DS_Store, Thumbs.db (OS files)
- .vscode/, .idea/ (editor configs)
- *.zip, *.crx, *.pem (packaged extensions, private keys)
- node_modules/ (if dependencies added in future)

See [.gitignore](.gitignore) for complete list.

## Next Steps

### Before Publishing Repository
- [ ] Add screenshots to `docs/screenshots/`
- [ ] Update README.md to embed screenshots
- [ ] Create GitHub issue templates in `.github/ISSUE_TEMPLATE/`
- [ ] Add repository URL to CHANGELOG.md links
- [ ] Test extension in fresh Chrome profile
- [ ] Run through TESTING_GUIDE.md completely

### Future Enhancements (Optional)
- [ ] Add automated testing
- [ ] Set up GitHub Actions for validation
- [ ] Create browser compatibility shim for Firefox
- [ ] Add translation support (i18n)
- [ ] Create Chrome Web Store listing assets

## Repository Checklist

Ready to push to Git? Verify:

- [x] All core files present (manifest.json, content.js, icons)
- [x] Comprehensive README.md
- [x] LICENSE file (MIT)
- [x] CHANGELOG.md with v1.0.0 entry
- [x] CONTRIBUTING.md with guidelines
- [x] .gitignore with comprehensive rules
- [x] Testing documentation (TESTING_GUIDE.md)
- [x] Quick start guide (QUICK_START.md)
- [x] Project structure documentation (this file)
- [ ] Screenshots added (user action required)
- [ ] GitHub repository URL updated in docs

---

**Project Status**: ✅ Ready for Git repository publication

All professional documentation and structure is in place. Consider adding screenshots for enhanced presentation.
