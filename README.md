# Meganathan K — Developer Portfolio

A responsive, multi-route React + TypeScript portfolio built with Vite. The design direction combines creative editorial typography, modern interaction patterns, a dark/light theme switch and the Neo Cherry palette.

## Stack

- React 18 + TypeScript
- Vite
- React Router
- Framer Motion
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  data/portfolio.ts       # Projects, skills, internships, certifications
  App.tsx                 # App shell, routes, sections and interactions
  main.tsx                # React entry point
  styles.css              # Design system and responsive styles
public/
  images/profile.webp
  favicon.webp
  resume.pdf
```

## Notes

- Project detail pages are available at `/projects/:slug`.
- Resume, profile photo and favicon are included from the supplied portfolio assets.
- Contact email uses a copy-to-clipboard action with a mailto fallback.
- The contact area links to the existing GitHub, LinkedIn and WhatsApp destinations.
- The project descriptions and external destinations are based on the supplied portfolio content. Confirm any internship dates and certificate metadata before publishing if they have changed.
- This package does not push to GitHub or modify the existing Vercel deployment.
