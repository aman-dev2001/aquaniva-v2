import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { privacySections } from "@/data/legal";
import { heroImages } from "@/data/hero-images";
import { LegalPage } from "@/components/common/LegalPage";


export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).legal;
  return buildMetadata({ locale, path: "/privacy-policy", title: t.privacyTitle, description: t.privacyTitle });
}

export default async function PrivacyPage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  return (
    <LegalPage
      title={dict.legal.privacyTitle}
      crumbs={[{ label: dict.common.home, href: href(locale) }, { label: dict.legal.privacyTitle }]}
      note={dict.legal.draftNote}
      updatedLabel={dict.legal.updated}
      images={heroImages.privacy}
      sections={privacySections[locale]}
    />
  );
}
