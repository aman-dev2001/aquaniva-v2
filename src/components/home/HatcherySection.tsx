import Image from "next/image";
import { ArrowRight, Droplets, Fish, Leaf, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";

const icons = [Fish, Droplets, ShieldCheck, Leaf];

/** Sustainable Fish Hatchery: photograph with an overlapping caption, plus four minimal info cards. */
export function HatcherySection({ dict }: { dict: Dictionary }) {
  const t = dict.hatchery;
  return (
    <section className="section-y bg-surface/60">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <Reveal className="relative">
          <div className="tilt relative aspect-[4/3.4] overflow-hidden rounded-[2rem] bg-surface shadow-lift">
            <Image
              src="https://images.unsplash.com/photo-1583122624875-e5621df595b3?auto=format&fit=crop&w=1920&q=80"
              alt="A dense shoal of young fish in clear water"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              quality={70}
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-6 hidden rounded-2xl bg-white px-6 py-5 shadow-lift ring-1 ring-line sm:block">
            <p className="text-xs font-semibold tracking-[0.16em] text-ocean-ink uppercase">Broodstock → Seed</p>
            <p className="mt-1 text-sm text-slate">Every stage monitored in-house</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow mb-4"><span aria-hidden="true" className="h-px w-8 bg-current" />{t.eyebrow}</p>
            <h2 className="text-[clamp(1.85rem,1.25rem+2.2vw,2.85rem)] leading-[1.12] font-bold tracking-tight">{t.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate">{t.text}</p>
          </Reveal>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {t.cards.map((c, i) => {
              const Icon = icons[i] ?? Fish;
              return (
                <Reveal as="li" key={c.title} delay={i * 0.06}>
                  <div className="group h-full rounded-2xl bg-white p-5 ring-1 ring-line transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-lift hover:ring-ocean/20">
                    <span className="grid size-10 place-items-center rounded-xl bg-ocean-50 text-ocean transition-colors duration-300 group-hover:bg-ocean group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-bold text-navy">{c.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-slate">{c.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
          <Reveal>
            <ButtonLink href="/solutions/hatchery-management" variant="outline" className="mt-9">
              {t.cta}
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
