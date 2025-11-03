# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-11-03

### Added
- Initial release of Google Meet Q&A to CSV extension
- **CSV Export**: Copy all Q&A questions in spreadsheet-ready CSV format with 6 columns:
  - Number (question order)
  - Question (full text)
  - Author (person who asked)
  - Date (ISO format: YYYY-MM-DD)
  - Time (formatted: H:MM AM/PM)
  - Votes (upvote count)
- **One-click Copy Button**: Discreet blue button at top of Q&A panel
- **Stable DOM Selectors**: Uses ARIA labels (`aria-label="Question List"`) instead of dynamic CSS classes
- **MutationObserver**: Automatically detects when Q&A panel opens/closes
- **Visual Notifications**: Success/error toasts with slide-in animation
- **CSV Escaping**: RFC 4180 compliant escaping for special characters (quotes, commas, newlines)
- **Unicode Character Cleaning**: Removes invisible characters (zero-width spaces, etc.) from timestamps
- **Timestamp Parsing**: Converts Google Meet's "Nov 3·2:09 PM" format to separate date and time fields
- **Privacy-First Design**: All processing happens locally in browser
- **Google-Style UI**: Button matches Google Meet's design language
  - Google Blue (#1967d2)
  - 20px border-radius for rounded appearance
  - 36px height for discreet profile
  - Minimal 2px top padding for tight spacing
  - Google Sans font family
  - Smooth hover effects

### Technical Details
- Chrome Extension Manifest V3
- Content script injection at `document_idle`
- Permissions: `activeTab`, `clipboardWrite`
- Compatible with Google Workspace Enterprise Q&A feature
- Periodic checking (1000ms interval) as fallback to MutationObserver

### Documentation
- Comprehensive README.md
- QUICK_START.md for 3-minute setup
- TESTING_GUIDE.md with debugging instructions
- In-code documentation with JSDoc-style comments

[1.0.0]: https://github.com/yourusername/copy-paste-qna-meets-extension/releases/tag/v1.0.0
