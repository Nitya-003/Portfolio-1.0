# The Little World of Nitya

<p align="center">
  <img src="public/favicon.svg" width="85" alt="Pressed flower logo" />
</p>

<h3 align="center">A little corner of the internet, made of code, creativity & dreams.</h3>

<p align="center">
  An interactive personal portfolio inspired by the warmth of Studio Ghibli, cozy countryside aesthetics, and the beauty of little everyday moments.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-Powered-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer_Motion-Animations-FF69B4?style=flat-square" />
</p>

---

## A Little Introduction

**The Little World of Nitya** is more than just a developer portfolio. It's an interactive illustrated space where visitors can explore my projects, discover my skills, read a little about me, and follow my journey.

Instead of a traditional portfolio layout, the experience revolves around a beautifully illustrated room filled with interactive elements, hidden surprises, and cozy details.

Every corner tells a little story.

## Built With

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI |
| TypeScript | Type safety |
| Vite | Development and bundling |
| Tailwind CSS v4 | Styling and responsive layouts |
| Framer Motion | Interactive animations |
| Inline SVG | Illustrated room and visual elements |
| Web Audio API | UI sound effects |
| CSS Design Tokens | Consistent visual design |

**Typography**

- Fraunces - expressive headings
- Nunito - friendly, readable body text
- Caveat - handwritten accents

## Project Structure

```text
public/
├── favicon.svg              # Pressed-flower favicon
├── og-preview.png           # 1200 × 630 social sharing preview
├── robots.txt
└── sitemap.xml

src/
├── components/
│   ├── scene/               # Layered SVG room & hidden surprises
│   ├── sections/            # Lazy-loaded portfolio sections
│   ├── ui/                  # Reusable interface components
│   └── mobile/              # Dedicated mobile experience
│
├── context/                 # AudioProvider & sound state
├── data/                    # Portfolio content & TypeScript types
├── hooks/                   # Custom React hooks
├── pages/                   # Design preview route
├── styles/                  # Design tokens & animations
└── utils/                   # Audio and interaction helpers
```

### Portfolio Sections

The portfolio includes:

- **About** - A little introduction, personality, interests, and current activities.
- **Projects** - A collection of things I've built and experimented with.
- **Skills** - Technical skills organized into six volumes.
- **Achievements** - Milestones and memorable accomplishments.
- **Journey** - My learning and development timeline.
- **Contact** - A little letter for getting in touch.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) 18 or later
- npm

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate into the project:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL provided by Vite to explore the portfolio.

### Build & Verification

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

## Making It Your Own

Most portfolio content and assets can be customized without changing the core components.

### 1. Update Portfolio Content

Edit:

`src/data/content.ts`

All portfolio information is maintained here, with TypeScript definitions in `src/data/types.ts`.

| Constant | What to Customize |
|---|---|
| `PROFILE` | Name, tagline, email, GitHub, LinkedIn |
| `ABOUT` | Biography, traits, interests, currently note |
| `PROJECTS` | Project descriptions, links, screenshots |
| `SKILLS` | Technical skills across six volumes |
| `ACHIEVEMENTS` | Accomplishments and milestones |
| `JOURNEY` | Learning timeline and experiences |

**Project customization tips:**

- Set `featured: true` to display the pressed-flower featured badge.
- Add `live: 'https://...'` to display a Live Demo button.
- Update the existing TODO entries for `NullLearn` and `FraudShield`.

### 2. Add Project Screenshots

Place optimized project images inside:

```text
public/projects/<project-id>/
```

Example:

```text
public/projects/
└── task-pilot/
    ├── overview.webp
    └── dag.webp
```

Add the filenames to the corresponding project's `screenshots` array:

```typescript
screenshots: ['overview.webp', 'dag.webp']
```

**A little tip:** WebP and AVIF formats are recommended for better performance.

Projects with an empty `screenshots: []` array automatically display illustrated placeholder slides.

### 3. Add Your Resume

Place your resume PDF here:

```text
public/resume.pdf
```

The **Download Resume** button in the Contact section automatically appears when the file exists and remains hidden otherwise.

### 4. Add Ambient Music

Want to make the experience a little cozier?

Place a looping royalty-free audio track here:

```text
public/audio/ambient.mp3
```

The built-in Music Player:

- Starts muted by default.
- Allows visitors to control volume and mute settings.
- Remembers preferences using `localStorage`.
- Gracefully handles missing audio files.

### 5. Update Website URLs

Before deploying, update the canonical website URL in:

```text
public/sitemap.xml
```

Replace:

```text
https://nityagosain.vercel.app/
```

with your final domain.

You can also add a canonical `<link>` tag inside `index.html`.

## Little Details That Make It Special

- An interactive illustrated room built using layered SVG elements.
- Hidden surprises waiting to be discovered.
- Smooth Framer Motion transitions and lightweight CSS animations.
- A dedicated mobile interface for screens below 768px.
- Muted-by-default ambient music controls.
- Reusable UI components and centralized design tokens.
- Reduced-motion accessibility support.
- Lazy-loaded portfolio sections.

## Responsive Experience

The portfolio provides two dedicated experiences:

- **Desktop (768px and above):** The full interactive illustrated room.
- **Mobile (below 768px):** A dedicated mobile home, bottom navigation, and bottom-sheet interface.

## A Note Before You Leave

This little world is a reflection of my journey as a developer - the things I love, the things I create, the things I'm learning, and the dreams I'm slowly turning into reality.

Built with curiosity, a little creativity, and lots of love. 🌷

<p align="center">
  <i>"Somewhere between imagination and reality, there's a little world of my own."</i>
</p>

<p align="center">
  Made with ♡ by Nitya
</p>
