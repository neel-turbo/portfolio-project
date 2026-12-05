# Neel Bhandari — Portfolio

React + Three.js + GSAP (ScrollTrigger) portfolio.

## Run
```bash
npm install
npm run dev          # local dev server
npm run build        # production build in dist/ (deploy to Vercel, Netlify, GitHub Pages…)
npm run build:single # one self-contained HTML file in dist-single/
```

## Where things live
- `src/data.js` — all text: profile, stats, skills, experience, projects, dev tips. Edit here.
- `src/components/builder.js` — the "multiplayer cursors" that build the hero and every `[data-build]` element as it scrolls into view.
- `src/components/HeroScene.jsx` — Three.js ring of tool names that flies in from the sides and rotates behind the portrait.
- `src/components/*` — sections (Hero, Practice, Experience, Work, Stack, DevLab, Contact).
- `src/assets/portrait.webp` — hero portrait.
- `src/styles.css` — design tokens at the top (colours, fonts).
