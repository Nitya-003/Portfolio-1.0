import { useCallback, useEffect, useState } from 'react';
import type { ThemeMode } from '../data/types';

const THEME_STORAGE_KEY = 'little-world-of-nitya:theme';

function getInitialTheme(fallback?: ThemeMode): ThemeMode {
  if (typeof window === 'undefined') {
    return fallback ?? 'light';
  }

  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted environments.
  }

  if (fallback) {
    return fallback;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

/**
 * Manages the active color theme, defaulting to prefers-color-scheme,
 * persisting changes in localStorage, and syncing [data-theme] on <html>.
 */
export function useTheme(initialTheme?: ThemeMode) {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    getInitialTheme(initialTheme),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors in restricted environments.
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, setTheme, toggleTheme };
}
