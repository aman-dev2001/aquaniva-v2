import type { Metadata } from "next";
import { heroImages } from "@/data/hero-images";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { species } from "@/data/species";
import { ButtonLink } from "@/components/common/Button";
import { ArrowDown } from "lucide-react";
import { HeroActions, PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { SpeciesCard } from "@/components/species/SpeciesCard";


export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).speciesPage;
  return buildMetadata({ locale, path: "/species", title: t.title, description: t.description, image: "https://images.unsplash.com/photo-1510018572596-e40e2619b412?auto=format&fit=crop&w=1920&q=80" });
}

export default async function SpeciesPage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  const t = dict.speciesPage;
  return (
    <>
      <PageHero
        align="center"
        eyebrow="Freshwater species"
        title={t.title}
        lead={t.lead}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: t.title }]}
        images={heroImages.species}
      >
        <HeroActions>
          <ButtonLink href="#species-list" size="lg">{dict.common.learnMore}<ArrowDown className="size-4 transition-transform group-hover/btn:translate-y-0.5" aria-hidden="true" /></ButtonLink>
          <ButtonLink href="/contact?type=seed" variant="ghost-light" size="lg">{dict.common.enquireNow}</ButtonLink>
        </HeroActions>
      </PageHero>
      <section id="species-list" className="section-y scroll-mt-24 bg-mist">
        <div className="container-x">
          <h2 className="sr-only">{t.title}</h2>
          <ul className="grid gap-6 pb-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {species.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08} className={i % 3 === 1 ? "lg:translate-y-12" : ""}>
                <SpeciesCard index={i} item={s} locale={locale} learnMore={dict.common.learnMore} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
