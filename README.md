# Hassan Abd El-Rahman — Portfolio

A single-page, dark-themed data analyst portfolio built with React 18, Vite, Tailwind CSS, Framer Motion, lucide-react and react-icons.

## Install & run

```bash
npm create vite@latest portfolio -- --template react
cd portfolio
npm install
npm i framer-motion lucide-react react-icons
npm i -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
npm run dev
```

The repository already contains all configuration, so you can simply run:

```bash
cd portfolio
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Structure

```
portfolio/
├── public/
│   ├── Hassan_Abd_El-Rahman_CV.pdf
│   └── favicon.svg
├── src/
│   ├── assets/images/{profile.png,projects/}
│   ├── components/{layout,sections,ui}/
│   ├── data/{profile,services,experience,skills,projects,education}.js
│   ├── hooks/useActiveSection.js
│   ├── lib/motion.js
│   ├── styles/index.css
│   ├── utils/helpers.js
│   ├── App.jsx
│   └── main.jsx
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Customize

### Change the photo
Replace `src/assets/images/profile.png` with a transparent PNG cut-out (portrait aspect ratio, ~600×750 px). The hero imports that file directly, so no code change is needed.

### Change the CV
Replace `public/Hassan_Abd_El-Rahman_CV.pdf`. The download button URL lives in `src/data/profile.js` as `cvUrl`.

### Change the colors
Edit the CSS variables at the top of `src/styles/index.css`:

```css
--accent-purple: #7c3aed;
--accent-amber: #f59e0b;
--accent-gradient: linear-gradient(110deg, var(--accent-purple) 0%, #a855f7 45%, var(--accent-amber) 100%);
```

Also update `colors.accent` in `tailwind.config.js` so Tailwind utilities (`bg-accent-gradient`, `text-accent-amber`, etc.) match.

### Tweak animation speed / intensity
All motion is centralized in `src/lib/motion.js`:

- `EASE` — the single cubic-bezier used everywhere.
- `DURATION` — reveal, hover, tap, count-up and line-draw timings.
- `variants.fadeUp` — the `y: 24` reveal distance.
- `hoverLift.y` — card hover lift (default `-4`).
- `stagger` — sibling delay (default `0.08s`).

`MotionConfig reducedMotion="user"` in `src/App.jsx` plus `useReducedMotion()` in components handles `prefers-reduced-motion`.

### Add a new project
Paste one object into `src/data/projects.js`. The grid, category filters, modal, tags and animations update automatically:

```js
{
  id: 'new-project',
  title: 'Project title',
  category: 'Power BI',
  description: 'Short summary.',
  highlights: ['Full detail bullet one.', 'Full detail bullet two.'],
  tools: ['Power BI', 'DAX'],
  image: 'cover.png', // optional: drop the file in src/assets/images/projects/
  link: '',           // optional live/demo URL; button hides while empty
  github: '',         // optional
  featured: true,
  gradient: 'from-violet-600/45 to-amber-500/25' // fallback cover when no image
}
```

## Accessibility & performance notes

- Semantic sections, labelled navigation, skip link, focus rings, `aria-*` on interactive elements.
- Modal traps focus, closes on Esc / outside click and restores focus on close.
- Scroll reveals run once; continuous hero waves pause when the tab is hidden.
- Only `transform` and `opacity` are animated by Framer Motion; `will-change` is limited to the hero waves.
