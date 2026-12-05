import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { getService, services } from "@/data/services";
import { PageHero } from "@/components/common/PageHero";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { Icon } from "@/components/common/Icon";
import { FaqList } from "@/components/common/FaqList";
import { JsonLd } from "@/components/common/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const locale: Locale = "en";
  const service = getService(slug);
  if (!service) notFound();
  return { locale, service };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, service } = await load(params);
  return buildMetadata({ locale, path: `/solutions/${service.slug}`, title: service.name[locale], description: service.short[locale], image: service.image.src });
}

export default async function ServiceDetail({ params }: Props) {
  const { locale, service } = await load(params);
  const dict = getDictionary(locale);
  const t = dict.servicesPage;
  const enquiry = `${href(locale, "/contact")}?type=services&subject=${encodeURIComponent(`${dict.form.subjectPrefill} ${service.name[locale]}`)}`;

  return (
    <>
      <PageHero
        title={service.name[locale]}
        lead={service.short[locale]}
        fullscreen={false}
        image={service.image.src}
        imageAlt={service.image.alt[locale]}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: dict.nav.solutions, href: href(locale, "/solutions") }, { label: service.name[locale] }]}
      >
        <ButtonLink href={enquiry} size="lg">{dict.common.enquireNow}<ArrowRight className="size-4" aria-hidden="true" /></ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow mb-4"><span aria-hidden="true" className="h-px w-8 bg-current" />{t.overview}</p>
              <p className="text-xl leading-relaxed text-ink/85 sm:text-2xl sm:leading-relaxed">{service.overview[locale]}</p>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.benefits}</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.benefits[locale].map((b) => (
                  <li key={b} className="flex gap-3 rounded-2xl bg-mist p-5 font-medium">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sea text-white"><Check className="size-4" strokeWidth={3} aria-hidden="true" /></span>
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-14">
              <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] bg-mist">
                <Image src={service.image.src} alt={service.image.alt[locale]} fill sizes="(min-width:1024px) 60vw, 100vw" quality={70} className="object-cover" />
              </div>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.process}</h2>
              <ol className="mt-8 grid gap-6 sm:grid-cols-2">
                {service.process.map((step, i) => (
                  <li key={step.title.en} className="relative rounded-2xl p-6 ring-1 ring-line">
                    <span className="text-4xl font-extrabold text-ocean/25 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-lg font-bold">{step.title[locale]}</h3>
                    <p className="mt-1.5 leading-relaxed text-slate">{step.text[locale]}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">{t.faqs}</h2>
              <FaqList faqs={service.faqs} locale={locale} />
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.5rem] bg-surface p-7 ring-1 ring-line">
              <Icon name={service.icon} className="size-9 text-ocean" />
              <p className="mt-5 text-xl font-bold text-navy">{dict.cta.eyebrow}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate">{dict.supportPage.helpText}</p>
              <ButtonLink href={enquiry} className="mt-6 w-full">{dict.common.enquireNow}</ButtonLink>
              <ButtonLink href={siteConfig.contact.phoneHref} variant="outline" className="mt-3 w-full bg-white">{dict.common.callNow}</ButtonLink>
            </div>
            <nav aria-label={t.other} className="mt-6 rounded-[1.5rem] p-6 ring-1 ring-line">
              <h2 className="text-sm font-bold tracking-wide text-navy uppercase">{t.other}</h2>
              <ul className="mt-3">
                {services.filter((s) => s.slug !== service.slug).map((s) => (
                  <li key={s.slug}>
                    <Link href={href(locale, `/solutions/${s.slug}`)} className="group flex items-center justify-between gap-3 border-b border-line py-3 text-[0.95rem] text-ink last:border-0 hover:text-navy">
                      {s.name[locale]}
                      <ArrowRight className="size-4 text-ocean transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "Service", name: service.name[locale], description: service.overview[locale], serviceType: service.name.en, provider: { "@type": "Organization", name: siteConfig.name[locale] }, url: absoluteUrl(`/solutions/${service.slug}`) },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: service.faqs.map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })) },
        ]}
      />
    </>
  );
}
