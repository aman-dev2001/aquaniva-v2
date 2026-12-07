import type { Metadata } from "next";
import { heroImages } from "@/data/hero-images";
import Image from "next/image";
import { ArrowRight, Check, Eye, Target } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { cn, href } from "@/lib/utils";
import { accent } from "@/lib/palette";
import { stats } from "@/data/stats";
import { ButtonLink } from "@/components/common/Button";
import { HeroActions, PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { Parallax } from "@/components/common/Parallax";
import { CtaSection } from "@/components/common/CtaSection";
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
  const years = stats.find((x) => x.key === "years");

  return (
    <>
      <PageHero
        eyebrow={t.title}
        title={t.heroTitle}
        lead={t.description}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: t.title }]}
        images={heroImages.about}
      >
        <HeroActions>
          <ButtonLink href="/solutions" size="lg">{dict.nav.solutions}<ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" /></ButtonLink>
          <ButtonLink href="/projects" variant="ghost-light" size="lg">{dict.nav.projects}</ButtonLink>
        </HeroActions>
      </PageHero>

      {/* Story — overlapping image composition */}
      <section className="section-y relative overflow-hidden">
        <div aria-hidden="true" className="absolute top-20 -right-32 size-[28rem] rounded-full bg-sky/10 blur-3xl" />
        <div className="container-x relative grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal from="left" className="relative pr-6 pb-14 sm:pr-14">
            <div aria-hidden="true" className="absolute -top-6 -left-6 h-3/4 w-3/4 rounded-[2.5rem] bg-gradient-to-br from-aqua/30 via-sky/20 to-emerald/25" />
            <Parallax className="aspect-[4/5] rounded-[2rem] bg-mist shadow-lift" distance={70}>
              <Image src="https://images.unsplash.com/photo-1770491525071-7b100e5233dc?auto=format&fit=crop&w=1600&q=75" alt="A boat beside circular fish pens" fill sizes="(min-width:1024px) 40vw, 90vw" quality={70} className="object-cover" />
            </Parallax>
            <div className="absolute right-0 bottom-0 aspect-[4/3] w-[55%] overflow-hidden rounded-[1.6rem] border-[6px] border-white bg-mist shadow-lift">
              <Image src="https://images.unsplash.com/photo-1731552466135-549d9f101794?auto=format&fit=crop&w=1200&q=70" alt="Young fish in a nursery pond" fill sizes="(min-width:1024px) 22vw, 50vw" quality={68} className="object-cover" />
            </div>
            {years && (
              <div className="glass-light absolute top-8 -right-2 rounded-2xl px-5 py-4 shadow-lift sm:right-4">
                <p className="text-4xl font-extrabold tracking-tight text-navy tabular-nums">{years.value}<span className="text-gradient-ocean">{years.suffix?.en}</span></p>
                <p className="text-sm text-slate">{dict.about.badgeLabel}</p>
              </div>
            )}
          </Reveal>
          <Reveal from="right">
            <SectionHeading eyebrow={t.intro.eyebrow} title={t.intro.title} />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate">
              {t.intro.text.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <blockquote className="relative mt-8 overflow-hidden rounded-[1.5rem] bg-sky-soft p-6 ring-1 ring-line">
              <span aria-hidden="true" className="absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-ocean via-aqua to-emerald" />
              <p className="text-xl font-semibold text-navy">“{t.story.quote}”</p>
              <footer className="mt-2 text-sm text-slate">— {t.story.quoteBy}</footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision + objectives */}
      <section className="section-y bg-sky-soft relative overflow-hidden">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { ...t.mission, icon: Target, cls: "bg-ocean-grad" },
              { ...t.vision, icon: Eye, cls: "bg-lagoon-grad" },
            ].map(({ title, text, icon: Ico, cls }, i) => (
              <Reveal key={title} delay={i * 0.1} from="scale">
                <div className={cn("relative h-full overflow-hidden rounded-[2rem] p-9 text-white shadow-lift sm:p-12", cls)}>
                  <div aria-hidden="true" className="absolute -right-16 -bottom-16 size-60 rounded-full border-[30px] border-white/10" />
                  <div aria-hidden="true" className="absolute top-8 right-8 size-24 rounded-full bg-white/10 blur-2xl" />
                  <span className="glass grid size-16 place-items-center rounded-2xl"><Ico className="size-8" aria-hidden="true" strokeWidth={1.6} /></span>
                  <h2 className="mt-8 text-3xl font-bold tracking-tight text-white">{title}</h2>
                  <p className="relative mt-4 text-lg leading-relaxed text-white/85">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 rounded-[2rem] bg-white p-8 shadow-soft ring-1 ring-line sm:p-12">
            <SectionHeading eyebrow={t.objectives.eyebrow} title={t.objectives.title} />
            <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {t.objectives.items.map((o, i) => (
                <Reveal as="li" key={o} delay={(i % 3) * 0.06} className="group flex items-start gap-4 rounded-2xl p-4 transition-colors hover:bg-mist">
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-sm font-bold text-white tabular-nums", accent(i).grad)}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="pt-2 font-medium text-ink">{o}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="section-y" id="history">
        <div className="container-x">
          <SectionHeading eyebrow={t.history.eyebrow} title={t.history.title} text={<span className="text-sm text-amber-800">{t.history.note}</span>} align="center" />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-4">
            <span aria-hidden="true" className="absolute top-7 right-[12%] left-[12%] hidden h-1 rounded-full bg-gradient-to-r from-ocean via-aqua to-emerald md:block" />
            {t.history.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.1} className="relative text-center">
                <span className={cn("relative z-10 mx-auto grid size-14 place-items-center rounded-full bg-gradient-to-br text-lg font-extrabold text-white ring-8 ring-canvas", accent(i).grad, accent(i).glow)}>{i + 1}</span>
                <div className="mt-6 h-[calc(100%-5rem)] rounded-[1.5rem] bg-white p-6 shadow-soft ring-1 ring-line transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <p className={cn("text-xs font-bold tracking-[0.18em] uppercase", accent(i).text)}>{item.year}</p>
                  <h3 className="mt-2 text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Achievements */}
      <StatisticsSection locale={locale} dict={{ ...dict, achievements: { ...dict.achievements, eyebrow: t.achievements.eyebrow, title: t.achievements.title } }} />

      {/* Why choose us + values */}
      <section className="section-y relative overflow-hidden">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal from="left" className="relative">
            <Parallax className="aspect-[4/5] rounded-[2rem] bg-mist shadow-lift" distance={60}>
              <Image src="https://images.unsplash.com/photo-1607629194532-53c98b8180da?auto=format&fit=crop&w=1600&q=75" alt="Hands holding freshly harvested fish" fill sizes="(min-width:1024px) 38vw, 90vw" quality={70} className="object-cover" />
            </Parallax>
            <div className="bg-ocean-grad absolute -bottom-6 left-6 right-6 rounded-[1.5rem] p-6 text-white shadow-lift sm:left-auto sm:w-72">
              <p className="text-sm text-white/80">{t.values.eyebrow}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {t.values.items.map((v) => <li key={v.title} className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">{v.title}</li>)}
              </ul>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} text={t.why.text} />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {t.why.items.map((w, i) => (
                <Reveal as="li" key={w.title} delay={i * 0.07}>
                  <div className="ring-grad group h-full rounded-[1.5rem] bg-white p-6 shadow-soft ring-1 ring-line transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                    <span className={cn("grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110", accent(i).grad, accent(i).glow)}>
                      <Icon name={w.icon as IconName} className="size-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-navy">{w.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate">{w.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {t.values.items.map((v, i) => (
                <li key={v.title} className="flex items-start gap-3">
                  <span className={cn("mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg", accent(i).soft, accent(i).text)}><Icon name={valueIcons[i] ?? "badge"} className="size-4" /></span>
                  <p className="text-sm text-slate"><strong className="font-semibold text-navy">{v.title}.</strong> {v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sustainable practices — dark band */}
      <section id="sustainability" className="section-y bg-deep-grad relative isolate overflow-hidden text-white">
        <svg aria-hidden="true" className="absolute -top-16 -left-16 -z-10 size-80 text-aqua/10" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
          {[90, 72, 54, 36, 18].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
        </svg>
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading eyebrow={t.practices.eyebrow} title={t.practices.title} text={t.commitment.text} tone="light" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {t.practices.items.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.07}>
                  <div className="glass h-full rounded-[1.5rem] p-5 transition-colors duration-500 hover:bg-white/20">
                    <span className={cn("grid size-11 place-items-center rounded-xl bg-gradient-to-br text-white", accent(i).grad)}><Icon name={p.icon as IconName} className="size-5" /></span>
                    <h3 className="mt-4 font-bold text-white">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/75">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal from="right" className="relative">
            <Parallax className="aspect-[5/4] rounded-[2rem] shadow-2xl ring-1 ring-white/10" distance={60}>
              <Image src="https://images.unsplash.com/photo-1654346713091-dfe735b64017?auto=format&fit=crop&w=1600&q=75" alt="A wide freshwater pond fringed with tall grass" fill sizes="(min-width:1024px) 45vw, 90vw" quality={70} className="object-cover" />
            </Parallax>
            <ul className="glass-light absolute -bottom-6 left-6 hidden max-w-xs rounded-2xl p-5 text-navy shadow-lift sm:block">
              {t.commitment.points.map((p) => (
                <li key={p} className="flex items-center gap-2 py-1 text-sm font-medium"><span className="grid size-5 place-items-center rounded-full bg-emerald text-white"><Check className="size-3" strokeWidth={3} aria-hidden="true" /></span>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <TeamSection locale={locale} dict={dict} />

      {/* CTA */}
      <CtaSection
        eyebrow={dict.cta.eyebrow}
        title={t.ctaTitle}
        text={t.ctaText}
        primary={{ label: dict.cta.primary, href: "/contact" }}
        callLabel={dict.cta.call}
        image="https://images.unsplash.com/photo-1761529729790-b3cdcc25fe24?auto=format&fit=crop&w=1600&q=75"
      />
    </>
  );
}
