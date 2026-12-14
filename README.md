# Nayla Zahiranisa — Portfolio

An immersive portfolio for Nayla Zahiranisa: soft lavender glassmorphism, an interactive Three.js glass sculpture, scroll-driven storytelling, and dedicated case-study pages.

## Stack

- React 19 + TypeScript (strict) + Vite
- Tailwind CSS v4
- Three.js / React Three Fiber / drei
- GSAP + ScrollTrigger, Framer Motion, Lenis
- React Router 7
- Lucide React

## Getting started

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:5173`.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run cv` | Regenerate `public/Nayla-Zahiranisa-CV.pdf` from `scripts/generate-cv.mjs` |

## Editing content

- **Profile, links, CV metadata:** `src/data/site.ts`
- **Projects and case studies:** `src/data/projects.ts` (each entry supplies the home card, detail page copy, eight anchored sections, and optional metric targets)
- **Sections:** `src/sections/`
- **3D scene:** `src/three/GlassUniverse.tsx`
- **Theme tokens and utilities:** `src/index.css`

AssetOptima figures are labeled as proposed targets, not achieved results. Keep that framing if the copy is updated.

## Routes

- `/` — one-page portfolio
- `/work/:slug` — case study (`assetoptima`, `findgrid`, `tiket-kita`, `charmfashion-glow`)
- Any unknown route renders the 404 page

## Deployment

`npm run build` outputs a static site to `dist/`. Because case studies are client-side routes, configure an SPA fallback that serves `index.html` for unknown paths.

- Netlify: `public/_redirects` is already included.
- Vercel: add a rewrite of all paths to `/index.html`.
- Other hosts: enable single-page-application or history-API fallback.

## Accessibility and performance notes

- Respects `prefers-reduced-motion`: 3D renders a static frame and pinned horizontal sections stack.
- WebGL failure and scene errors fall back to a CSS composition.
- The 3D scene is lazy-loaded; Three.js ships as a separate chunk.
- The contact form validates locally and hands off to the visitor's mail client via `mailto:` — there is no backend.
