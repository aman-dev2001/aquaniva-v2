import "server-only";
import en from "@/i18n/dictionaries/en";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/types";

/** Returns the site copy. English only; the parameter is kept so components stay uniform. */
export function getDictionary(locale: Locale = "en"): Dictionary {
  void locale;
  return en;
}

export type { Dictionary };
