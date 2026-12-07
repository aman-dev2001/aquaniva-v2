import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { services } from "@/data/services";
import { href } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";

/** Aquaculture solutions: split header (title | text + CTA) above an even 3-column card grid — no empty column. */
export function ServicesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.servicesSection;
  return (
    <section className="section-y relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-10 -left-40 size-[30rem] rounded-full bg-emerald/[0.07] blur-3xl" />
      <div aria-hidden="true" className="absolute -right-40 bottom-0 size-[26rem] rounded-full bg-sky/[0.08] blur-3xl" />
      <div className="container-x relative">
        <Reveal className="grid gap-6 border-b border-line pb-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4"><span aria-hidden="true" className="h-px w-8 bg-current" />{t.eyebrow}</p>
            <h2 className="text-[clamp(1.85rem,1.25rem+2.2vw,2.85rem)] leading-[1.12] font-bold tracking-tight text-navy">{t.title}</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-slate">{t.text}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <ButtonLink href={href(locale, "/solutions")}>
                {t.cta}
                <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
              </ButtonLink>
              <div aria-hidden="true" className="hidden w-28 grid-cols-3 gap-1.5 sm:grid">
                {["from-ocean to-aqua", "from-aqua to-emerald", "from-sky to-ocean"].map((g) => <span key={g} className={`h-1.5 rounded-full bg-gradient-to-r ${g}`} />)}
              </div>
            </div>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08}>
              <ServiceCard service={s} locale={locale} learnMore={dict.common.learnMore} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
