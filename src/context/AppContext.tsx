'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';
import { Locale, UI_STRINGS } from '@/lib/translations';

type Theme = 'light' | 'dark' | 'system';

interface AppContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: typeof UI_STRINGS['en'];
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
}

const LOCALE_STORAGE_KEY = 'khmertools_locale_v2';
const THEME_STORAGE_KEY = 'khmertools_theme';

function isLocale(value: string | null): value is Locale {
  return value === 'en' || value === 'km';
}

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system';
}

/**
 * Minimal external store backed by localStorage, consumed via useSyncExternalStore.
 * The server snapshot falls back to a constant so SSR output stays stable and
 * hydration never mismatches: the saved value is applied right after hydration.
 */
function createPersistentStore<T extends string>(
  key: string,
  fallback: T,
  isValid: (value: string | null) => value is T,
  resolveDefault?: () => T
) {
  const listeners = new Set<() => void>();

  const getSnapshot = (): T => {
    if (typeof window === 'undefined') return fallback;
    const stored = window.localStorage.getItem(key);
    if (isValid(stored)) return stored;
    return resolveDefault ? resolveDefault() : fallback;
  };

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot,
    getServerSnapshot: (): T => fallback,
    set(value: T) {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, value);
      }
      listeners.forEach((listener) => listener());
    },
  };
}

const localeStore = createPersistentStore<Locale>(LOCALE_STORAGE_KEY, 'km', isLocale);

const themeStore = createPersistentStore<Theme>(
  THEME_STORAGE_KEY,
  'light',
  isTheme,
  () => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
);

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else if (theme === 'light') {
    root.classList.remove('dark');
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    localeStore.subscribe,
    localeStore.getSnapshot,
    localeStore.getServerSnapshot
  );
  const theme = useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getSnapshot,
    themeStore.getServerSnapshot
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Keep the document language attribute in sync with the active locale.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Keep the root element's theme class in sync with the active theme.
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setLocale = useCallback((newLocale: Locale) => {
    localeStore.set(newLocale);
  }, []);

  const toggleLocale = useCallback(() => {
    localeStore.set(locale === 'km' ? 'en' : 'km');
  }, [locale]);

  const setTheme = useCallback((newTheme: Theme) => {
    themeStore.set(newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    themeStore.set(theme === 'dark' ? 'light' : 'dark');
  }, [theme]);

  // Keyboard shortcut for search (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const t = UI_STRINGS[locale];

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t,
        theme,
        setTheme,
        toggleTheme,
        isSearchOpen,
        setIsSearchOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
