# The Little World of Nitya

Personal interactive portfolio built with Vite, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite
- **Styling:** Tailwind CSS v4 + CSS design tokens (`src/styles/tokens.css`)
- **Motion:** Framer Motion + GPU-friendly CSS animations (`src/styles/animations.css`)
- **Fonts:** Fraunces (headings), Nunito (body), Caveat (handwriting accents)

## Project Structure

```text
public/
  favicon.svg              # Pressed-flower favicon
  og-preview.png           # 1200x630 Open Graph / Twitter share card
  robots.txt
  sitemap.xml
src/
  components/
    scene/                 # Layered 1600x1000 inline-SVG room & hidden surprises
    sections/              # Lazy-loaded sections (Projects, Skills, About, Achievements, Journey, Contact)
    ui/                    # Shared primitives (Panel, SectionPanel, TopBar, MusicPlayer, ThemeToggle, Tag, Chip, Button)
    mobile/                # Dedicated <768px layout (MobileHome, BottomNav, BottomSheet)
  context/                 # AudioProvider & muted-by-default sound state
  data/                    # Portfolio content & domain types (content.ts, types.ts)
  hooks/                   # useAudio, useMediaQuery, useReducedMotion, useSection, useTheme
  pages/                   # /design preview route for tokens & primitives
  styles/                  # tokens.css & animations.css
  utils/                   # Web Audio API click & page-turn SFX helpers
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install, Run & Verify

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle to dist/
npm run preview  # Preview production build locally
npm run lint     # Run ESLint across the codebase
```

## Customizing Content & Assets

### 1. Edit Portfolio Text (`src/data/content.ts`)

All copy, links, projects, skills, achievements, and journey entries live in `src/data/content.ts` (typed by `src/data/types.ts`):

- **`PROFILE`**: Update name, tagline, email, GitHub, and LinkedIn URLs.
- **`ABOUT`**: Edit your diary bio, traits, interests, and the `currently` note on Page 2.
- **`PROJECTS`**: Add/edit projects (there is a marked `TODO` comment for `NullLearn` and `FraudShield`), set `featured: true` to pin the pressed-flower badge, or add `live: 'https://...'` to reveal the `"Live demo"` button.
- **`SKILLS`**: Add or remove items from any of the six volumes (`optional` / `confirm` flags are provided as authoring hints).
- **`ACHIEVEMENTS`** & **`JOURNEY`**: Add new polaroid milestones or timeline items.

### 2. Add Project Screenshots

1. Place compressed images (`.webp` or `.avif` recommended for best performance) inside `public/projects/<project-id>/` (for example, `public/projects/task-pilot/overview.webp`).
2. Add the filenames to that project's `screenshots` array in `src/data/content.ts` (e.g. `screenshots: ['overview.webp', 'dag.webp']`).
3. Projects with an empty `screenshots: []` array automatically render illustrated placeholder slides.

### 3. Add Your Resume

Place your PDF at `public/resume.pdf`. The **"Download resume"** button in the Contact letter automatically appears when `/resume.pdf` is present and stays hidden otherwise.

### 4. Add Ambient Music

Place a looping royalty-free track at `public/audio/ambient.mp3`. The Music control in the top bar starts muted/off by default, remembers volume/mute preferences in `localStorage`, and handles a missing audio file gracefully.

### 5. Update Canonical URLs

Before going live, replace `https://nityagosain.vercel.app/` in `public/sitemap.xml` (and optionally add `<link rel="canonical">` in `index.html`) with your final custom domain.

## Deployment

### Option A: Vercel (Recommended)

`vercel.json` is already configured with production build settings, `/assets/*` caching headers, and SPA rewrites.

1. Push this repository to GitHub (or import it directly at [vercel.com/new](https://vercel.com/new)).
2. Keep the default Vite preset (`Build Command: npm run build`, `Output Directory: dist`).
3. Click **Deploy**.

Or deploy from the CLI:

```bash
npm i -g vercel
vercel --prod
```

### Option B: GitHub Pages

`.github/workflows/deploy.yml` is already included to build and deploy `dist/` automatically on pushes to `main`.

1. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. If deploying to a project subpath (`https://<username>.github.io/<repo-name>/`), set `base: '/<repo-name>/'` in `vite.config.ts` (if deploying to `<username>.github.io` or a custom domain, keep `base: '/'`).
3. Push to `main` (or trigger **Deploy to GitHub Pages** manually from the **Actions** tab).
