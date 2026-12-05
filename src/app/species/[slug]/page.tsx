import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { getSpecies, species } from "@/data/species";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { SpeciesCard } from "@/components/species/SpeciesCard";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return species.map((s) => ({ slug: s.slug }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const locale: Locale = "en";
  const item = getSpecies(slug);
  if (!item) notFound();
  return { locale, item };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, item } = await load(params);
  return buildMetadata({ locale, path: `/species/${item.slug}`, title: `${item.name[locale]} (${item.scientific})`, description: item.short[locale], image: item.image.src });
}

export default async function SpeciesDetail({ params }: Props) {
  const { locale, item } = await load(params);
  const dict = getDictionary(locale);
  const t = dict.speciesPage;
  const enquiry = `${href(locale, "/contact")}?type=seed&subject=${encodeURIComponent(`${dict.form.subjectPrefill} ${item.name[locale]}`)}`;
  const others = species.filter((s) => s.slug !== item.slug).slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-surface to-canvas pt-[var(--header-h)]">
        <div className="container-x grid gap-12 pt-10 pb-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pb-24">
          <div>
            <Breadcrumb items={[{ label: dict.common.home, href: href(locale) }, { label: t.title, href: href(locale, "/species") }, { label: item.name[locale] }]} tone="dark" />
            <p className="eyebrow mt-10">{item.group[locale]}</p>
            <h1 className="mt-4 text-[clamp(2.5rem,1.6rem+3.4vw,4.25rem)] leading-[1.05] font-bold tracking-tight text-navy">{item.name[locale]}</h1>
            <p className="mt-3 text-lg text-slate italic">{item.scientific}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">{item.short[locale]}</p>
            <ButtonLink href={enquiry} size="lg" className="mt-9">
              {t.seedCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-surface shadow-lift">
            <Image src={item.image.src} alt={item.image.alt[locale]} fill priority sizes="(min-width:1024px) 50vw, 100vw" quality={75} className="object-cover" />
          </div>
          {item.image.credit && (
            <a href={item.image.credit.href} target="_blank" rel="noopener noreferrer" className="mt-2 block text-xs text-current opacity-60 hover:opacity-100">
              {item.image.credit.label}
            </a>
          )}
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal>
            <p className="text-xl leading-relaxed text-ink/85 sm:text-2xl sm:leading-relaxed">{item.description[locale]}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[1.5rem] bg-mist p-7 ring-1 ring-line">
              <h2 className="text-sm font-bold tracking-wide text-ocean-ink uppercase">{t.facts}</h2>
              <dl className="mt-4 divide-y divide-line">
                <div className="flex justify-between gap-6 py-3.5">
                  <dt className="text-slate">{t.scientific}</dt>
                  <dd className="text-right font-semibold italic">{item.scientific}</dd>
                </div>
                {item.facts.map((f) => (
                  <div key={f.label.en} className="flex justify-between gap-6 py-3.5">
                    <dt className="text-slate">{f.label[locale]}</dt>
                    <dd className="text-right font-semibold">{f.value[locale]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className="text-3xl font-bold tracking-tight">{t.other}</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {others.map((s) => (
              <li key={s.slug}><SpeciesCard item={s} locale={locale} learnMore={dict.common.learnMore} /></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
