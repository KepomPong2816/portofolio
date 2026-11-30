"use client";
import { createContext, useContext, useCallback, useEffect, useSyncExternalStore } from "react";
import en from "./locales/en";
import id from "./locales/id";
import type { Translations } from "./locales/en";

export type Locale = "en" | "id";

const dictionaries: Record<Locale, Translations> = { en, id };
const STORAGE_KEY = "portfolio-lang";
const LANG_CHANGE_EVENT = "portfolio-lang-change";

interface LanguageContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  t: id,
  setLocale: () => {},
});

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
  };
}

function getSnapshot(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
  return saved && dictionaries[saved] ? saved : "id";
}

function getServerSnapshot(): Locale {
  return "id";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((newLocale: Locale) => {
    localStorage.setItem(STORAGE_KEY, newLocale);
    document.documentElement.lang = newLocale;
    window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
  }, []);

  const t = dictionaries[locale];

  return (
    <LanguageContext.Provider value={{ locale, t, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
