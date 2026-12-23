# Swetha J — Portfolio

My personal portfolio website, built with React and Vite. It presents my
experience, skills, projects, education and contact details as a Full Stack
Web Developer working with WordPress, React and Spring Boot.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
```

The production build is created in the `dist` folder. Preview it with:

```bash
npm run preview
```

## Deploy on Vercel (free live link)

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import the repository.
4. Vercel detects Vite automatically. Keep:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Deploy**. Vercel gives you a live link like
   `https://your-project-name.vercel.app` — that link is yours to share.
6. Optional: in **Settings → Domains**, rename the project or add a custom domain.

## Deploy on Netlify (free live link)

Option A — from GitHub:

1. Push this project to a GitHub repository.
2. Go to [netlify.com](https://www.netlify.com) and sign in with GitHub.
3. Click **Add new site → Import an existing project** and pick the repository.
4. Set:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy**. Netlify gives you a live link like
   `https://your-site-name.netlify.app`.

Option B — drag and drop:

1. Run `npm install` and `npm run build` on your computer.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag the generated `dist` folder onto the page. Your live link appears
   immediately.

## Project structure

```
src/
  components/   Nav, Hero, Intro, Skills, Projects, Education, Footer
  data/         portfolio.js — all resume content in one place
  hooks/        useReveal.js — scroll-reveal animation
  App.jsx
  main.jsx
  index.css
```

To update content (projects, skills, contact), edit `src/data/portfolio.js`.
