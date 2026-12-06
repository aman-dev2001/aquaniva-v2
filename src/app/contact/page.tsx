import type { Metadata } from "next";
import { heroImages } from "@/data/hero-images";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { enquiryTypes, type EnquiryType } from "@/lib/validations";
import { buttonClasses } from "@/components/common/Button";
import { siteConfig } from "@/config/site";
import { ArrowDown, Mail, Phone } from "lucide-react";
import { HeroActions, PageHero } from "@/components/common/PageHero";
import { ContactBlock } from "@/components/contact/ContactBlock";

type Props = { searchParams: Promise<{ subject?: string | string[]; type?: string | string[] }> };

export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).contactPage;
  return buildMetadata({ locale, path: "/contact", title: t.title, description: t.description, image: "https://images.unsplash.com/photo-1648039634122-af7c09a9d55e?auto=format&fit=crop&w=1920&q=80" });
}

const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

export default async function ContactPage({ searchParams }: Props) {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  const t = dict.contactPage;
  const sp = await searchParams;
  const subject = first(sp.subject)?.slice(0, 150) ?? "";
  const type = first(sp.type);
  const enquiryType = (enquiryTypes as readonly string[]).includes(type ?? "") ? (type as EnquiryType) : undefined;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: t.title }]}
        images={heroImages.contact}
      >
        <HeroActions>
          <a href="#enquiry" className={buttonClasses("primary", "lg")}>{t.formTitle}<ArrowDown className="size-4" aria-hidden="true" /></a>
          <a href={siteConfig.contact.phoneHref} className={buttonClasses("ghost-light", "lg")}><Phone className="size-4" aria-hidden="true" />{siteConfig.contact.phone}</a>
          <a href={`mailto:${siteConfig.contact.email}`} className={buttonClasses("ghost-light", "lg")}><Mail className="size-4" aria-hidden="true" />{siteConfig.contact.email}</a>
        </HeroActions>
      </PageHero>
      <section id="enquiry" className="section-y scroll-mt-20 bg-mist">
        <div className="container-x">
          <ContactBlock locale={locale} dict={dict} defaultSubject={subject} defaultEnquiryType={enquiryType} headingLevel="h2" />
        </div>
      </section>
    </>
  );
}
