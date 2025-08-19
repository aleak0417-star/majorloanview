// src/hooks/useTheme.ts
"use client";

import { useState, useEffect, useCallback } from 'react';

type Theme = 'light' | 'dark';

// This custom hook now manages the theme state and applies it to the document.
// It is designed to be called once in a top-level client component (e.g., ClientLayout).
export function useTheme(defaultTheme: Theme = 'light') {
  const [theme, setTheme] = useState<Theme>(defaultTheme);

  // This effect runs only on the client to determine the initial theme from localStorage or system preference.
  useEffect(() => {
    let initialTheme: Theme;
    const storedTheme = window.localStorage.getItem('loanview-theme') as Theme | null;

    if (storedTheme && ['light', 'dark'].includes(storedTheme)) {
      initialTheme = storedTheme;
    } else {
      initialTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    
    setTheme(initialTheme);
  }, []);

  // This effect runs whenever the theme state changes to update the DOM and localStorage.
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('loanview-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, toggleTheme, setTheme };
}
