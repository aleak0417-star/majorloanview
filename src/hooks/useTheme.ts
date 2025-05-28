// src/hooks/useTheme.ts
"use client";

import { useState, useEffect, useCallback } from 'react';

type Theme = 'light' | 'dark';

export function useTheme(defaultTheme: Theme = 'light') {
  // Initialize theme to defaultTheme on both server and client for the first render pass.
  // This ensures that the server render and the initial client render (before useEffect) use the same theme state.
  const [theme, setTheme] = useState<Theme>(defaultTheme);

  useEffect(() => {
    // This effect runs only on the client-side after the component has mounted.

    // 1. Determine the actual desired client-side theme.
    let desiredClientTheme = defaultTheme;
    const storedTheme = window.localStorage.getItem('loanview-theme') as Theme | null;

    if (storedTheme && (storedTheme === 'light' || storedTheme === 'dark')) {
      desiredClientTheme = storedTheme;
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      desiredClientTheme = prefersDark ? 'dark' : 'light';
    }

    // 2. If the determined client theme is different from the current state 
    //    (which was `defaultTheme` on the initial client render), update the state.
    //    This will trigger a re-render with the correct client-side theme.
    if (theme !== desiredClientTheme) {
      setTheme(desiredClientTheme);
      // When setTheme is called, this effect will run again with the new `desiredClientTheme`.
      // In that subsequent run, `theme` will equal `desiredClientTheme`,
      // and the logic below will apply classes/localStorage for the correct theme.
      // We return early here to avoid applying classes/localStorage with the "old" (defaultTheme)
      // value before the state update to desiredClientTheme has propagated through a re-render.
      return; 
    }

    // 3. Apply the current (now correctly reconciled) theme to the document and update localStorage.
    //    This part runs when `theme` is stable (matches `desiredClientTheme` or was set by `toggleTheme`).
    const root = window.document.documentElement;
    // Ensure correct class removal: if current theme is 'light', remove 'dark', and vice-versa.
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
    localStorage.setItem('loanview-theme', theme);

  // `defaultTheme` is stable and its inclusion is for completeness if it were dynamic.
  // `theme` is the main state that drives updates to DOM classes and localStorage.
  }, [theme, defaultTheme]);


  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, toggleTheme, setTheme };
}
