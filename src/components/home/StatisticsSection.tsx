import { Award, Factory, Fish, Users } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { stats, statsAreSample } from "@/data/stats";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";
import { Reveal } from "@/components/common/Reveal";
import { FloatingFish } from "./FloatingFish";

const icons: Record<string, typeof Award> = { years: Award, species: Fish, production: Factory, customers: Users };

/** Business statistics: one deep-ocean band with wave contours and animated counters. */
export function StatisticsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.achievements;
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-ocean-ink via-ocean to-[#0b8f9a] py-16 text-white sm:py-20">
      <svg aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full text-white/[0.07]" viewBox="0 0 1440 400" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M0 ${60 + i * 60} C240 ${20 + i * 60} 480 ${110 + i * 60} 720 ${60 + i * 60} S1200 ${20 + i * 60} 1440 ${70 + i * 60}`} />
        ))}
      </svg>
      <FloatingFish className="absolute top-8 right-[6%] w-24 opacity-30 max-md:hidden" />
      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-white/75 uppercase">{t.eyebrow}</p>
            <h2 className="mt-3 text-[clamp(1.85rem,1.25rem+2.2vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-white">{t.title}</h2>
          </div>
          <p className="max-w-sm text-white/80 lg:text-right">{t.text}</p>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-white/15 ring-1 ring-white/15 lg:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = icons[s.key] ?? Award;
            return (
              <Reveal key={s.key} delay={i * 0.06} className="flex flex-col bg-ocean-ink/40 p-6 backdrop-blur-sm transition-colors duration-500 hover:bg-ocean-ink/20 sm:p-8">
                <dt className="order-2 mt-2 text-sm font-medium text-white/80 sm:text-base">{s.label[locale]}</dt>
                <dd className="order-1 flex flex-col gap-4 text-[clamp(2rem,1.5rem+2.2vw,3.25rem)] leading-none font-extrabold tracking-tight tabular-nums">
                  <Icon className="size-6 text-white/80" aria-hidden="true" strokeWidth={1.75} />
                  <AnimatedCounter value={s.value} locale={locale} suffix={s.suffix?.[locale]} />
                </dd>
              </Reveal>
            );
          })}
        </dl>
        {statsAreSample && <p className="mt-6 text-xs text-white/75">{t.sampleNote}</p>}
      </div>
    </section>
  );
}
