"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type ThemeMode = "light" | "dark";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "netgit-theme";
const THEME_EVENT = "netgit-theme-change";

/**
 * Strictly defaults to Light Mode on initial load.
 * System dark-mode preferences are ignored unless the user explicitly toggles Dark Mode.
 */
function parseThemeMode(raw: string | null): ThemeMode {
  return raw === "dark" ? "dark" : "light";
}

function getStoredModeSnapshot(): ThemeMode {
  if (typeof window === "undefined") return "light";
  try {
    return parseThemeMode(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return "light";
  }
}

function subscribeThemeStore(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) callback();
  };
  const onCustom = () => callback();

  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, onCustom);

  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, onCustom);
  };
}

interface ThemeContextValue {
  mode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setMode: (nextMode: ThemeMode) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mode = useSyncExternalStore(
    subscribeThemeStore,
    getStoredModeSnapshot,
    () => "light" as ThemeMode
  );

  const resolvedTheme: ResolvedTheme = mode === "dark" ? "dark" : "light";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", resolvedTheme === "dark");
    root.dataset.themeMode = mode;
  }, [mode, resolvedTheme]);

  const setMode = useCallback((nextMode: ThemeMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage access errors in private browsing
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleMode = useCallback(() => {
    const current = getStoredModeSnapshot();
    setMode(current === "dark" ? "light" : "dark");
  }, [setMode]);

  const value = useMemo(
    () => ({ mode, resolvedTheme, setMode, toggleMode }),
    [mode, resolvedTheme, setMode, toggleMode]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeMode() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeMode must be used within a ThemeProvider");
  }
  return ctx;
}
