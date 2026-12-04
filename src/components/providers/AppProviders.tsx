'use client';

import React, { createContext, useContext, useSyncExternalStore } from 'react';
import { ThemeProvider } from 'next-themes';
import { MotionConfig } from 'framer-motion';
import { DICTIONARIES, type Dictionary } from '@/lib/i18n/dictionaries';
import type { Locale } from '@/types/portfolio';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: DICTIONARIES.en,
});

const STORAGE_KEY = 'portfolio_locale';
const LOCALE_EVENT = 'portfolio-locale-change';

function subscribeLocale(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'am' || saved === 'om') {
      return saved;
    }
  } catch {
    // Ignore restricted storage access
  }
  return 'en';
}

function getLocaleServerSnapshot(): Locale {
  return 'en';
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot
  );

  const setLocale = (next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(LOCALE_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <LocaleContext.Provider
          value={{
            locale,
            setLocale,
            t: DICTIONARIES[locale],
          }}
        >
          {children}
        </LocaleContext.Provider>
      </MotionConfig>
    </ThemeProvider>
  );
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
