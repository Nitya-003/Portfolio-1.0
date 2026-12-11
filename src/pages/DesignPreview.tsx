import { Button, Chip, Panel, Tag, ThemeToggle } from '../components/ui';
import { useTheme } from '../hooks';

interface Swatch {
  name: string;
  token: string;
  hex: string;
  textColor: string;
}

const DAY_SWATCHES: Swatch[] = [
  { name: 'Cream', token: '--color-cream', hex: '#FFF6E5', textColor: '#4A3F36' },
  { name: 'Paper', token: '--color-paper', hex: '#FBEBD0', textColor: '#4A3F36' },
  { name: 'Sage', token: '--color-sage', hex: '#A8B89A', textColor: '#4A3F36' },
  {
    name: 'Deep Sage',
    token: '--color-deep-sage',
    hex: '#6F8F6B',
    textColor: '#FFF6E5',
  },
  { name: 'Blush', token: '--color-blush', hex: '#F4C9C4', textColor: '#4A3F36' },
  { name: 'Rose', token: '--color-rose', hex: '#E3A5A0', textColor: '#4A3F36' },
  { name: 'Wood', token: '--color-wood', hex: '#B98B5E', textColor: '#4A3F36' },
  {
    name: 'Dark Wood',
    token: '--color-dark-wood',
    hex: '#7E5636',
    textColor: '#FFF6E5',
  },
  { name: 'Sky', token: '--color-sky', hex: '#BFE3E8', textColor: '#4A3F36' },
  { name: 'Sun', token: '--color-sun', hex: '#FFD58A', textColor: '#4A3F36' },
  { name: 'Ink', token: '--color-ink', hex: '#4A3F36', textColor: '#FFF6E5' },
];

const NIGHT_SWATCHES: Swatch[] = [
  {
    name: 'Deep Navy',
    token: '--color-deep-navy',
    hex: '#232A45',
    textColor: '#F3EBDD',
  },
  { name: 'Dusk', token: '--color-dusk', hex: '#343D63', textColor: '#F3EBDD' },
  { name: 'Moon', token: '--color-moon', hex: '#E8E4D0', textColor: '#232A45' },
  { name: 'Lamp', token: '--color-lamp', hex: '#FFC873', textColor: '#232A45' },
  {
    name: 'Night Sage',
    token: '--color-night-sage',
    hex: '#4F6B5A',
    textColor: '#F3EBDD',
  },
  {
    name: 'Night Wood',
    token: '--color-night-wood',
    hex: '#5B4030',
    textColor: '#F3EBDD',
  },
  {
    name: 'Ink Light',
    token: '--color-ink-light',
    hex: '#F3EBDD',
    textColor: '#232A45',
  },
];

function SwatchGrid({ title, swatches }: { title: string; swatches: Swatch[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-heading text-xl font-semibold">{title}</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {swatches.map((swatch) => (
          <div
            key={swatch.token}
            className="overflow-hidden rounded-[var(--radius-soft)] border border-[var(--border-paper)] bg-[var(--bg-surface)] shadow-[var(--shadow-soft)]"
          >
            <div
              className="flex h-16 items-end justify-between px-3 py-2 text-xs font-bold"
              style={{
                backgroundColor: swatch.hex,
                color: swatch.textColor,
              }}
            >
              <span>{swatch.hex}</span>
            </div>
            <div className="px-3 py-2">
              <p className="text-base font-bold leading-tight text-[var(--text-primary)]">
                {swatch.name}
              </p>
              <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)]">
                {swatch.token}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ThemePrimitiveShowcase({ mode }: { mode: 'day' | 'night' }) {
  const label = mode === 'day' ? 'Day Theme ([data-theme="day"])' : 'Night Theme ([data-theme="night"])';

  return (
    <div
      data-theme={mode}
      className="watercolor-wash space-y-6 rounded-[20px] border border-[var(--border-paper)] p-6 text-[var(--text-primary)] shadow-[var(--shadow-paper)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <h3 className="font-heading text-2xl font-semibold">{label}</h3>
        <span className="font-accent text-xl text-[var(--text-accent-aa)]">
          handwritten accent
        </span>
      </div>

      {/* Texture utilities */}
      <div className="space-y-3">
        <p className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          Textures & Craft Utilities
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="paper paper-torn p-4">
            <span
              aria-hidden="true"
              className="washi-tape absolute -top-2.5 right-4 rotate-3"
            />
            <p className="font-heading text-lg font-semibold">.paper + .paper-torn</p>
            <p className="mt-1 text-base text-[var(--text-secondary)]">
              SVG feTurbulence grain + organic parchment deckle corners + .washi-tape.
            </p>
          </div>
          <div className="wood relative flex flex-col justify-between rounded-[12px] p-4">
            <span aria-hidden="true" className="pin absolute -top-2 right-4" />
            <p className="font-heading text-lg font-semibold text-[var(--text-on-wood)]">
              .wood + .pin
            </p>
            <p className="mt-1 text-base text-[var(--text-on-wood)] opacity-90">
              Layered repeating-gradient wood grain with tactile pushpin.
            </p>
          </div>
        </div>
      </div>

      {/* Panel primitives */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Panel accent="washi-tape" torn>
          <h4 className="font-heading text-lg font-semibold">
            Paper Panel (washi tape)
          </h4>
          <p className="mt-2 text-base text-[var(--text-primary)]">
            Body copy uses Nunito at 16px+ for comfortable reading and AA contrast.
          </p>
          <p className="mt-2 font-accent text-xl text-[var(--text-secondary)]">
            “Little notes look warm in Caveat.”
          </p>
        </Panel>

        <Panel accent="pin">
          <h4 className="font-heading text-lg font-semibold">
            Paper Panel (pushpin)
          </h4>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Muted secondary ink stays above 5.4:1 contrast in Day and 6.0:1 in Night.
          </p>
        </Panel>
      </div>

      {/* Wooden Tags */}
      <div className="space-y-2">
        <p className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          Wooden Tag Labels (Hotspots)
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Tag onClick={() => undefined}>Desk & Projects</Tag>
          <Tag onClick={() => undefined}>Bookshelf</Tag>
          <Tag handwritten={false}>Window View</Tag>
        </div>
      </div>

      {/* Pill Chips */}
      <div className="space-y-2">
        <p className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          Pill Chips (Tech & Trait Tags)
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Chip>React 19</Chip>
          <Chip variant="sage">TypeScript</Chip>
          <Chip variant="blush">Empathy</Chip>
          <Chip variant="accent">FastAPI</Chip>
          <Chip handwritten>diary tag</Chip>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-2">
        <p className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          Buttons (Tab to test deep-sage focus ring)
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="wood">Wood</Button>
          <Button size="sm" variant="primary">
            Small
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function DesignPreview() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="watercolor-wash min-h-screen px-4 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="paper flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <p className="font-accent text-2xl text-[var(--text-accent-aa)]">
              Little World of Nitya · Design System
            </p>
            <h1 className="font-heading text-3xl font-bold sm:text-4xl">
              Tokens, Textures & Primitives
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <a
              href="/"
              className="focus-ring inline-flex min-h-[38px] items-center rounded-[var(--radius-soft)] border border-[var(--border-paper)] bg-[var(--bg-surface-alt)] px-4 py-1.5 text-base font-semibold text-[var(--text-primary)] no-underline hover:bg-[var(--bg-elevated)]"
            >
              Back to Home
            </a>
          </div>
        </header>

        {/* Color Tokens */}
        <section aria-labelledby="tokens-heading" className="space-y-6">
          <h2 id="tokens-heading" className="font-heading text-2xl font-bold">
            Color Tokens
          </h2>
          <SwatchGrid title="Day Theme Palette" swatches={DAY_SWATCHES} />
          <SwatchGrid title="Night Theme Palette" swatches={NIGHT_SWATCHES} />
        </section>

        {/* Typography */}
        <section aria-labelledby="type-heading" className="space-y-4">
          <h2 id="type-heading" className="font-heading text-2xl font-bold">
            Typography Scale
          </h2>
          <Panel accent="washi-tape" className="space-y-4">
            <div>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                Fraunces (--font-heading)
              </span>
              <p className="font-heading text-4xl font-bold">
                Warm editorial headings for Nitya’s room
              </p>
              <p className="font-heading text-2xl font-semibold text-[var(--text-secondary)]">
                Section subtitle in Fraunces SemiBold
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                Nunito (--font-body, min 16px)
              </span>
              <p className="text-base">
                Body text in Nunito at 16px meets WCAG AA contrast on both Day
                surfaces (cream 9.52:1, paper 8.71:1) and Night surfaces
                (deep-navy 11.92:1, dusk 8.90:1).
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                Caveat (--font-accent — diary & tags only)
              </span>
              <p className="font-accent text-2xl">
                “CS student who builds useful things, reads too many books, and takes photographs.”
              </p>
            </div>
          </Panel>
        </section>

        {/* Side-by-side Theme Comparison */}
        <section aria-labelledby="primitives-heading" className="space-y-4">
          <h2 id="primitives-heading" className="font-heading text-2xl font-bold">
            Day & Night Theme Primitives
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <ThemePrimitiveShowcase mode="day" />
            <ThemePrimitiveShowcase mode="night" />
          </div>
        </section>
      </div>
    </div>
  );
}
