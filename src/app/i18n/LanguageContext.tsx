import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_LANG, translations, type Dict, type Lang } from "./translations";

const STORAGE_KEY = "everafter-lang";
const KHMER_DIGITS = "០១២៣៤៥៦៧៨៩";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
  /** Formats digits for the active language (Khmer numerals when lang === "km"). */
  n: (value: number | string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readSavedLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "km") return saved;
  } catch {
    /* storage unavailable (private mode / sandboxed iframe) */
  }
  return DEFAULT_LANG;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readSavedLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  // Keep <html lang> + document title in sync (also drives the Khmer CSS rules)
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: translations[lang],
      n: (v) => {
        const s = String(v);
        return lang === "km" ? s.replace(/\d/g, (d) => KHMER_DIGITS[Number(d)]) : s;
      },
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
