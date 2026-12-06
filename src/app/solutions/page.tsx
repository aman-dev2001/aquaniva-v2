import type { Metadata } from "next";
import { heroImages } from "@/data/hero-images";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { services } from "@/data/services";
import { ButtonLink } from "@/components/common/Button";
import { ArrowRight } from "lucide-react";
import { HeroActions, PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";


export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).servicesPage;
  return buildMetadata({ locale, path: "/solutions", title: t.title, description: t.description });
}

export default async function ServicesPage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  const t = dict.servicesPage;
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title={t.title}
        lead={t.lead}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: t.title }]}
        images={heroImages.solutions}
      >
        <HeroActions>
          <ButtonLink href="/contact?type=services" size="lg">{dict.projectsPage.discuss}<ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" /></ButtonLink>
          <ButtonLink href="#solutions-list" variant="ghost-light" size="lg">{dict.common.learnMore}</ButtonLink>
        </HeroActions>
      </PageHero>
      <section id="solutions-list" className="section-y scroll-mt-20">
        <div className="container-x">
          <h2 className="sr-only">{t.title}</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 0.06}>
                <ServiceCard service={s} locale={locale} learnMore={dict.common.learnMore} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
