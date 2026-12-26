import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import zhTW from "./locales/zh-TW.json";
import en from "./locales/en.json";
import ja from "./locales/ja.json";
import type { LanguageCode } from "./site";

export type Content = typeof zhTW;

const resources: Record<LanguageCode, Content> = {
  "zh-TW": zhTW,
  en: en as Content,
  ja: ja as Content,
};

const STORAGE_KEY = "site-lang";

function normalizeLanguage(value: string | null | undefined): LanguageCode {
  if (!value) return "zh-TW";
  const lower = value.toLowerCase();
  if (lower.startsWith("ja")) return "ja";
  if (lower.startsWith("en")) return "en";
  return "zh-TW";
}

function readStoredLanguage(): LanguageCode {
  try {
    return normalizeLanguage(localStorage.getItem(STORAGE_KEY));
  } catch {
    return "zh-TW";
  }
}

type LanguageContextValue = {
  language: LanguageCode;
  content: Content;
  setLanguage: (code: LanguageCode) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() =>
    typeof window === "undefined" ? "zh-TW" : readStoredLanguage(),
  );

  const value = useMemo<LanguageContextValue>(() => {
    const content = resources[language];
    return {
      language,
      content,
      setLanguage: (code) => {
        setLanguageState(code);
        try {
          localStorage.setItem(STORAGE_KEY, code);
        } catch {
          /* ignore quota / private mode */
        }
        document.documentElement.lang = contentMetaLang(code);
      },
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

function contentMetaLang(code: LanguageCode) {
  return resources[code].meta.htmlLang;
}

export function useContent() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useContent must be used within LanguageProvider");
  return ctx.content;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return {
    current: ctx.language,
    setLanguage: ctx.setLanguage,
  };
}
