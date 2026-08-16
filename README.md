# Hiba Fathima CP — Portfolio

A minimal, dark-themed personal portfolio built with React + Vite. All content is sourced
directly from the provided resume and lives in one place: [src/data/portfolio.js](src/data/portfolio.js).

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (defaults to http://localhost:5173).

## Production build

```bash
npm run build
npm run preview   # serve the built files locally to check
```

The static output is generated in `dist/` and can be deployed to any static host
(Vercel, Netlify, GitHub Pages, etc.).

## Project structure

```
src/
  data/portfolio.js     # single source of truth for all content
  components/           # one component + co-located CSS per section
  hooks/useReveal.js     # scroll-reveal animation hook
  App.jsx
  index.css              # design tokens, reset, shared utilities
```

## Note on content

- The internship entry lists "Full Stack Development Intern" without a company name,
  since the source resume had `[Company Name]` as an unfilled placeholder rather than
  an actual employer. Add the real company in `src/data/portfolio.js` (`experience[0].org`)
  once available.
- No Certifications/Achievements, LinkedIn, GitHub, or project-link sections are shown,
  since none were present in the source resume. Add them to `portfolio.js` and they'll
  render automatically once available.
