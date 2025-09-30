import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { LanguageCode, TranslationMap, languageLabels } from "@/types/i18n";
import { baseTranslations } from "@/i18n/dictionary";
import { extraTranslations } from "@/i18n/extra";

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  availableLanguages: Array<{ code: LanguageCode; label: string }>;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = "app.language";

const translations: TranslationMap = { ...baseTranslations, ...extraTranslations };

const replaceParams = (template: string, params?: Record<string, string | number>) => {
  if (!params) return template;
  return Object.entries(params).reduce((acc, [token, value]) => acc.replace(new RegExp(`{${token}}`, "g"), String(value)), template);
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, updateProfile } = useAuth();
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const stored = (typeof window !== "undefined" ? localStorage.getItem(LANGUAGE_STORAGE_KEY) : null) as LanguageCode | null;
    if (stored === "en" || stored === "es" || stored === "fr" || stored === "pt") {
      return stored;
    }
    return "pt";
  });

  useEffect(() => {
    if (user?.language && user.language !== language) {
      setLanguageState(user.language);
    }
  }, [user?.language]);

  const persistLanguage = (lang: LanguageCode) => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {}
  };

  const handleSetLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    persistLanguage(lang);
    if (user && user.language !== lang) {
      updateProfile({ language: lang }).catch((error) => {
        console.error("language: failed to persist selection", error);
      });
    }
  };

  const t = useMemo(
    () =>
      (key: string, params?: Record<string, string | number>) => {
        const entry = translations[key];
        if (!entry) {
          if (language === "pt") return replaceParams(key, params);
          return replaceParams(key, params);
        }
        const translated = entry[language] ?? entry.pt ?? key;
        return replaceParams(translated, params);
      },
    [language]
  );

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage: handleSetLanguage,
    t,
    availableLanguages: [
      { code: "pt", label: languageLabels.pt },
      { code: "en", label: languageLabels.en },
      { code: "es", label: languageLabels.es },
      { code: "fr", label: languageLabels.fr },
    ],
  }), [language, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};

export const useTranslation = () => {
  const { t, language } = useLanguage();
  return { t, language };
};

export const addTranslations = (entries: TranslationMap) => {
  Object.assign(translations, entries);
};
