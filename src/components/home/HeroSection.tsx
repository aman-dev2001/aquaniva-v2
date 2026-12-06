import { ArrowRight, Fish, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { stats, statsAreSample } from "@/data/stats";
import { ButtonLink } from "@/components/common/Button";
import { HeroActions, HeroTitle, PageHero } from "@/components/common/PageHero";
import { U } from "@/data/hero-images";

/** Home hero: full-screen Swiper slider of aquaculture photographs with the headline and CTAs on top. */
export function HeroSection({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  const speciesStat = stats.find((s) => s.key === "species");
  const images = [
    { src: U("1758656911249-c0f1af7dcaec"), alt: "Floating fish-farm cages on a calm lake at first light", caption: t.slides[0] },
    { src: U("1583122624875-e5621df595b3"), alt: "A dense shoal of young fish in clear water", caption: t.slides[1] },
    { src: U("1766744489655-328ec3d4f417"), alt: "Circular fish-farm pens seen from above", caption: t.slides[2] },
    { src: U("1607629194620-a9726803827c"), alt: "A farmer holding freshly harvested fish", caption: t.slides[3] },
  ];
  return (
    <PageHero
      eyebrow={t.eyebrow}
      title={<HeroTitle lines={[t.titleStart, t.titleHighlight, t.titleEnd]} highlight={1} />}
      lead={t.text}
      images={images}
      sliderLabels={{ previous: dict.common.previous, next: dict.common.next, slide: t.sliderLabel }}
      aside={
        <div className="ml-auto flex max-w-[19rem] flex-col gap-4">
          {speciesStat && (
            <div className="animate-float rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-md">
              <p className="text-5xl font-extrabold tracking-tight tabular-nums">{speciesStat.value}</p>
              <p className="mt-1 text-sm text-white/80">{t.statLabel}</p>
              {statsAreSample && <p className="mt-2 text-[0.65rem] tracking-[0.16em] text-white/60 uppercase">{t.statsNote}</p>}
            </div>
          )}
          <div className="animate-float flex items-center gap-3 rounded-2xl bg-white/95 p-4 text-navy shadow-lift [animation-delay:-3s]">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sea/10 text-sea"><ShieldCheck className="size-5" aria-hidden="true" /></span>
            <div>
              <p className="text-sm font-bold">{t.badgeTitle}</p>
              <p className="text-xs leading-snug text-slate">{t.badgeText}</p>
            </div>
          </div>
        </div>
      }
    >
      <HeroActions>
        <ButtonLink href="/solutions" size="lg">
          {t.primary}
          <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
        </ButtonLink>
        <ButtonLink href="/species" variant="ghost-light" size="lg">
          <Fish className="size-4" aria-hidden="true" />
          {t.secondary}
        </ButtonLink>
      </HeroActions>
    </PageHero>
  );
}
