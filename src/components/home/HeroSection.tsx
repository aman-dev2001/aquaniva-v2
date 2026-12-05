import { ArrowRight, Fish, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { stats, statsAreSample } from "@/data/stats";
import { ButtonLink } from "@/components/common/Button";
import { HeroBackdrop, ScrollCue } from "@/components/common/HeroBackdrop";
import { FloatingFish } from "./FloatingFish";
import { HeroSlides } from "./HeroSlides";

const U = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1920&q=80`;

/** Full-screen light hero: line-by-line headline and CTAs, with a crossfading photo slider and floating aquatic accents. */
export function HeroSection({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  const speciesStat = stats.find((s) => s.key === "species");
  const slides = [
    { src: U("1758656911249-c0f1af7dcaec"), alt: "Floating fish-farm cages on a calm lake at first light", caption: t.slides[0] ?? "" },
    { src: U("1583122624875-e5621df595b3"), alt: "A dense shoal of young fish in clear water", caption: t.slides[1] ?? "" },
    { src: U("1766744489655-328ec3d4f417"), alt: "Circular fish-farm pens seen from above", caption: t.slides[2] ?? "" },
  ];
  return (
    <section className="relative isolate flex items-center overflow-hidden bg-gradient-to-b from-surface via-mist to-canvas pt-[var(--header-h)] lg:min-h-[100svh]">
      <HeroBackdrop bubbles={false} />

      <div className="container-x grid w-full items-center gap-12 pt-10 pb-20 sm:pt-14 lg:grid-cols-[1.02fr_1fr] lg:gap-16 lg:py-16">
        <div className="max-w-xl">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-[0.8rem] font-semibold text-ocean-ink shadow-soft ring-1 ring-line backdrop-blur">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sea/60" />
              <span className="relative inline-flex size-2 rounded-full bg-sea" />
            </span>
            {t.eyebrow}
          </p>
          <h1 className="mt-6 text-[clamp(2.6rem,1.6rem+4vw,4.75rem)] leading-[1.03] font-extrabold tracking-tight text-navy">
            <span className="line"><span>{t.titleStart}</span></span>
            <span className="line"><span className="text-gradient-ocean [animation-delay:110ms]">{t.titleHighlight}</span></span>
            <span className="line"><span className="[animation-delay:220ms]">{t.titleEnd}</span></span>
          </h1>
          <p className="animate-rise mt-6 text-[clamp(1.05rem,0.98rem+0.3vw,1.2rem)] leading-relaxed text-slate [animation-delay:300ms]">{t.text}</p>
          <div className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap [animation-delay:380ms]">
            <ButtonLink href="/solutions" size="lg">
              {t.primary}
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/species" variant="outline" size="lg" className="bg-white/70">
              <Fish className="size-4" aria-hidden="true" />
              {t.secondary}
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[36rem] lg:max-w-none">
          <div className="animate-rise relative aspect-[5/5.2] overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_7rem] bg-surface shadow-lift ring-4 ring-white sm:aspect-[5/4.4] lg:aspect-[5/5.5] [animation-delay:120ms]">
            <HeroSlides slides={slides} labels={{ previous: dict.common.previous, next: dict.common.next, pause: t.pause, play: t.play, region: t.sliderLabel }} />
          </div>

          <div className="animate-float absolute -bottom-6 left-0 flex max-w-[16.5rem] items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-lift ring-1 ring-line backdrop-blur sm:-left-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sea/10 text-sea"><ShieldCheck className="size-5" aria-hidden="true" /></span>
            <div>
              <p className="text-sm font-bold text-navy">{t.badgeTitle}</p>
              <p className="text-xs leading-snug text-slate">{t.badgeText}</p>
            </div>
          </div>

          {speciesStat && (
            <div className="animate-float absolute top-16 -right-2 rounded-2xl bg-white/95 px-5 py-4 shadow-lift ring-1 ring-line backdrop-blur [animation-delay:-3s] sm:-right-6">
              <p className="text-3xl font-extrabold tracking-tight text-navy tabular-nums">{speciesStat.value}</p>
              <p className="text-xs font-medium text-slate">{t.statLabel}</p>
              {statsAreSample && <p className="mt-1 text-[0.65rem] tracking-wide text-slate/80 uppercase">{t.statsNote}</p>}
            </div>
          )}

          <FloatingFish className="absolute top-[42%] -left-3 w-24 sm:-left-16 sm:w-36" />
          <FloatingFish flip delay={-4} className="absolute -top-8 right-[30%] w-16 opacity-80 max-sm:hidden" />
        </div>
      </div>
      <ScrollCue />
    </section>
  );
}
