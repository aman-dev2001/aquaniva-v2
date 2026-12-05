import type { Locale, Localized, LocalizedList } from "@/types";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Pick the string for the active locale. */
export function tr(value: Localized, locale: Locale): string {
  return value[locale];
}

export function trList(value: LocalizedList, locale: Locale): string[] {
  return value[locale];
}

/** Build an internal path. The site is English-only, so the locale argument is ignored. */
export function href(locale: Locale, path = "/"): string {
  void locale;
  return path.startsWith("/") ? path : `/${path}`;
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function whatsappLink(number: string, message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}
