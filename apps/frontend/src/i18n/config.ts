export const locales = ["en", "bg"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "locale";

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  bg: "Български",
};

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}
