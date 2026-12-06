import { PageHero, type HeroImage } from "./PageHero";
import type { Crumb } from "./Breadcrumb";

export function LegalPage({ title, crumbs, note, updatedLabel, sections, images }: { title: string; crumbs: Crumb[]; note: string; updatedLabel: string; sections: { h: string; p: string }[]; images: HeroImage[] }) {
  return (
    <>
      <PageHero align="bottom" eyebrow="Legal" title={title} crumbs={crumbs} images={images} />
      <section className="section-y">
        <div className="container-x max-w-3xl">
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">{note}</p>
          <p className="mt-6 text-sm text-slate">{updatedLabel}: —</p>
          <div className="prose-ocean mt-6">
            {sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                <p className="mt-3">{s.p}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
