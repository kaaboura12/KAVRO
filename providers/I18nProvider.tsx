"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { DICTIONARIES, type Locale, type UiDictionary } from "@/data/i18n";

const STORAGE_KEY = "kavro_locale_v1";
const localeListeners = new Set<() => void>();

function subscribeToLocale(listener: () => void): () => void {
  localeListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    localeListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "fr" || stored === "ar") {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }
  return "en";
}

function getServerLocaleSnapshot(): Locale {
  return "en";
}

interface I18nContextValue {
  locale: Locale;
  dict: UiDictionary;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );

  useEffect(() => {
    const dict = DICTIONARIES[locale];
    document.documentElement.lang = locale;
    document.documentElement.dir = dict.dir;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    for (const listener of localeListeners) {
      listener();
    }
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dict: DICTIONARIES[locale],
      setLocale,
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
