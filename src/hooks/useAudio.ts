import { useContext } from 'react';
import { AudioCtx, type AudioContextValue } from '../context/audioContextStore';

/** Accesses ambient music and optional SFX state/controls. */
export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx);
  if (!ctx) {
    throw new Error('useAudio must be used within AudioProvider');
  }
  return ctx;
}
