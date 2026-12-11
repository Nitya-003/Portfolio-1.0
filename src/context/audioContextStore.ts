import { createContext } from 'react';

export interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  trackAvailable: boolean;
  togglePlay: () => void;
  toggleMute: () => void;
  setVolume: (next: number) => void;
  triggerClickSfx: () => void;
  triggerPageTurnSfx: () => void;
}

export const AudioCtx = createContext<AudioContextValue | null>(null);
