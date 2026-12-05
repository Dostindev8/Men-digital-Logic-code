import { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "buen-sabor-xmas";

interface ThemeContextValue {
  christmasOn: boolean;
  toggleChristmas: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readStoredChristmas(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "false") return false;
    return true; // default on
  } catch {
    return true;
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [christmasOn, setChristmasOn] = useState<boolean>(readStoredChristmas);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(christmasOn));
    } catch {
      // storage unavailable – ignore
    }
  }, [christmasOn]);

  const toggleChristmas = useCallback(() => {
    setChristmasOn((prev) => !prev);
  }, []);

  return (
    <ThemeContext.Provider value={{ christmasOn, toggleChristmas }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
