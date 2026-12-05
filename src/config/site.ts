import type { Localized } from "@/types";

/**
 * ORGANISATION SETTINGS — edit this file to rebrand the website.
 * Every value below is a PLACEHOLDER. Replace it with verified organisation
 * details before going live. Nothing here is used in structured data unless set.
 */
export const siteConfig = {
  name: { en: "AquaNiva Fisheries" } satisfies Localized,
  shortName: "AquaNiva",
  legalName: "AquaNiva Fisheries (placeholder name)",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: {
    en: "Sustainable aquaculture, seed, feed & farmer guidance",
  } satisfies Localized,
  contact: {
    phone: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    whatsapp: "910000000000", // digits only, country code first
    email: "info@example.com",
    address: {
      en: "Office address placeholder, City, State, India",
    } satisfies Localized,
    shortLocation: { en: "City, State, India" } satisfies Localized,
    hours: {
      en: "Monday – Saturday, 9:30 AM – 6:00 PM",
    } satisfies Localized,
    /** Paste a Google Maps "Embed a map" src URL here. Leave null to show a placeholder. */
    mapEmbedUrl: null as string | null,
  },
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
  },
  /** Set to true only when the details above have been verified, to emit them in JSON-LD. */
  publishContactInStructuredData: false,
} as const;

export type SocialKey = keyof typeof siteConfig.social;
