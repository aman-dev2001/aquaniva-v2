import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, Eye, Target } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { Icon } from "@/components/common/Icon";
import { StatisticsSection } from "@/components/home/StatisticsSection";
import { TeamSection } from "@/components/home/TeamSection";
import type { IconName } from "@/types";


export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).aboutPage;
  return buildMetadata({ locale, path: "/about", title: t.title, description: t.description });
}

const valueIcons: IconName[] = ["shield", "leaf", "handshake", "badge"];

export default async function AboutPage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  const t = dict.aboutPage;

  return (
    <>
      <PageHero
        variant="image"
        eyebrow={t.title}
        title={t.heroTitle}
        lead={t.description}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: t.title }]}
        image="https://images.unsplash.com/photo-1758656911249-c0f1af7dcaec?auto=format&fit=crop&w=1920&q=80"
        imageAlt="Fish-farm cages on a calm lake at sunrise"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/solutions" size="lg">{dict.nav.solutions}<ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" /></ButtonLink>
          <ButtonLink href="/projects" variant="outline" size="lg" className="bg-white/80">{dict.nav.projects}</ButtonLink>
        </div>
      </PageHero>

      {/* Introduction */}
      <section className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow={t.intro.eyebrow} title={t.intro.title} />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate">
              {t.intro.text.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-5 gap-4">
            <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-mist">
              <Image src="https://images.unsplash.com/photo-1770491525071-7b100e5233dc?auto=format&fit=crop&w=1920&q=80" alt="Freshwater fish pond" fill sizes="(min-width:1024px) 28vw, 60vw" quality={70} className="object-cover" />
            </div>
            <div className="col-span-2 flex flex-col gap-4 pt-12">
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-mist">
                <Image src="https://images.unsplash.com/photo-1731552466135-549d9f101794?auto=format&fit=crop&w=1920&q=80" alt="Fish seed" fill sizes="(min-width:1024px) 18vw, 40vw" quality={70} className="object-cover" />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-mist">
                <Image src="https://images.unsplash.com/photo-1761529729790-b3cdcc25fe24?auto=format&fit=crop&w=1920&q=80" alt="Farmer training" fill sizes="(min-width:1024px) 18vw, 40vw" quality={70} className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* History */}
      <section className="section-y bg-mist" id="history">
        <div className="container-x">
          <SectionHeading eyebrow={t.history.eyebrow} title={t.history.title} text={<span className="text-sm text-amber-800">{t.history.note}</span>} />
          <ol className="relative mt-14 grid gap-8 md:grid-cols-4">
            <span aria-hidden="true" className="absolute top-5 right-0 left-0 hidden h-px bg-gradient-to-r from-ocean via-ocean/40 to-aqua md:block" />
            {t.history.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.08} className="relative">
                <span className="relative z-10 grid size-10 place-items-center rounded-full bg-navy text-sm font-bold text-white ring-8 ring-mist">{i + 1}</span>
                <p className="mt-6 text-sm font-semibold tracking-wide text-ocean-ink uppercase">{item.year}</p>
                <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section-y">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { ...t.vision, icon: Eye, dark: true },
            { ...t.mission, icon: Target, dark: false },
          ].map(({ title, text, icon: Ico, dark }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <div className={`relative h-full overflow-hidden rounded-[2rem] p-10 sm:p-12 ${dark ? "bg-white ring-1 ring-line" : "bg-ocean-50"}`}>
                <Ico className={`size-10 ${dark ? "text-ocean" : "text-navy"}`} aria-hidden="true" strokeWidth={1.5} />
                <h2 className={`mt-8 text-3xl font-bold tracking-tight text-ink`}>{title}</h2>
                <p className={`mt-4 text-lg leading-relaxed text-slate`}>{text}</p>
                <div aria-hidden="true" className={`absolute -right-16 -bottom-16 size-56 rounded-full border-[28px] border-navy/5`} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Objectives */}
      <section className="section-y bg-mist pt-0 sm:pt-0 lg:pt-0">
        <div className="container-x">
          <div className="rounded-[2rem] bg-white p-8 ring-1 ring-line sm:p-12 lg:p-16">
            <SectionHeading eyebrow={t.objectives.eyebrow} title={t.objectives.title} />
            <ul className="mt-10 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {t.objectives.items.map((o, i) => (
                <Reveal as="li" key={o} delay={(i % 2) * 0.06} className="flex gap-4 border-b border-line pb-5">
                  <span className="text-sm font-bold text-ocean-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-medium text-ink">{o}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow={t.values.eyebrow} title={t.values.title} align="center" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.items.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06}>
                <div className="group h-full rounded-[var(--radius-card)] p-8 text-center ring-1 ring-line transition-shadow hover:shadow-lift">
                  <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-ocean-50 text-ocean transition-colors group-hover:bg-aqua group-hover:text-white">
                    <Icon name={valueIcons[i] ?? "badge"} className="size-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Achievements */}
      <StatisticsSection locale={locale} dict={{ ...dict, achievements: { ...dict.achievements, eyebrow: t.achievements.eyebrow, title: t.achievements.title } }} />

      {/* Team */}
      <TeamSection locale={locale} dict={dict} />

      {/* Sustainability commitment */}
      <section id="sustainability" className="section-y relative overflow-hidden bg-surface/70">
        <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading eyebrow={t.commitment.eyebrow} title={t.commitment.title} text={t.commitment.text} />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {t.commitment.points.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-2xl bg-white p-5 ring-1 ring-line">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sea text-white"><Check className="size-4" strokeWidth={3} aria-hidden="true" /></span>
                  <span className="font-medium text-navy">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
