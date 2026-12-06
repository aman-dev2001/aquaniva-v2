import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { termsSections } from "@/data/legal";
import { heroImages } from "@/data/hero-images";
import { LegalPage } from "@/components/common/LegalPage";


export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).legal;
  return buildMetadata({ locale, path: "/terms", title: t.termsTitle, description: t.termsTitle });
}

export default async function TermsPage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  return (
    <LegalPage
      title={dict.legal.termsTitle}
      crumbs={[{ label: dict.common.home, href: href(locale) }, { label: dict.legal.termsTitle }]}
      note={dict.legal.draftNote}
      updatedLabel={dict.legal.updated}
      images={heroImages.terms}
      sections={termsSections[locale]}
    />
  );
}
