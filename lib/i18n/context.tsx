"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionaries, type Locale, type Dictionary } from "./dictionaries";

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dictionary;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "poe2ct_locale";

// Server always renders "fr" (see <html lang="fr"> in layout.tsx); we detect
// the visitor's real preference only after mount, to keep hydration output
// identical between server and client on first paint.
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      const detected: Locale =
        stored === "fr" || stored === "en"
          ? stored
          : navigator.language?.toLowerCase().startsWith("fr")
            ? "fr"
            : "en";
      // One-time post-mount locale detection: localStorage/navigator.language
      // aren't available during SSR, so this can't be a lazy useState
      // initializer without risking a hydration mismatch.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocaleState(detected);
    } catch {
      // localStorage unavailable (private mode, etc.) -- default stays "fr".
    }
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignore
    }
  };

  const value = useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t: dictionaries[locale] }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
