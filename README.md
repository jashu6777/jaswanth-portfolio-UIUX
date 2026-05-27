# Jaswanth Nalluri — UI/UX Engineer Portfolio

Editorial-minimal portfolio with scroll-driven 3D scene built in React Three Fiber.

## Stack

- **Vite + React 18** — fast HMR, lean build
- **React Three Fiber + drei** — declarative Three.js
- **Lenis** — smooth scroll
- **No CSS framework** — hand-rolled tokens, Inter + Fraunces

## Architecture

```
src/
├── App.jsx              # Root: scroll listener + Scene + section layout
├── main.jsx             # React entry
├── data/content.js      # SINGLE SOURCE OF TRUTH for all copy
├── scene/
│   ├── Scene.jsx        # R3F Canvas + lights
│   ├── CameraRig.jsx    # Camera waypoints keyed to scroll progress
│   ├── ScreenCluster.jsx# Layout interpolation between sections
│   └── Screen.jsx       # Single 3D UI mockup (canvas-texture based)
├── sections/            # Hero / About / Work / Skills / Contact
├── components/          # Nav, Footer
└── styles/global.css    # Design tokens + base styles
```

### How the 3D works

1. `App.jsx` uses Lenis to track smooth scroll, emits `scrollProgress` (0..1).
2. `<Scene>` renders a fixed-position Canvas behind all HTML content (`pointer-events: none`).
3. `<CameraRig>` interpolates between 5 waypoints based on `scrollProgress`.
4. `<ScreenCluster>` re-positions each project "screen" between section layouts (hero fan → about stack → work grid → skills focus → contact cluster).
5. `<Screen>` paints a procedural UI mockup onto a canvas, uses it as a Three.js texture.

To change content, edit **only** `src/data/content.js`.

## Local development

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Deploy to Vercel

```bash
# Option 1: CLI
npm install -g vercel
vercel

# Option 2: Push to GitHub, import in vercel.com — auto-detects Vite
```

## Deploy to Netlify

```bash
# vite already outputs to dist/
# In Netlify dashboard:
# - Build command: npm run build
# - Publish directory: dist
```

## Performance notes

- Manual chunk-splitting in `vite.config.js` keeps Three.js out of the main bundle.
- `dpr={[1, 2]}` caps pixel ratio at 2 for retina without going wild.
- Canvas textures are generated once per project and cached via `useMemo`.

## Customization checklist

- [ ] Update LinkedIn URL in `src/data/content.js`
- [ ] Add real screen mockups: replace `makeUITexture()` in `Screen.jsx` with `<img>` textures via `useTexture()` from drei
- [ ] Add actual project case study pages (currently single-page)
- [ ] Add a `<Preloader>` if the bundle grows past ~300KB

## License

Personal portfolio. All rights reserved.
