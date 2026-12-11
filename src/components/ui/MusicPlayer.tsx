import { useEffect, useRef, useState } from 'react';
import { useAudio } from '../../hooks';
import { Button } from './Button';

/**
 * Small music-note button that opens a mini wooden audio control popover
 * (Play/Pause, Volume slider, Mute for ambient track + optional SFX).
 */
export function MusicPlayer() {
  const {
    isPlaying,
    isMuted,
    volume,
    trackAvailable,
    togglePlay,
    toggleMute,
    setVolume,
  } = useAudio();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <Button
        ref={triggerRef}
        variant="secondary"
        size="sm"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="music-player-popover"
        aria-haspopup="true"
        aria-label="Open ambient music and sound controls"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
        <span className="hidden sm:inline">
          {isPlaying && !isMuted ? 'Playing' : 'Music'}
        </span>
      </Button>

      {open ? (
        <div
          id="music-player-popover"
          role="region"
          aria-label="Ambient music and sound effects"
          className="wood absolute top-full right-0 z-40 mt-2 w-72 rounded-[16px] border border-[var(--border-paper)] p-4 text-[var(--text-on-wood)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2.5">
            <p className="font-heading text-base font-bold text-[var(--text-on-wood)]">
              Room Audio
            </p>
            <span className="font-accent text-lg leading-none opacity-90">
              {isMuted ? 'Muted' : isPlaying ? 'Playing' : 'Ready'}
            </span>
          </div>

          <div className="mt-3 space-y-3">
            {/* Play/Pause & Mute controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                disabled={!trackAvailable}
                className="focus-ring inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-white/20 bg-black/20 px-3 py-1.5 text-sm font-bold text-[var(--text-on-wood)] transition-colors hover:bg-black/30 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span aria-hidden="true">{isPlaying ? '⏸' : '▶'}</span>
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-pressed={!isMuted}
                className="focus-ring inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-white/20 bg-black/20 px-3 py-1.5 text-sm font-bold text-[var(--text-on-wood)] transition-colors hover:bg-black/30"
              >
                <span aria-hidden="true">{isMuted ? '🔇' : '🔊'}</span>
                <span>{isMuted ? 'Unmute' : 'Mute'}</span>
              </button>
            </div>

            {/* Volume slider */}
            <label className="block space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold opacity-90">
                <span>Volume</span>
                <span>{isMuted ? '0%' : `${Math.round(volume * 100)}%`}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Music and sound effects volume"
                className="focus-ring h-2 w-full cursor-pointer accent-[var(--color-sun)]"
              />
            </label>

            <p className="text-xs leading-snug opacity-85">
              {trackAvailable
                ? 'Ambient loop & subtle click/page sounds share the mute toggle.'
                : 'Add /public/audio/ambient.mp3 for the music loop. Unmute above for subtle click & page sounds.'}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
