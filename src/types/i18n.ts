export type LanguageCode = "pt" | "en" | "es" | "fr";

export interface TranslationEntry {
  pt: string;
  en: string;
  es: string;
  fr: string;
}

export type TranslationMap = Record<string, TranslationEntry>;

export const languageLabels: Record<LanguageCode, string> = {
  pt: "Portugues",
  en: "English",
  es: "Espanol",
  fr: "Francais",
};
