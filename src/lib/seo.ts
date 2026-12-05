import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/types";

export const siteUrl = siteConfig.url.replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetaInput {
  locale: Locale;
  /** Locale-less path, e.g. "/products/rohu-fish". */
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}

/** Builds consistent per-page metadata: canonical, hreflang alternates, Open Graph and Twitter cards. */
export function buildMetadata({ locale, path, title, description, image, type = "website", publishedTime }: PageMetaInput): Metadata {
  const url = path;
  const ogImage = image ?? "https://images.unsplash.com/photo-1758656911249-c0f1af7dcaec?auto=format&fit=crop&w=1200&h=630&q=80";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name[locale],
      locale: "en_IN",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

export function organizationJsonLd(locale: Locale) {
  const c = siteConfig.contact;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name[locale],
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    sameAs: Object.values(siteConfig.social),
    ...(siteConfig.publishContactInStructuredData
      ? {
          email: c.email,
          telephone: c.phone,
          address: { "@type": "PostalAddress", streetAddress: c.address.en, addressCountry: "IN" },
        }
      : {}),
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name[locale],
    url: absoluteUrl("/"),
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}
