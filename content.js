/**
 * Google Meet Q&A Clipboard Extension
 * Adds a button to copy all Q&A questions to clipboard
 */

(function() {
  'use strict';

  // Configuration - Using stable selectors (ARIA labels, roles)
  const CONFIG = {
    // Q&A Panel selectors - use aria-label which is more stable
    QA_QUESTIONS_LIST_SELECTOR: 'div[role="list"][aria-label="Question List"]',

    // Individual question selectors - use role and semantic attributes
    QUESTION_ITEM_SELECTOR: 'div[role="listitem"]',
    QUESTION_TEXT_SELECTOR: 'div[jsname="Mrj61c"]', // This jsname seems stable for question text
    AUTHOR_SELECTOR: 'span.tJn1jd',
    TIMESTAMP_SELECTOR: 'span.xZWebb',
    VOTE_COUNT_SELECTOR: 'div[jsname="RhxmIc"]', // Vote count container

    // Button styling
    BUTTON_ID: 'qa-copy-button',
    BUTTON_CONTAINER_ID: 'qa-copy-button-container',
    CHECK_INTERVAL: 1000 // Check for Q&A panel every second
  };

  let observer = null;
  let buttonInjected = false;

  /**
   * Parse timestamp and return separate date and time
   * Input: "Nov 3·2:09 PM" or "Nov 3 · 2:09 PM"
   * Output: { date: "2025-11-03", time: "2:09 PM" }
   */
  function parseTimestamp(timestamp) {
    if (!timestamp) {
      return { date: '', time: '' };
    }

    // Clean the timestamp: remove zero-width spaces and other invisible characters
    let cleaned = timestamp.replace(/[\u200B-\u200D\uFEFF]/g, '');

    // Replace middle dot (·) and surrounding spaces with comma and space
    const formatted = cleaned.replace(/\s*·\s*/g, ', ').trim();

    // Try to parse date and time
    // Google Meet shows "Nov 3 · 2:09 PM" format
    const match = formatted.match(/^([A-Za-z]+)\s+(\d+),\s+(.+)$/);
    if (match) {
      const [, month, day, time] = match;
      const currentYear = new Date().getFullYear();

      // Convert month name to number
      const monthMap = {
        'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04',
        'May': '05', 'Jun': '06', 'Jul': '07', 'Aug': '08',
        'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
      };

      const monthNum = monthMap[month];
      if (monthNum) {
        // Return separate date and time (extra cleaning for time field)
        const cleanTime = time.trim().replace(/[\u200B-\u200D\uFEFF]/g, '');
        return {
          date: `${currentYear}-${monthNum}-${day.padStart(2, '0')}`,
          time: cleanTime
        };
      }
    }

    // Fallback: return as-is (but still cleaned)
    return { date: formatted, time: '' };
  }

  /**
   * Extract all Q&A questions from the panel
   */
  function extractQuestions() {
    const questionsList = document.querySelector(CONFIG.QA_QUESTIONS_LIST_SELECTOR);

    if (!questionsList) {
      console.warn('[Q&A Extension] Questions list not found');
      return [];
    }

    const questionElements = questionsList.querySelectorAll(CONFIG.QUESTION_ITEM_SELECTOR);
    const questions = [];

    questionElements.forEach((element, index) => {
      const questionText = element.querySelector(CONFIG.QUESTION_TEXT_SELECTOR)?.textContent.trim();
      const author = element.querySelector(CONFIG.AUTHOR_SELECTOR)?.textContent.trim();
      const timestampRaw = element.querySelector(CONFIG.TIMESTAMP_SELECTOR)?.textContent.trim();
      const voteCount = element.querySelector(CONFIG.VOTE_COUNT_SELECTOR)?.textContent.trim();

      if (questionText) {
        const parsedTimestamp = parseTimestamp(timestampRaw);
        questions.push({
          number: index + 1,
          question: questionText,
          author: author || 'Unknown',
          date: parsedTimestamp.date,
          time: parsedTimestamp.time,
          votes: voteCount || '0'
        });
      }
    });

    return questions;
  }

  /**
   * Escape CSV field - handles quotes and commas
   */
  function escapeCSV(field) {
    if (field == null) {
      return '';
    }
    const fieldStr = String(field);
    // If field contains comma, quote, or newline, wrap in quotes and escape quotes
    if (fieldStr.includes(',') || fieldStr.includes('"') || fieldStr.includes('\n')) {
      return `"${fieldStr.replace(/"/g, '""')}"`;
    }
    return fieldStr;
  }

  /**
   * Format questions for clipboard as CSV
   */
  function formatQuestionsForClipboard(questions) {
    if (questions.length === 0) {
      return 'No questions found in Q&A.';
    }

    // CSV Header - Date and Time in separate columns
    let output = 'Number,Question,Author,Date,Time,Votes\n';

    // CSV Rows
    questions.forEach((q) => {
      output += [
        escapeCSV(q.number),
        escapeCSV(q.question),
        escapeCSV(q.author),
        escapeCSV(q.date),
        escapeCSV(q.time),
        escapeCSV(q.votes)
      ].join(',') + '\n';
    });

    return output;
  }

  /**
   * Copy text to clipboard
   */
  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error('[Q&A Extension] Failed to copy to clipboard:', err);
      return false;
    }
  }

  /**
   * Show temporary notification
   */
  function showNotification(message, isSuccess = true) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${isSuccess ? '#4CAF50' : '#f44336'};
      color: white;
      padding: 16px 24px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      z-index: 10000;
      font-family: 'Google Sans', Roboto, Arial, sans-serif;
      font-size: 14px;
      font-weight: 500;
      animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;

    // Add animation keyframes
    if (!document.getElementById('qa-notification-styles')) {
      const style = document.createElement('style');
      style.id = 'qa-notification-styles';
      style.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(400px);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  /**
   * Handle copy button click
   */
  async function handleCopyClick() {
    const button = document.getElementById(CONFIG.BUTTON_ID);

    // Show loading state
    if (button) {
      button.disabled = true;
      button.textContent = 'Copying...';
    }

    const questions = extractQuestions();
    const formattedText = formatQuestionsForClipboard(questions);
    const success = await copyToClipboard(formattedText);

    // Reset button
    if (button) {
      button.disabled = false;
      button.innerHTML = `
        <i class="google-material-icons" style="font-size: 16px; vertical-align: middle;">content_copy</i>
        <span style="vertical-align: middle; margin-left: 6px;">Copy as CSV</span>
      `;
    }

    if (success) {
      showNotification(`✓ Copied ${questions.length} question${questions.length !== 1 ? 's' : ''} as CSV!`, true);
    } else {
      showNotification('✗ Failed to copy to clipboard', false);
    }
  }

  /**
   * Create and inject the copy button
   */
  function injectCopyButton(questionsList) {
    // Check if button already exists
    if (document.getElementById(CONFIG.BUTTON_ID)) {
      return;
    }

    // Create button container
    const buttonContainer = document.createElement('div');
    buttonContainer.id = CONFIG.BUTTON_CONTAINER_ID;
    buttonContainer.style.cssText = `
      padding: 2px 16px 12px 16px;
      background: white;
    `;

    // Create the copy button
    const copyButton = document.createElement('button');
    copyButton.id = CONFIG.BUTTON_ID;
    copyButton.innerHTML = `
      <i class="google-material-icons" style="font-size: 16px; vertical-align: middle;">content_copy</i>
      <span style="vertical-align: middle; margin-left: 6px;">Copy Questions</span>
    `;
    copyButton.style.cssText = `
      width: 100%;
      background: #1967d2;
      color: white;
      border: none;
      border-radius: 20px;
      padding: 8px 20px;
      font-size: 13px;
      font-weight: 500;
      font-family: 'Google Sans', Roboto, Arial, sans-serif;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: none;
      height: 36px;
    `;

    // Hover effect
    copyButton.addEventListener('mouseenter', () => {
      copyButton.style.background = '#1557b0';
      copyButton.style.boxShadow = '0 1px 3px 1px rgba(66,133,244,0.3)';
    });

    copyButton.addEventListener('mouseleave', () => {
      copyButton.style.background = '#1967d2';
      copyButton.style.boxShadow = 'none';
    });

    // Click handler
    copyButton.addEventListener('click', handleCopyClick);

    buttonContainer.appendChild(copyButton);

    // Insert before the questions list
    questionsList.parentNode.insertBefore(buttonContainer, questionsList);

    buttonInjected = true;
    console.log('[Q&A Extension] Copy button injected successfully');
  }

  /**
   * Check for Q&A panel and inject button
   */
  function checkAndInjectButton() {
    const questionsList = document.querySelector(CONFIG.QA_QUESTIONS_LIST_SELECTOR);

    if (questionsList && !buttonInjected) {
      console.log('[Q&A Extension] Q&A panel detected (found Question List), injecting button...');
      injectCopyButton(questionsList);
    } else if (!questionsList && buttonInjected) {
      // Panel was closed, reset flag
      buttonInjected = false;
      console.log('[Q&A Extension] Q&A panel closed');
    }
  }

  /**
   * Initialize the extension
   */
  function init() {
    console.log('[Q&A Extension] Initializing Google Meet Q&A Clipboard extension...');

    // Check immediately
    checkAndInjectButton();

    // Set up MutationObserver to detect when Q&A panel opens
    observer = new MutationObserver((mutations) => {
      checkAndInjectButton();
    });

    // Observe the entire document for changes
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Also check periodically as a fallback
    setInterval(checkAndInjectButton, CONFIG.CHECK_INTERVAL);

    console.log('[Q&A Extension] Extension initialized successfully');
  }

  // Start the extension when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
