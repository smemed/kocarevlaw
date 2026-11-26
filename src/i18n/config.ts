/**
 * Multilingual configuration.
 * To add another EU language (e.g. 'fr' or 'de'):
 * 1. Add the code to LOCALES below.
 * 2. Add metadata to LOCALE_META.
 * 3. Create src/i18n/locales/<lang>.json and register it in src/i18n/dictionaries.ts.
 */

export const LOCALES = ["en", "mk"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<
  Locale,
  {
    code: string;
    label: string;
    nativeName: string;
    htmlLang: string;
    ogLocale: string;
  }
> = {
  en: {
    code: "EN",
    label: "English",
    nativeName: "English",
    htmlLang: "en",
    ogLocale: "en_US",
  },
  mk: {
    code: "MK",
    label: "Macedonian",
    nativeName: "Македонски",
    htmlLang: "mk",
    ogLocale: "mk_MK",
  },
};

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
