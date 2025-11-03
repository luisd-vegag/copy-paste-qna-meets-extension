# Contributing to Google Meet Q&A to CSV

Thank you for your interest in contributing! This document provides guidelines for contributing to this Chrome extension.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Updating DOM Selectors](#updating-dom-selectors)
- [Pull Request Process](#pull-request-process)
- [Style Guide](#style-guide)
- [Testing Guidelines](#testing-guidelines)

## Code of Conduct

This project follows a simple code of conduct:

- Be respectful and constructive
- Focus on what is best for the community
- Show empathy towards other contributors
- Accept constructive criticism gracefully

## How Can I Contribute?

### Reporting Bugs

If the extension stops working or you find a bug:

1. **Check existing issues** to avoid duplicates
2. **Gather information**:
   - Chrome version (`chrome://version/`)
   - Extension version (check `manifest.json`)
   - Console error messages (F12 → Console)
   - Screenshots showing the issue
   - Steps to reproduce
3. **Create a detailed issue** with all the above information

### Suggesting Enhancements

Enhancement suggestions are welcome! Please:

1. Check if the enhancement has already been suggested
2. Provide a clear use case
3. Explain why this would be useful to most users
4. Include mockups or examples if applicable

### Fixing Google Meet DOM Changes

**This is the most common contribution needed!** Google Meet frequently updates their DOM structure, which breaks the extension's selectors.

See [Updating DOM Selectors](#updating-dom-selectors) below for detailed instructions.

## Development Setup

### Prerequisites

- Google Chrome or Chromium-based browser
- Google Workspace Enterprise account (for testing Q&A feature)
- Text editor (VS Code, Sublime Text, etc.)
- Git

### Setup Steps

1. **Fork and clone** the repository:
   ```bash
   git clone https://github.com/yourusername/copy-paste-qna-meets-extension.git
   cd copy-paste-qna-meets-extension
   ```

2. **Load extension in Chrome**:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the project folder

3. **Test in Google Meet**:
   - Join a Google Meet meeting
   - Open Activities → Q&A
   - Verify the "Copy Questions" button appears

### Making Changes

1. **Create a feature branch**:
   ```bash
   git checkout -b fix/dom-selector-update
   ```

2. **Edit files**:
   - Main logic: [content.js](content.js)
   - Extension config: [manifest.json](manifest.json)
   - Documentation: [README.md](README.md), [CHANGELOG.md](CHANGELOG.md)

3. **Reload extension**:
   - Go to `chrome://extensions/`
   - Click refresh icon (⟳) on extension card
   - Reload Google Meet tab (F5)

4. **Test thoroughly** (see [Testing Guidelines](#testing-guidelines))

## Updating DOM Selectors

### When Selectors Need Updating

The extension will show console warnings and fail to copy questions when Google Meet's DOM changes.

**Symptoms**:
- Button doesn't appear in Q&A panel
- Console shows: `[Q&A Extension] Questions list not found`
- Copy returns "No questions found in Q&A"

### How to Update Selectors

#### 1. Inspect the Q&A Panel

1. Open Google Meet and navigate to Q&A
2. Open DevTools (F12)
3. Go to **Elements** tab
4. Click the element picker icon (top-left of DevTools)
5. Click on the Q&A questions list

#### 2. Find Stable Selectors

**Preferred selector types** (in order of stability):

1. **ARIA labels**: `aria-label="Question List"`
2. **Semantic roles**: `role="list"`, `role="listitem"`
3. **Stable attributes**: `jsname` values that seem consistent
4. **CSS classes**: Only as last resort (most likely to change)

**Current stable selectors**:
```javascript
// Most stable
'div[role="list"][aria-label="Question List"]'  // Questions container
'div[role="listitem"]'                           // Individual questions

// Moderately stable
'div[jsname="Mrj61c"]'    // Question text
'div[jsname="RhxmIc"]'    // Vote count

// Less stable (but currently working)
'span.tJn1jd'   // Author name
'span.xZWebb'   // Timestamp
```

#### 3. Update content.js

Open [content.js](content.js) and find the `CONFIG` object (around line 10-19):

```javascript
const CONFIG = {
  QA_QUESTIONS_LIST_SELECTOR: 'div[role="list"][aria-label="Question List"]',
  QUESTION_ITEM_SELECTOR: 'div[role="listitem"]',
  QUESTION_TEXT_SELECTOR: 'div[jsname="Mrj61c"]',
  AUTHOR_SELECTOR: 'span.tJn1jd',
  TIMESTAMP_SELECTOR: 'span.xZWebb',
  VOTE_COUNT_SELECTOR: 'div[jsname="RhxmIc"]',
  // ...
};
```

Update only the selectors that changed.

#### 4. Test All Scenarios

- Empty Q&A (no questions)
- Single question
- Multiple questions (10+)
- Questions with upvotes
- Questions with special characters
- Questions with long text

#### 5. Document Changes

Update [CHANGELOG.md](CHANGELOG.md):

```markdown
## [1.0.1] - YYYY-MM-DD

### Fixed
- Updated DOM selectors to match Google Meet changes (Nov 2025)
- Changed AUTHOR_SELECTOR from 'span.tJn1jd' to 'span.newClass'
```

## Pull Request Process

### Before Submitting

- [ ] Code works in a live Google Meet Q&A session
- [ ] Tested with 0 questions, 1 question, and 10+ questions
- [ ] Console shows no errors
- [ ] CSV output is properly formatted
- [ ] Button appears and disappears correctly
- [ ] Updated [CHANGELOG.md](CHANGELOG.md)
- [ ] Updated [README.md](README.md) if needed

### Submitting

1. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Fix: Update DOM selectors for Google Meet Nov 2025 update"
   ```

2. **Push to your fork**:
   ```bash
   git push origin fix/dom-selector-update
   ```

3. **Create Pull Request** on GitHub with:
   - **Title**: Clear, concise description (e.g., "Fix: Update selectors for Meet UI change")
   - **Description**:
     - What changed in Google Meet's DOM
     - Which selectors you updated
     - Screenshots showing it works
     - Test results
   - **Screenshots**: Before (broken) and after (working)

### Review Process

- Maintainer will review within 1-7 days
- May request changes or additional testing
- Once approved, PR will be merged
- New version will be tagged and released

## Style Guide

### JavaScript

- Use **ES6+ features** (const, let, arrow functions, etc.)
- Use **single quotes** for strings (except when double quotes avoid escaping)
- **2-space indentation**
- Add **JSDoc comments** for complex functions
- Use **meaningful variable names** (`questionText`, not `qt`)

**Example**:
```javascript
/**
 * Extract all Q&A questions from the panel
 */
function extractQuestions() {
  const questionsList = document.querySelector(CONFIG.QA_QUESTIONS_LIST_SELECTOR);

  if (!questionsList) {
    console.warn('[Q&A Extension] Questions list not found');
    return [];
  }

  // ... rest of function
}
```

### Commit Messages

Use conventional commit format:

- `Fix: Update DOM selectors for timestamp parsing`
- `Feat: Add support for answered questions`
- `Docs: Update README with new installation steps`
- `Refactor: Simplify CSV escaping logic`

### Console Messages

Prefix all console messages with `[Q&A Extension]`:

```javascript
console.log('[Q&A Extension] Button injected successfully');
console.warn('[Q&A Extension] Questions list not found');
console.error('[Q&A Extension] Failed to copy to clipboard:', err);
```

## Testing Guidelines

See [TESTING_GUIDE.md](TESTING_GUIDE.md) for comprehensive testing instructions.

### Quick Testing Checklist

- [ ] Extension loads without errors
- [ ] Button appears when Q&A opens
- [ ] Button styling matches Google's design
- [ ] Copy works with 0 questions
- [ ] Copy works with 1 question
- [ ] Copy works with 10+ questions
- [ ] CSV format is valid (paste into Excel/Sheets)
- [ ] All columns populated correctly (Number, Question, Author, Date, Time, Votes)
- [ ] Special characters handled (quotes, commas, newlines)
- [ ] Button disappears when Q&A closes
- [ ] No console errors

### Manual Testing

Always test in a **real Google Meet session** with **real Q&A panel**. The DOM structure only appears in live meetings.

## Questions?

If you have questions about contributing:

1. Check [README.md](README.md) and [TESTING_GUIDE.md](TESTING_GUIDE.md)
2. Search existing issues
3. Create a new issue with the "question" label

---

**Thank you for contributing!** Every contribution helps keep this extension working as Google Meet evolves.
