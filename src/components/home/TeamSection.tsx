import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { team } from "@/data/team";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

export function TeamSection({ locale, dict, headingAs = "h2" }: { locale: Locale; dict: Dictionary; headingAs?: "h2" }) {
  const t = dict.teamSection;
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} as={headingAs} />
        <p className="mt-4 text-sm text-amber-800">{t.note}</p>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {team.map((m, i) => (
            <Reveal as="li" key={m.id} delay={i * 0.07}>
              <article className="group">
                <div className="relative grid aspect-[5/6] place-items-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-surface via-ocean-50 to-white ring-1 ring-line">
                  <div aria-hidden="true" className="absolute -right-10 -bottom-10 size-40 rounded-full border-[24px] border-ocean/5 transition-transform duration-700 group-hover:scale-125" />
                  <div aria-hidden="true" className="absolute -top-8 -left-8 size-28 rounded-full bg-white/10 blur-2xl" />
                  <span aria-hidden="true" className="relative text-6xl font-extrabold tracking-tight text-ocean/70 transition-transform duration-500 group-hover:scale-110">
                    {m.role.en.split(" ").map((w) => w.charAt(0)).join("").slice(0, 2)}
                  </span>
                  <span className="sr-only">{m.image.alt[locale]}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{m.name[locale]}</h3>
                <p className="text-sm font-semibold text-ocean-ink">{m.role[locale]}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{m.intro[locale]}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
