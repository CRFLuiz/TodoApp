import { useCallback, useEffect } from "react";
import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import { useSystemTheme } from "./useSystemTheme";
import { isDarkMode } from "../utils/colorUtils";
import type { DarkModeOptions } from "../types/user";

const DARKMODE_STORAGE_KEY = "userDarkmode";

/**
 * Hook to manage dark mode toggle with localStorage persistence
 * and system preference detection as fallback
 */
export function useDarkModeToggle() {
  const { user, setUser } = useContext(UserContext);
  const systemTheme = useSystemTheme();

  // Load saved dark mode preference on mount
  useEffect(() => {
    const savedDarkmode = localStorage.getItem(DARKMODE_STORAGE_KEY);
    if (savedDarkmode) {
      try {
        const parsed = JSON.parse(savedDarkmode) as DarkModeOptions;
        if (["system", "auto", "light", "dark"].includes(parsed)) {
          setUser((prevUser) => ({
            ...prevUser,
            darkmode: parsed,
          }));
        }
      } catch {
        // Invalid JSON, ignore
      }
    }
  }, [setUser]);

  // Save dark mode preference when it changes
  useEffect(() => {
    localStorage.setItem(DARKMODE_STORAGE_KEY, JSON.stringify(user.darkmode));
  }, [user.darkmode]);

  const currentIsDark = isDarkMode(user.darkmode, systemTheme, "#ff0000");

  const toggleDarkMode = useCallback(() => {
    const newDarkmode: DarkModeOptions = currentIsDark ? "light" : "dark";
    setUser((prevUser) => ({
      ...prevUser,
      darkmode: newDarkmode,
    }));
  }, [currentIsDark, setUser]);

  return {
    isDark: currentIsDark,
    darkmode: user.darkmode,
    toggleDarkMode,
  };
}
