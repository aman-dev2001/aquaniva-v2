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
    <section className="section-y relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-1/4 -left-40 size-[30rem] rounded-full bg-emerald/[0.07] blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} />
            <ButtonLink href={href(locale, "/solutions")} className="mt-8">
              {t.cta}
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </ButtonLink>
            <div aria-hidden="true" className="mt-10 hidden grid-cols-3 gap-2 lg:grid">
              {["from-ocean to-aqua", "from-aqua to-emerald", "from-sky to-ocean"].map((g) => <span key={g} className={`h-1.5 rounded-full bg-gradient-to-r ${g}`} />)}
            </div>
          </div>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 0.08} className={i % 2 === 1 ? "sm:translate-y-10" : ""}>
              <ServiceCard service={s} locale={locale} learnMore={dict.common.learnMore} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
