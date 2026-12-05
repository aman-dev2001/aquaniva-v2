import type { Dictionary } from "@/i18n/dictionaries/en";

export interface NavItem {
  label: string;
  href: string;
}

/** Main navigation — intentionally short, no dropdowns. Contact is the header CTA; Gallery lives in the footer. */
export function getNavigation(dict: Dictionary): NavItem[] {
  return [
    { label: dict.nav.home, href: "/" },
    { label: dict.nav.about, href: "/about" },
    { label: dict.nav.solutions, href: "/solutions" },
    { label: dict.nav.species, href: "/species" },
    { label: dict.nav.projects, href: "/projects" },
  ];
}
