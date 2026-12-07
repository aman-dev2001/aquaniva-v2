import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { species } from "@/data/species";
import { href } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { Carousel } from "@/components/common/Carousel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SpeciesCard } from "@/components/species/SpeciesCard";
import { FloatingFish } from "./FloatingFish";

export function SpeciesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.speciesSection;
  return (
    <section className="section-y bg-deep-grad relative isolate overflow-hidden text-white">
      <FloatingFish className="absolute top-16 right-[8%] -z-10 w-28 opacity-25 max-md:hidden" />
      <svg aria-hidden="true" className="absolute -bottom-10 -left-16 -z-10 h-80 w-80 text-aqua/10" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
        {[90, 72, 54, 36, 18].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
      </svg>
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          text={t.text}
          tone="light"
          action={
            <ButtonLink href={href(locale, "/species")} variant="ghost-light">
              {t.cta}
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </ButtonLink>
          }
        />
        <div className="mt-10">
          <Carousel
            labels={{ previous: dict.common.previous, next: dict.common.next, region: t.title }}
            tone="dark"
            perView={{ base: 1.12, sm: 2.1, lg: 3 }}
            items={species.map((s, i) => ({ key: s.slug, node: <SpeciesCard item={s} index={i} locale={locale} learnMore={dict.common.learnMore} /> }))}
          />
        </div>
      </div>
    </section>
  );
}
