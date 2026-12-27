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
import { patentCountVars } from "./data/patents";
import type { LanguageCode } from "./site";

type Primitive = string | number | boolean | null;

type Widen<T> = T extends Primitive
  ? T extends string
    ? string
    : T extends number
      ? number
      : T extends boolean
        ? boolean
        : T
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

export type Content = Widen<typeof zhTW>;

function asContent(locale: Content): Content {
  return locale;
}

const resources: Record<LanguageCode, Content> = {
  "zh-TW": asContent(zhTW),
  en: asContent(en),
  ja: asContent(ja),
};

const STORAGE_KEY = "site-lang";

function fillDeep(value: unknown, vars: Record<string, string>): unknown {
  if (typeof value === "string") {
    return value.replace(/\{([a-zA-Z]+)\}/g, (match, key: string) => {
      return vars[key] ?? match;
    });
  }
  if (Array.isArray(value)) {
    return value.map((item) => fillDeep(item, vars));
  }
  if (value && typeof value === "object") {
    const result: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value)) {
      result[key] = fillDeep(nested, vars);
    }
    return result;
  }
  return value;
}

function withPatentCounts(content: Content): Content {
  return fillDeep(content, patentCountVars()) as Content;
}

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
    const content = withPatentCounts(resources[language]);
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
