# Tejal Dalavi — Full-Stack MERN Developer Portfolio

A premium, dark-themed, fully responsive developer portfolio built with React.js, Vite, custom CSS, Framer Motion, and Lucide React.

## 🚀 Tech Stack

- React.js (functional components + hooks)
- Vite
- JavaScript ES6+
- Custom CSS (no Bootstrap / Tailwind runtime dependency)
- Framer Motion (animations)
- Lucide React (icons)

## 📁 Project Structure

```
my-portfolio/
├── public/
│   ├── images/              # add project/profile images here if desired
│   ├── resume/
│   │   └── Tejal_Dalavi.pdf # your resume (downloadable via the site)
│   └── favicon/
│       └── favicon.svg
├── src/
│   ├── assets/               # local component assets (optional)
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Skills/
│   │   ├── Experience/
│   │   ├── AIML/             # AI & Machine Learning section
│   │   ├── Projects/
│   │   ├── Education/
│   │   ├── Contact/
│   │   └── Footer/
│   ├── data/
│   │   └── portfolioData.js  # ⭐ centralized editable content & config
│   ├── styles/
│   │   └── index.css         # global design tokens & base styles
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Getting Started

1. Extract the ZIP file.
2. Open the folder in VS Code.
3. Open a terminal and install dependencies:
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open the local URL Vite prints (usually `http://localhost:5173`).

## ✏️ Editing Your Content

All editable content lives in **one file**: `src/data/portfolioData.js`

### Change your GitHub URL
```js
export const personalInfo = {
  ...
  githubUrl: 'https://github.com/your-username', // ← change this
  ...
}
```
This single value powers every GitHub link/icon across the entire site (Hero, Contact, Footer).

### Update your profile photo
A placeholder avatar (gradient circle with your initials) is already in place at:
```
public/images/profile.png
```
To use your real photo, just replace that file with your own image using the **same filename**. For best results, use a square photo (at least 500×500px) — it will automatically be cropped into a circle in the Hero section. If you'd rather use a different filename or format, update `profileImage` in `portfolioData.js` to match.

### Update your resume
Your actual resume is already placed at:
```
public/resume/Tejal_Dalavi.pdf
```
To replace it, just overwrite that file with a new PDF of the **same name**, or update `resumeUrl` in `portfolioData.js` if you rename it.

### Update project links
Open `portfolioData.js` and find `projectsData`. Each project has `github` and `live` fields currently set to `'#'` placeholders:
```js
{
  title: 'FTP File Management System',
  ...
  github: '#',   // ← replace with your real repo URL
  live: '#',     // ← replace with your real deployed URL
}
```

### Update any other content
Skills, experience, education, and the About Me section are all plain arrays/objects in the same file — edit the text directly.

## 📱 Responsive Design

The site is fully responsive across desktop, tablet, and mobile breakpoints using CSS Grid, Flexbox, and media queries — no UI framework dependency.

## ☁️ Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **"Add New Project"** → import your GitHub repo.
4. Vercel auto-detects Vite. Keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Deploy**.
6. Your portfolio will be live at a `*.vercel.app` URL (or your own custom domain).

## 📄 License

This project is free to use and modify for your personal portfolio.
