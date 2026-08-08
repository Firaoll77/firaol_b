# Developer Portfolio

A personal developer portfolio website built with **React + Vite**. Showcases skills, projects, work experience, and a contact form. No backend or login required — it runs entirely in the browser.

---

## 🚀 Quick Start

> **PowerShell note:** If `npm run dev` fails with a security error, use `npm.cmd run dev` instead (bypasses the PowerShell execution policy restriction).

### Open the project

1. Open a terminal and navigate to the frontend folder:
   ```
   cd d:\UI\frontend
   ```

2. Start the dev server:
   ```
   npm.cmd run dev
   ```

3. Open your browser to → **http://localhost:5173/**

That's it. No backend, no database, no environment variables needed.

---

## 🛠️ First-Time Setup

Only needed once, or if you've deleted `node_modules`.

**Requirements:** Node.js v18+

```
cd d:\UI\frontend
npm install
```

Then start as above.

---

## 📁 Project Structure

```
d:\UI\
└── frontend/               ← All source code lives here
    ├── src/
    │   ├── App.jsx          ← Root component, single route
    │   ├── index.css        ← Global styles & design tokens
    │   ├── components/
    │   │   └── Navbar.jsx   ← Sticky glassmorphism navbar
    │   └── pages/
    │       └── PublicHome.jsx  ← Full one-page portfolio
    ├── package.json
    └── vite.config.js
```

---

## 🎨 Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Framework | React 19 + Vite 8                   |
| Routing   | React Router DOM v7                 |
| Icons     | Lucide React                        |
| Fonts     | Google Fonts — Outfit + Inter       |
| Styling   | Vanilla CSS (glassmorphism + dark)  |
| Animation | Canvas API + CSS keyframes          |

---

## ✏️ Customizing the Portfolio

All content is in [`src/pages/PublicHome.jsx`](file:///d:/UI/frontend/src/pages/PublicHome.jsx). Search for these sections to update:

| What to change        | Look for                          |
|-----------------------|-----------------------------------|
| Your name             | `Hi, I'm Firaol Bayisa`           |
| Hero badge            | `Open to Work`                    |
| Typing effect phrases | `const words = [...]`             |
| About Me text         | `{/* ABOUT ME SECTION */}`        |
| Skills                | `const skills = [...]`            |
| Projects              | `const projects = [...]`          |
| Work experience       | `const experiences = [...]`       |
| Contact details       | `{/* CONTACT SECTION */}`         |
| Social links          | `social-btn` anchor tags          |
| Brand name in navbar  | `Firaol Bayisa` in `Navbar.jsx`        |

---

## 📦 Build for Production

```
cd d:\UI\frontend
npm.cmd run build
```

Output goes to `d:\UI\frontend\dist\`. Serve that folder with any static host (Vercel, Netlify, GitHub Pages, etc.).
