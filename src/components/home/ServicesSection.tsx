import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { services } from "@/data/services";
import { href } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";

export function ServicesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.servicesSection;
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} align="center" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 0.07}>
              <ServiceCard service={s} locale={locale} learnMore={dict.common.learnMore} index={i} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <ButtonLink href={href(locale, "/solutions")} variant="outline">
            {t.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
