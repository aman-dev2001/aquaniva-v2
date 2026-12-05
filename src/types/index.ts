export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];

/** A string available in every supported language. */
export type Localized = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export interface ImageAsset {
  src: string;
  alt: Localized;
  /** Required for photos whose licence needs attribution (e.g. Wikimedia Commons). */
  credit?: { label: string; href: string };
}

export interface FAQ {
  q: Localized;
  a: Localized;
}

export interface Product {
  slug: string;
  name: Localized;
  category: Localized;
  short: Localized;
  description: Localized;
  highlights: LocalizedList;
  idealFor: Localized;
  image: ImageAsset;
}

export interface Species {
  slug: string;
  name: Localized;
  scientific: string;
  group: Localized;
  short: Localized;
  description: Localized;
  facts: { label: Localized; value: Localized }[];
  image: ImageAsset;
}

export type ProjectCategory = "pond-development" | "hatchery" | "training" | "sustainability";

export interface Project {
  slug: string;
  category: ProjectCategory;
  name: Localized;
  location: Localized;
  year: string;
  short: Localized;
  overview: Localized;
  outcomes: LocalizedList;
  image: ImageAsset;
}

export interface Stat {
  key: string;
  label: Localized;
  /** Number animated by the counter. */
  value: number;
  prefix?: string;
  suffix?: Localized;
}

export interface Service {
  slug: string;
  icon: IconName;
  name: Localized;
  short: Localized;
  overview: Localized;
  benefits: LocalizedList;
  process: { title: Localized; text: Localized }[];
  faqs: FAQ[];
  image: ImageAsset;
}

export interface Article {
  slug: string;
  category: ArticleCategory;
  title: Localized;
  excerpt: Localized;
  body: LocalizedList;
  author: Localized;
  date: string; // ISO yyyy-mm-dd
  readMinutes: number;
  featured?: boolean;
  image: ImageAsset;
}

export type ArticleCategory = "news" | "guides" | "events" | "sustainability";

export interface Guide {
  slug: string;
  icon: IconName;
  category: GuideCategory;
  title: Localized;
  excerpt: Localized;
  sections: { heading: Localized; text: Localized }[];
  /** When true the page shows a "verify against official sources" notice. */
  requiresVerification?: boolean;
  image: ImageAsset;
}

export type GuideCategory = "farming" | "health" | "schemes";

export type GalleryCategory = "farming" | "harvesting" | "hatchery" | "infrastructure" | "events";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  src: string;
  thumb: string;
  width: number;
  height: number;
  alt: Localized;
}

export interface Testimonial {
  id: string;
  /** 1–5. Leave undefined unless the rating is genuine. */
  rating?: number;
  name: Localized;
  location: Localized;
  role: Localized;
  quote: Localized;
  story: Localized;
  image: ImageAsset;
}

export interface TeamMember {
  id: string;
  name: Localized;
  role: Localized;
  intro: Localized;
  image: ImageAsset;
}

export type IconName =
  | "fish"
  | "sprout"
  | "wheat"
  | "waves"
  | "wrench"
  | "graduation"
  | "briefcase"
  | "shield"
  | "leaf"
  | "users"
  | "handshake"
  | "droplets"
  | "book"
  | "landmark"
  | "badge"
  | "trending"
  | "stethoscope"
  | "scale"
  | "heart"
  | "compass"
  | "factory"
  | "flask"
  | "warehouse"
  | "cpu"
  | "dna"
  | "gauge"
  | "egg"
  | "package"
  | "fan";
