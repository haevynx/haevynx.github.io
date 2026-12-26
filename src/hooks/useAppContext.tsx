import React, { createContext, useContext, useEffect, useState } from 'react';

export type Locale = 'vi' | 'en';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'haevynx-color-scheme';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredScheme(): ResolvedTheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function syncMetaColorScheme(stored: ResolvedTheme | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored ?? 'light dark';
  }
}

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  theme: ResolvedTheme;
  isSystemTheme: boolean;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem('haevynx-locale');
      return saved === 'en' || saved === 'vi' ? saved : 'vi';
    } catch {
      return 'vi';
    }
  });

  const [storedOverride, setStoredOverride] = useState<ResolvedTheme | null>(readStoredScheme);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme);

  const resolvedTheme: ResolvedTheme = storedOverride ?? systemTheme;

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem('haevynx-locale', locale);
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  useEffect(() => {
    syncMetaColorScheme(storedOverride);
  }, [storedOverride]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null;
        setStoredOverride(next);
      }
    };
    mq.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      mq.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // Two-state toggle per Modern Web Guidance:
  // If target matches OS preference, remove override so it follows system again.
  const toggleTheme = () => {
    const target: ResolvedTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
    const currentSys = getSystemTheme();
    if (target === currentSys) {
      setStoredOverride(null);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
    } else {
      setStoredOverride(target);
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // ignore
      }
    }
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale: setLocaleState,
        toggleLocale: () => setLocaleState((p) => (p === 'vi' ? 'en' : 'vi')),
        theme: resolvedTheme,
        isSystemTheme: storedOverride === null,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
