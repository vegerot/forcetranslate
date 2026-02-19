# Force Translate Chrome Extension

A simple Manifest V3 Chrome extension that removes all `translate="no"` attributes and `notranslate` classes from any page, allowing your browser's built-in translation feature to work on sites that try to block it.

## Installation

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in the top right corner)
3. Click "Load unpacked"
4. Select this folder (`forcetranslate`)
5. The extension icon will appear in your Chrome toolbar

## Usage

1. Navigate to any page that blocks translation
2. Click the Force Translate extension icon in the toolbar
3. A green ✓ badge will appear briefly to confirm it worked
4. Right-click the page and select "Translate to [your language]" as normal

## How it works

When you click the extension button:
1. It injects a content script into the active tab
2. The script scans every element on the page
3. Removes all `translate="no"` attributes
4. Removes all `notranslate` CSS classes
5. The page is now fully translatable by Chrome's built-in translation tool

## Files

- `manifest.json`: Extension manifest (Manifest V3)
- `background.js`: Service worker that handles button clicks and script injection
- `content.js`: DOM manipulation script that removes translation restrictions
