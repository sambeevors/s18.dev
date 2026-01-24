"use client";

import { useCallback, useEffect, useState } from "react";

export type Theme = "default" | "crt" | "amber" | "pink" | "light";

const THEME_STORAGE_KEY = "s18-theme";

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>("default");
  const [mounted, setMounted] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
    if (stored && ["default", "crt", "amber", "pink", "light"].includes(stored)) {
      setThemeState(stored);
    }
  }, []);

  // Apply theme class to html element
  useEffect(() => {
    if (!mounted) return;

    const html = document.documentElement;
    html.classList.remove("theme-crt", "theme-amber", "theme-pink", "theme-light");

    if (theme !== "default") {
      html.classList.add(`theme-${theme}`);
    }

    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme, mounted]);

  const setTheme = useCallback((newTheme: string) => {
    if (["default", "crt", "amber", "pink", "light"].includes(newTheme)) {
      setThemeState(newTheme as Theme);
    }
  }, []);

  return { theme, setTheme, mounted };
}
