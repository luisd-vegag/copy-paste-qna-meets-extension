# Google Meet Q&A to CSV

<div align="center">

**Export Google Meet Q&A questions to CSV format with one click**

A Chrome extension that adds a discreet "Copy Questions" button to Google Meet's Q&A panel, allowing you to export all questions to spreadsheet-ready CSV format instantly.

**[Installation](#installation) • [Usage](#usage) • [Features](#features) • [Troubleshooting](#troubleshooting)**

</div>

---

## Features

- ✅ **CSV Export**: Copy all Q&A questions in spreadsheet-ready CSV format
- ✅ **One-Click Copy**: Instant export with a single button click
- ✅ **Complete Data**: Includes question text, author, date, time, and vote counts
- ✅ **Spreadsheet Ready**: Paste directly into Excel, Google Sheets, or any spreadsheet app
- ✅ **Clean Formatting**: Proper CSV escaping for special characters and line breaks
- ✅ **Visual Feedback**: Success/error notifications after copying
- ✅ **Discreet Design**: Minimal, professional button that matches Google's design language
- ✅ **Non-Intrusive**: Only appears when Q&A panel is open
- ✅ **Privacy First**: All processing happens locally—no data sent to external servers
- ✅ **Stable Selectors**: Uses ARIA labels for reliability across Google Meet updates

## Installation

### From Source (Development Mode)

1. **Clone or download this repository**

2. **Open Chrome Extensions page**:
   - Go to `chrome://extensions/`
   - Or click Menu → More Tools → Extensions

3. **Enable Developer Mode**:
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the extension**:
   - Click "Load unpacked"
   - Select the `copy-paste-qna-meets-extension` folder
   - The extension should now appear in your extensions list

5. **You're ready!** The extension will automatically activate on Google Meet pages.

## Usage

### Quick Start

1. **Join a Google Meet meeting** with Q&A enabled (requires Google Workspace Enterprise)
2. **Open the Q&A panel**: Click **Activities** → **Q&A**
3. **Look for the blue "Copy Questions" button** at the top of the Q&A panel
4. **Click the button** to copy all questions as CSV to your clipboard
5. **Paste** into any spreadsheet application (Excel, Google Sheets, Numbers, etc.)

### What Gets Copied

The extension exports questions in **CSV format** with the following columns:

| Column | Description | Example |
|--------|-------------|---------|
| Number | Question order number | 1, 2, 3... |
| Question | Full question text | "What is the project timeline?" |
| Author | Name of person who asked | "John Doe" |
| Date | ISO date format | "2025-11-03" |
| Time | Formatted time | "1:30 PM" |
| Votes | Number of upvotes | "5" |

### CSV Output Example

When you paste the copied data into a spreadsheet, you'll get:

```csv
Number,Question,Author,Date,Time,Votes
1,"What is the project timeline?","John Doe","2025-11-03","1:30 PM","5"
2,"Can you share the slides?","Jane Smith","2025-11-03","1:32 PM","3"
3,"Will there be a recording?","Bob Johnson","2025-11-03","1:35 PM","7"
```

This data automatically formats into columns when pasted into any spreadsheet application.

## Requirements

- **Google Chrome** or Chromium-based browser (Edge, Brave, etc.)
- **Google Workspace Enterprise** account with Q&A feature enabled
- **Active Google Meet session** with Q&A panel open

## Permissions

This extension requires the following permissions:

- `activeTab`: To access the current Google Meet tab
- `clipboardWrite`: To copy Q&A data to your clipboard

**Privacy Note**: This extension does NOT:
- Send data to external servers
- Track your activity
- Store any personal information
- Access meetings without Q&A open

All processing happens locally in your browser.

## Technical Details

### Architecture

- **Manifest Version**: V3 (latest Chrome extension standard)
- **Content Script**: Injected at `document_idle` for optimal performance
- **Detection Method**: MutationObserver + periodic checking for dynamic Q&A panel
- **Clipboard API**: Uses modern `navigator.clipboard.writeText()`
- **CSV Compliance**: RFC 4180 compliant escaping for special characters

### DOM Selectors Strategy

This extension uses **stable ARIA labels** instead of dynamic CSS classes to ensure reliability:

```javascript
// Primary stable selectors (ARIA-based)
QA_QUESTIONS_LIST_SELECTOR: 'div[role="list"][aria-label="Question List"]'
QUESTION_ITEM_SELECTOR: 'div[role="listitem"]'

// Secondary selectors (more stable jsname attributes)
QUESTION_TEXT_SELECTOR: 'div[jsname="Mrj61c"]'
AUTHOR_SELECTOR: 'span.tJn1jd'
TIMESTAMP_SELECTOR: 'span.xZWebb'
VOTE_COUNT_SELECTOR: 'div[jsname="RhxmIc"]'
```

**Design Decision**: We prioritize ARIA labels and semantic HTML attributes over generated class names (like `b0t70b`, `WUFI9b`) which change on every Google Meet page load.

**Note**: While ARIA labels are more stable, Google Meet's DOM structure may still change. If the extension stops working, selectors in [content.js](content.js) may need updates.

## Troubleshooting

### Button doesn't appear
- ✓ Ensure Q&A panel is open (Activities → Q&A)
- ✓ Verify you have Google Workspace Enterprise (Q&A is not available in free accounts)
- ✓ Check browser console for errors (F12 → Console tab)
- ✓ Reload the Google Meet tab

### Copy doesn't work
- ✓ Check clipboard permissions in Chrome settings
- ✓ Try clicking the button again
- ✓ Check if other extensions are blocking clipboard access

### Google Meet DOM changed
- Google may update their interface, breaking the extension
- Check the console for warnings like "[Q&A Extension] Questions list not found"
- The extension needs to be updated with new DOM selectors
- Open an issue or update the selectors in `content.js`

## Development

### Project Structure

```
copy-paste-qna-meets-extension/
├── manifest.json          # Extension configuration (Manifest V3)
├── content.js             # Main logic: DOM manipulation, CSV export
├── icons/                 # Extension icons
│   ├── icon16.png        # 16x16 toolbar icon
│   ├── icon48.png        # 48x48 management icon
│   └── icon128.png       # 128x128 store icon
├── README.md              # Main documentation (this file)
├── QUICK_START.md         # 3-minute setup guide
├── TESTING_GUIDE.md       # Comprehensive testing instructions
└── .gitignore             # Git ignore rules
```

### Key Files

| File | Purpose | Key Responsibilities |
|------|---------|---------------------|
| [manifest.json](manifest.json) | Extension config | Permissions, content script injection, metadata |
| [content.js](content.js) | Core logic | Q&A detection, question extraction, CSV formatting, clipboard operations |
| [QUICK_START.md](QUICK_START.md) | Quick setup | Get started in 3 minutes |
| [TESTING_GUIDE.md](TESTING_GUIDE.md) | Testing docs | Detailed testing procedures and debugging |

### Making Changes

1. Edit [content.js](content.js) or [manifest.json](manifest.json)
2. Go to `chrome://extensions/`
3. Click the **refresh icon** (⟳) on the extension card
4. Reload your Google Meet tab (F5)
5. Test changes in a live Q&A session

### Key Functions in content.js

- `extractQuestions()`: Scrapes Q&A DOM and returns structured question data
- `parseTimestamp()`: Converts Google Meet timestamps to ISO date + formatted time
- `formatQuestionsForClipboard()`: Generates CSV output with proper escaping
- `escapeCSV()`: RFC 4180 compliant CSV field escaping
- `injectCopyButton()`: Creates and styles the "Copy Questions" button
- `checkAndInjectButton()`: Detects Q&A panel and triggers button injection

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Quick Contribution Guide

If Google Meet's DOM structure changes or you find bugs:

1. **Fork** this repository
2. **Create** a feature branch (`git checkout -b fix/dom-update`)
3. **Make** your changes to [content.js](content.js)
4. **Test** thoroughly in a live Google Meet session with Q&A
5. **Document** what changed in your commit message
6. **Submit** a pull request with screenshots

### Reporting Issues

When reporting bugs, please include:
- Chrome version (`chrome://version/`)
- Extension version (currently 1.0.0)
- Console error messages (F12 → Console)
- Screenshots of the issue
- Steps to reproduce

## License

**MIT License** - See [LICENSE](LICENSE) file for details.

You are free to use, modify, and distribute this software for personal or commercial purposes.

## Disclaimer

This is an unofficial extension and is not affiliated with, endorsed by, or connected to Google LLC. Google Meet and Google Workspace are trademarks of Google LLC.

The extension relies on Google Meet's DOM structure, which may change without notice. Use at your own risk.

## Version History

See [CHANGELOG.md](CHANGELOG.md) for detailed version history.

### v1.0.0 (2025-11-03)
- Initial release
- CSV export with Number, Question, Author, Date, Time, Votes columns
- One-click copy to clipboard
- Stable ARIA-based DOM selectors
- Visual success/error notifications
- Discreet button design matching Google's UI
- MutationObserver for dynamic Q&A panel detection
- Unicode character cleaning for timestamps
- RFC 4180 compliant CSV escaping

---

## Support

- **Documentation**: [README.md](README.md) (this file)
- **Quick Setup**: [QUICK_START.md](QUICK_START.md)
- **Testing**: [TESTING_GUIDE.md](TESTING_GUIDE.md)
- **Issues**: [Report bugs or request features](../../issues)

---

<div align="center">

**Made for productive meetings** 📊

</div>
