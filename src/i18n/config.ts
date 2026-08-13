export const locales = ["en", "he"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Text direction for a locale. Hebrew renders right-to-left. */
export function dirOf(locale: Locale): "ltr" | "rtl" {
  return locale === "he" ? "rtl" : "ltr";
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** A string that exists in every supported language. */
export type Localized = Record<Locale, string>;

export const localeNames: Record<Locale, string> = {
  en: "English",
  he: "עברית",
};
