import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { species } from "@/data/species";
import { href } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { Carousel } from "@/components/common/Carousel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SpeciesCard } from "@/components/species/SpeciesCard";

export function SpeciesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.speciesSection;
  return (
    <section className="section-y overflow-hidden bg-mist">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          text={t.text}
          action={
            <ButtonLink href={href(locale, "/species")} variant="outline">
              {t.cta}
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </ButtonLink>
          }
        />
        <div className="mt-10">
          <Carousel
            labels={{ previous: dict.common.previous, next: dict.common.next, region: t.title }}
            itemClassName="w-[78%] sm:w-[44%] lg:w-[31.5%]"
            items={species.map((s) => ({ key: s.slug, node: <SpeciesCard item={s} locale={locale} learnMore={dict.common.learnMore} /> }))}
          />
        </div>
      </div>
    </section>
  );
}
