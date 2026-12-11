import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="night"], [data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Day palette
        cream: 'var(--color-cream)',
        paper: 'var(--color-paper)',
        sage: 'var(--color-sage)',
        'deep-sage': 'var(--color-deep-sage)',
        blush: 'var(--color-blush)',
        rose: 'var(--color-rose)',
        wood: 'var(--color-wood)',
        'dark-wood': 'var(--color-dark-wood)',
        sky: 'var(--color-sky)',
        sun: 'var(--color-sun)',
        ink: 'var(--color-ink)',

        // Night palette
        'deep-navy': 'var(--color-deep-navy)',
        dusk: 'var(--color-dusk)',
        moon: 'var(--color-moon)',
        lamp: 'var(--color-lamp)',
        'night-sage': 'var(--color-night-sage)',
        'night-wood': 'var(--color-night-wood)',
        'ink-light': 'var(--color-ink-light)',

        // Semantic theme-aware tokens
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        'surface-alt': 'var(--bg-surface-alt)',
        'ink-primary': 'var(--text-primary)',
        'ink-secondary': 'var(--text-secondary)',
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
        accent: ['var(--font-accent)'],
      },
      borderRadius: {
        paper: 'var(--radius-paper)',
        soft: 'var(--radius-soft)',
      },
      boxShadow: {
        paper: 'var(--shadow-paper)',
        soft: 'var(--shadow-soft)',
        wood: 'var(--shadow-wood)',
      },
    },
  },
  plugins: [],
};

export default config;
