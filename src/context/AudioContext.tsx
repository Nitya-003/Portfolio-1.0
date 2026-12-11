import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { playPageTurn, playSoftClick } from '../utils/soundEffects';
import { AudioCtx } from './audioContextStore';

const VOLUME_KEY = 'little-world-of-nitya:audio-volume';
const MUTED_KEY = 'little-world-of-nitya:audio-muted';

function readStoredVolume(): number {
  if (typeof window === 'undefined') return 0.45;
  try {
    const raw = window.localStorage.getItem(VOLUME_KEY);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors.
  }
  return 0.45;
}

function readStoredMuted(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(MUTED_KEY);
    if (raw === 'false') return false;
    if (raw === 'true') return true;
  } catch {
    // Ignore storage read errors.
  }
  return true;
}

export function AudioProvider({ children }: { children: ReactNode }) {
  // Always OFF on initial load — never autoplay
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => readStoredMuted());
  const [volume, setVolumeState] = useState<number>(() => readStoredVolume());
  const [trackAvailable, setTrackAvailable] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  // Probe /audio/ambient.mp3 safely (checking audio/* content-type to avoid SPA HTML fallback)
  useEffect(() => {
    const controller = new AbortController();

    fetch('/audio/ambient.mp3', { method: 'HEAD', signal: controller.signal })
      .then((res) => {
        const ct = res.headers.get('content-type') ?? '';
        setTrackAvailable(res.ok && ct.toLowerCase().includes('audio/'));
      })
      .catch(() => {
        setTrackAvailable(false);
      });

    return () => {
      controller.abort();
    };
  }, []);

  // Persist user preferences in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(VOLUME_KEY, String(volume));
      window.localStorage.setItem(MUTED_KEY, String(isMuted));
    } catch {
      // Ignore storage write errors.
    }
  }, [isMuted, volume]);

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeToVolume = useCallback(
    (audio: HTMLAudioElement, target: number, onComplete?: () => void) => {
      clearFade();
      const steps = 12;
      const start = audio.volume;
      const delta = (target - start) / steps;
      let step = 0;

      fadeTimerRef.current = window.setInterval(() => {
        step += 1;
        const next = Math.max(0, Math.min(1, start + delta * step));
        audio.volume = next;
        if (step >= steps) {
          audio.volume = Math.max(0, Math.min(1, target));
          clearFade();
          onComplete?.();
        }
      }, 32);
    },
    [clearFade],
  );

  // Create lazy Audio element only when track is available
  useEffect(() => {
    if (!trackAvailable) return;
    const audio = new Audio('/audio/ambient.mp3');
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0;
    audio.addEventListener('error', () => {
      setTrackAvailable(false);
      setIsPlaying(false);
    });
    audioRef.current = audio;

    return () => {
      clearFade();
      audio.pause();
      audioRef.current = null;
    };
  }, [clearFade, trackAvailable]);

  // Keep playing audio volume synced smoothly when volume or mute changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isPlaying) return;
    const target = isMuted ? 0 : volume;
    fadeToVolume(audio, target);
  }, [fadeToVolume, isMuted, isPlaying, volume]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!trackAvailable || !audio) return;

    if (isPlaying) {
      fadeToVolume(audio, 0, () => {
        audio.pause();
      });
      setIsPlaying(false);
      return;
    }

    // Playing automatically unmutes if currently muted
    const targetVol = volume;
    if (isMuted) {
      setIsMuted(false);
    }
    audio.volume = 0;
    void audio
      .play()
      .then(() => {
        setIsPlaying(true);
        fadeToVolume(audio, targetVol);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [fadeToVolume, isMuted, isPlaying, trackAvailable, volume]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(1, next));
    setVolumeState(clamped);
    if (clamped > 0) {
      setIsMuted(false);
    }
  }, []);

  const triggerClickSfx = useCallback(() => {
    if (!isMuted) {
      playSoftClick(volume);
    }
  }, [isMuted, volume]);

  const triggerPageTurnSfx = useCallback(() => {
    if (!isMuted) {
      playPageTurn(volume);
    }
  }, [isMuted, volume]);

  const value = useMemo(
    () => ({
      isPlaying,
      isMuted,
      volume,
      trackAvailable,
      togglePlay,
      toggleMute,
      setVolume,
      triggerClickSfx,
      triggerPageTurnSfx,
    }),
    [
      isMuted,
      isPlaying,
      setVolume,
      toggleMute,
      togglePlay,
      trackAvailable,
      triggerClickSfx,
      triggerPageTurnSfx,
      volume,
    ],
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}
