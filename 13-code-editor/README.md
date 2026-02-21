# ⚡ CodeForge – Online Code Editor

A browser-based live code editor for HTML, CSS, and JavaScript.

## 📁 Project Structure

```
code-editor/
├── index.html      → Main HTML structure & layout
├── style.css       → All styles, themes, animations
├── templates.js    → Predefined code templates (loaded first)
├── app.js          → Core editor logic & interactivity
└── README.md       → This file
```

## 🚀 How to Run

Just open `index.html` in any browser — no server or build step needed!

## ✨ Features

- **Live Preview** — iframe updates 400ms after you stop typing
- **3 Editors** — Separate tabs for HTML, CSS, JavaScript
- **6 Templates** — Blank, Hello World, Glassmorphism Card, CSS Animation, Counter App, Flexbox Layout
- **URL Sharing** — Encodes all 3 files into a shareable URL hash
- **Layout Views** — Editor only / Split / Preview only
- **Error Display** — JS errors shown in the preview pane
- **Status Bar** — Live character count and clock

## ⌨️ Keyboard Shortcuts

| Shortcut         | Action          |
|-----------------|-----------------|
| `Ctrl+Enter`    | Run code        |
| `Ctrl+S`        | Save & Run      |
| `Tab`           | Insert 2 spaces |

## 🛠️ Tech Used

- Vanilla HTML, CSS, JavaScript (no frameworks)
- iframe with `srcdoc` for sandboxed live preview
- Base64 + URI encoding for URL-based code sharing
- Google Fonts: Syne + JetBrains Mono
