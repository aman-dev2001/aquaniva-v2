import Image from "next/image";
import { ArrowRight, CheckCircle2, Target } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { stats } from "@/data/stats";
import { href } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { Parallax } from "@/components/common/Parallax";

export function AboutSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.about;
  const years = stats.find((s) => s.key === "years");
  const fmt = new Intl.NumberFormat("en-IN");
  return (
    <section id="about" className="section-y overflow-hidden">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Left: image composition */}
        <Reveal className="relative order-2 pb-10 lg:order-1">
          <div aria-hidden="true" className="absolute -top-6 -left-6 h-2/3 w-2/3 rounded-[2.5rem] bg-gradient-to-br from-aqua/30 via-sky/20 to-emerald/25" />
          <Parallax className="aspect-[6/7] w-[86%] rounded-[2rem] bg-mist shadow-lift" distance={70}>
            <Image src="https://images.unsplash.com/photo-1654346713091-dfe735b64017?auto=format&fit=crop&w=1920&q=80" alt="Freshwater pond surrounded by tall grass" fill sizes="(min-width: 1024px) 42vw, 86vw" quality={70} className="object-cover" />
          </Parallax>
          <div className="absolute right-0 bottom-0 aspect-square w-[44%] overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-mist shadow-lift">
            <Image src="https://images.unsplash.com/photo-1731552466010-55ac49726bc6?auto=format&fit=crop&w=1920&q=80" alt="Fish swimming in a farm pond" fill sizes="(min-width: 1024px) 20vw, 44vw" quality={70} className="object-cover" />
          </div>
          {years && (
            <div className="absolute top-8 right-[6%] rounded-2xl bg-white px-6 py-5 text-navy shadow-lift ring-1 ring-line sm:right-[10%]">
              <p className="text-4xl font-extrabold tracking-tight tabular-nums">
                {fmt.format(years.value)}
                <span className="text-ocean">{years.suffix?.[locale]}</span>
              </p>
              <p className="mt-1 text-sm text-slate">{t.badgeLabel}</p>
            </div>
          )}
        </Reveal>

        {/* Right: copy */}
        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="eyebrow mb-4"><span aria-hidden="true" className="h-px w-8 bg-current" />{t.eyebrow}</p>
          <h2 className="text-[clamp(1.85rem,1.25rem+2.2vw,2.85rem)] leading-[1.12] font-bold tracking-tight">{t.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate">{t.text}</p>

          <div className="bg-ocean-grad relative mt-8 overflow-hidden rounded-[1.5rem] p-6 text-white shadow-[0_20px_40px_-20px_rgb(8_126_155/.6)]">
            <div aria-hidden="true" className="absolute -right-8 -bottom-10 size-32 rounded-full border-[18px] border-white/10" />
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-white/15 text-white"><Target className="size-5" aria-hidden="true" strokeWidth={1.8} /></span>
              <h3 className="font-bold text-white">{t.mission.title}</h3>
            </div>
            <p className="relative mt-3 leading-relaxed text-white/85">{t.mission.text}</p>
          </div>

          <ul className="mt-6 space-y-4">
            {t.values.map((v) => (
              <li key={v.title} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald" aria-hidden="true" />
                <p className="text-slate"><strong className="font-semibold text-navy">{v.title}.</strong> {v.text}</p>
              </li>
            ))}
          </ul>

          <ButtonLink href={href(locale, "/about")} className="mt-8">
            {t.cta}
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
