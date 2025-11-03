# Testing Guide for Google Meet Q&A Clipboard Extension

## Quick Start Testing

### Step 1: Load the Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **"Load unpacked"**
4. Navigate to and select the `copy-paste-qna-meets-extension` folder
5. The extension should appear in your extensions list

**Note**: You may see a warning about missing icons - this is okay for testing.

### Step 2: Join a Google Meet with Q&A

1. Go to [meet.google.com](https://meet.google.com)
2. Start or join a meeting
3. **Important**: You must have Google Workspace Enterprise to access Q&A
4. Click **Activities** (bottom-right of meeting)
5. Click **Q&A**

### Step 3: Test the Extension

#### Test 1: Button Appears
- ✅ Look for a blue **"Copy Q&A"** button at the top of the Q&A panel
- ✅ The button should appear within 1-2 seconds of opening Q&A
- ✅ Check browser console (F12) for: `[Q&A Extension] Q&A panel detected`

#### Test 2: Add Questions
1. Click **"Ask a question"** at the bottom
2. Type a test question: "What is the meeting agenda?"
3. Click **Post**
4. Add 2-3 more questions for better testing

#### Test 3: Copy Questions
1. Click the **"Copy Q&A"** button
2. You should see:
   - Button text changes to "Copying..." briefly
   - Green notification appears: "✓ Copied X questions to clipboard!"
3. Open a text editor (Notepad, Google Docs, etc.)
4. Paste (Ctrl+V / Cmd+V)
5. Verify the output looks like this:

```
Google Meet Q&A - 3 Questions
Exported: 11/3/2025, 1:37:00 PM
============================================================

1. What is the meeting agenda?
   Asked by: Your Name | Nov 3 · 1:37 PM | Votes: 0

2. Can you share the slides?
   Asked by: Your Name | Nov 3 · 1:38 PM | Votes: 0

3. Will this be recorded?
   Asked by: Your Name | Nov 3 · 1:39 PM | Votes: 0
```

## Advanced Testing

### Test 4: No Questions
1. Delete all questions from Q&A
2. Click "Copy Q&A"
3. Paste the result
4. Should show: "No questions found in Q&A."

### Test 5: Panel Close/Reopen
1. Close the Q&A panel (X button)
2. Check console: `[Q&A Extension] Q&A panel closed`
3. Reopen Q&A
4. Button should reappear automatically

### Test 6: Multiple Questions with Votes
1. Add several questions
2. Upvote some questions (click thumbs up)
3. Copy Q&A
4. Verify vote counts appear in the output

### Test 7: Long Question Text
1. Add a very long question (500+ characters)
2. Copy Q&A
3. Verify the full text is copied without truncation

### Test 8: Special Characters
1. Add questions with special characters:
   - "How do we handle <HTML> tags?"
   - "What about emojis? 😊 🎉"
   - "And quotes: \"testing\" and 'testing'"
2. Copy and paste
3. Verify all characters appear correctly

## Debugging

### Open Browser Console
1. Press **F12** (or Cmd+Option+I on Mac)
2. Go to **Console** tab
3. Filter for "[Q&A Extension]" messages

### Expected Console Messages

#### On Page Load
```
[Q&A Extension] Initializing Google Meet Q&A Clipboard extension...
[Q&A Extension] Extension initialized successfully
```

#### When Q&A Opens
```
[Q&A Extension] Q&A panel detected, injecting button...
[Q&A Extension] Copy button injected successfully
```

#### When Copying
```
(No messages unless there's an error)
```

### Common Issues

#### ❌ Button doesn't appear
**Possible causes**:
- Q&A panel not fully loaded yet (wait a few seconds)
- Wrong Google Workspace tier (need Enterprise)
- Google Meet DOM changed
- Extension not loaded properly

**Debug steps**:
1. Check console for error messages
2. Verify Q&A panel is open
3. Look for the panel in Elements tab (F12 → Elements)
4. Search for `jsname="b0t70b"` in the HTML
5. If not found, Google may have changed their DOM

#### ❌ Copy fails
**Possible causes**:
- Clipboard permissions blocked
- Browser security restrictions

**Debug steps**:
1. Check console for clipboard errors
2. Try copying manually (Ctrl+C) to test clipboard access
3. Check Chrome permissions: `chrome://settings/content/clipboard`

#### ❌ Questions not extracted
**Possible causes**:
- DOM selectors changed
- Questions not loaded yet
- Different Q&A structure

**Debug steps**:
1. Open Elements tab (F12)
2. Find a question element
3. Compare attributes with `CONFIG` in content.js:
   - `QUESTION_ITEM_SELECTOR`
   - `QUESTION_TEXT_SELECTOR`
   - `AUTHOR_SELECTOR`
   - etc.
4. Update selectors if needed

### Checking DOM Structure

1. Open Q&A panel
2. Press F12 → Elements tab
3. Click the element picker (top-left icon)
4. Click on a question
5. In Elements panel, right-click → Copy → Copy outerHTML
6. Compare with the selectors in `content.js`

## DOM Selector Verification

Current selectors (as of v1.0.0):

```javascript
QA_PANEL_SELECTOR: 'div[jsname="b0t70b"].WUFI9b'
QA_HEADER_SELECTOR: '.CYZUZd'
QA_QUESTIONS_LIST_SELECTOR: 'div[role="list"][aria-label="Question List"]'
QUESTION_ITEM_SELECTOR: 'div[jsname="X2GOFb"][role="listitem"]'
QUESTION_TEXT_SELECTOR: 'div[jsname="Mrj61c"].P0JAm'
AUTHOR_SELECTOR: 'span.tJn1jd'
TIMESTAMP_SELECTOR: 'span.xZWebb'
VOTE_COUNT_SELECTOR: 'div.z2BVvd[jsname="RhxmIc"]'
```

If these don't match your DOM, update them in `content.js` → `CONFIG` object.

## Performance Testing

1. Add 50+ questions (if possible)
2. Click "Copy Q&A"
3. Should complete within 1-2 seconds
4. Check console for any performance warnings

## Edge Cases

### Test with answered questions
1. Mark some questions as "answered" (checkmark button)
2. Copy Q&A
3. All questions should still appear

### Test with hidden questions
1. Hide some questions (eye button)
2. Copy Q&A
3. Hidden questions should still appear (unless filtered)

### Test with different sort orders
1. Change sort order (Oldest first, Newest first, Popular)
2. Copy Q&A
3. Questions should appear in the order shown

## Cleanup After Testing

1. Remove test questions
2. Disable or remove the extension if not needed:
   - Go to `chrome://extensions/`
   - Toggle off or click "Remove"

## Reporting Issues

If you find bugs, note:
1. Chrome version (`chrome://version/`)
2. Extension version (1.0.0)
3. Console error messages
4. Screenshots of the issue
5. Steps to reproduce

---

## Success Checklist

- [ ] Extension loads without errors
- [ ] Button appears when Q&A opens
- [ ] Button has correct styling (blue, centered)
- [ ] Clicking copies questions to clipboard
- [ ] Success notification appears
- [ ] Pasted output is properly formatted
- [ ] Works with multiple questions
- [ ] Works with zero questions
- [ ] Button disappears when Q&A closes
- [ ] No console errors during normal use

If all items are checked, the extension is working correctly! ✅
