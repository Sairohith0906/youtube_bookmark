# YouTube Bookmark Extension

A lightweight Chrome Extension that allows users to bookmark important timestamps while watching YouTube videos.

Instead of manually remembering video timestamps, users can save bookmarks with a single click, view all saved timestamps, jump directly to them, and remove them when no longer needed.

## Features

* Add bookmarks to any YouTube video
* Display bookmark markers on the YouTube progress bar
* View all saved bookmarks in the extension popup
* Jump to a bookmarked timestamp instantly
* Delete unwanted bookmarks
* Automatically sorts bookmarks by time
* Stores data locally using Chrome Storage API

## How It Works

### Bookmarking

1. Open any YouTube video.
2. Click the bookmark button added to the YouTube player controls.
3. The current video timestamp is saved.

### Progress Bar Markers

Each saved timestamp is displayed as a marker on the YouTube progress bar, making it easy to identify important moments in the video.

### Popup Management

Click the extension icon to:

* View all bookmarks for the current video
* Jump to a saved timestamp
* Delete bookmarks

## Technologies Used

* JavaScript
* HTML
* CSS
* Chrome Extension Manifest V3
* Chrome Storage API
* Chrome Scripting API
* Content Scripts

## Project Structure

```text
youtube-bookmark-extension/
│
├── manifest.json
├── popup.html
├── popup.js
├── popup.css
├── content.js
├── icons/
└── README.md
```

## Permissions Used

### storage

Used to save and retrieve bookmarks locally.

```javascript
chrome.storage.local.get(...)
chrome.storage.local.set(...)
```

### scripting

Used to seek the YouTube video to a selected timestamp.

```javascript
chrome.scripting.executeScript(...)
```

### activeTab

Used to access the currently active YouTube tab when the user interacts with the extension.

### Host Permissions

```json
"https://www.youtube.com/*"
```

Allows the extension to interact with YouTube pages.

## Installation

### Load Extension in Chrome

1. Download or clone this repository.

```bash
git clone https://github.com/your-username/youtube-bookmark-extension.git
```

2. Open Chrome and navigate to:

```text
chrome://extensions
```

3. Enable **Developer Mode**.
4. Click **Load unpacked**.
5. Select the project folder.
6. Open YouTube and start using the extension.

## Example Workflow

1. Watch a YouTube video.
2. Click the bookmark button at an important moment.
3. Open the extension popup.
4. View all saved timestamps.
5. Click **Go** to jump to a bookmark.
6. Click **Delete** to remove a bookmark.

## Future Improvements

* Rename bookmarks
* Export and import bookmarks
* Sync bookmarks across devices
* Search bookmarks
* Keyboard shortcuts
* Dark mode support

## Learning Outcomes

This project demonstrates:

* Chrome Extension Development (Manifest V3)
* Content Script Injection
* Chrome Storage API
* Message Passing
* DOM Manipulation
* Dynamic UI Updates
* Interaction with Web Page Elements

## Author

Sai Rohith

GitHub: https://github.com/Sairohith0906
