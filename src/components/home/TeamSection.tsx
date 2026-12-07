import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { team } from "@/data/team";
import { cn } from "@/lib/utils";
import { accent } from "@/lib/palette";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

/** Team: colourful gradient portrait tiles (initials until real photos are added), floating role badge. */
export function TeamSection({ locale, dict, headingAs = "h2" }: { locale: Locale; dict: Dictionary; headingAs?: "h2" }) {
  const t = dict.teamSection;
  return (
    <section className="section-y relative overflow-hidden">
      <div aria-hidden="true" className="bg-dots absolute inset-x-0 top-0 h-64 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-x relative">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} as={headingAs} align="center" />
        <p className="mt-4 text-center text-sm text-amber-800">{t.note}</p>
        <ul className="mt-12 grid grid-cols-1 gap-6 min-[460px]:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => {
            const a = accent(i);
            const ini = m.role.en.split(" ").map((w) => w.charAt(0)).join("").slice(0, 2);
            return (
              <Reveal as="li" key={m.id} delay={i * 0.08}>
                <article className="group relative h-full rounded-[2rem] bg-white p-3 shadow-soft ring-1 ring-line transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
                  <div className={cn("relative grid aspect-[5/5.2] place-items-center overflow-hidden rounded-[1.6rem] bg-gradient-to-br", a.grad)}>
                    <div aria-hidden="true" className="absolute -right-12 -bottom-12 size-44 rounded-full border-[26px] border-white/15 transition-transform duration-700 group-hover:scale-125" />
                    <div aria-hidden="true" className="absolute -top-6 -left-6 size-24 rounded-full bg-white/20 blur-xl" />
                    <svg aria-hidden="true" viewBox="0 0 120 40" className="absolute bottom-4 left-4 w-20 text-white/25"><path d="M0 20 Q15 5 30 20 T60 20 T90 20 T120 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
                    <span aria-hidden="true" className="relative text-6xl font-extrabold tracking-tight text-white drop-shadow transition-transform duration-500 group-hover:scale-110">{ini}</span>
                    <span className="sr-only">{m.image.alt[locale]}</span>
                  </div>
                  <span className={cn("relative z-10 -mt-4 ml-4 inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-bold shadow-soft ring-1 ring-line", a.text)}>{m.role[locale]}</span>
                  <div className="px-3 pt-2 pb-3">
                    <h3 className="text-lg font-bold text-navy">{m.name[locale]}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-slate">{m.intro[locale]}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
