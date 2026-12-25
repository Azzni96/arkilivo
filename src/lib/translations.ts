import en, { type Translations } from "@/locales/en";
import fi from "@/locales/fi";
import ar from "@/locales/ar";

import { getLanguage, type Language } from "./language";

const translations: Record<Language, Translations> = {
  en,
  fi,
  ar,
};

export async function getTranslations() {
  const language = await getLanguage();

  return translations[language];
}