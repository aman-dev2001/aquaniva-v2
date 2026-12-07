import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info, Phone } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { getProduct, products } from "@/data/products";
import { HeroActions, PageHero } from "@/components/common/PageHero";
import { ButtonLink } from "@/components/common/Button";
import { JsonLd } from "@/components/common/JsonLd";
import { Reveal } from "@/components/common/Reveal";
import { ProductCard } from "@/components/products/ProductCard";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const locale: Locale = "en";
  const product = getProduct(slug);
  if (!product) notFound();
  return { locale, product };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, product } = await load(params);
  return buildMetadata({ locale, path: `/products/${product.slug}`, title: product.name[locale], description: product.short[locale], image: product.image.src });
}

export default async function ProductDetail({ params }: Props) {
  const { locale, product } = await load(params);
  const dict = getDictionary(locale);
  const t = dict.productsPage;
  const enquiry = `${href(locale, "/contact")}?type=${["fish-seeds", "fish-fingerlings"].includes(product.slug) ? "seed" : "products"}&subject=${encodeURIComponent(`${dict.form.subjectPrefill} ${product.name[locale]}`)}`;
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={product.category[locale]}
        title={product.name[locale]}
        lead={product.short[locale]}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: dict.nav.products, href: href(locale, "/products") }, { label: product.name[locale] }]}
        images={[{ src: product.image.src, alt: product.image.alt[locale] }]}
      >
        <HeroActions>
          <ButtonLink href={enquiry} size="lg">{dict.common.enquireNow}<ArrowRight className="size-4" aria-hidden="true" /></ButtonLink>
          <ButtonLink href={siteConfig.contact.phoneHref} variant="ghost-light" size="lg"><Phone className="size-4" aria-hidden="true" />{dict.common.callNow}</ButtonLink>
        </HeroActions>
      </PageHero>

      <section className="section-y bg-mist">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xl leading-relaxed text-ink/85 sm:text-2xl sm:leading-relaxed">{product.description[locale]}</p>
            <p className="mt-8 flex gap-2.5 text-sm text-slate"><Info className="mt-0.5 size-4 shrink-0 text-ocean" aria-hidden="true" /><span><strong className="text-ink">{t.availability}.</strong> {t.availabilityText}</span></p>
            {product.image.credit && (
              <a href={product.image.credit.href} target="_blank" rel="noopener noreferrer" className="mt-4 block text-xs text-slate hover:text-navy">Photo: {product.image.credit.label}</a>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl bg-white p-7 ring-1 ring-line">
              <h2 className="text-sm font-bold tracking-wide text-navy uppercase">{t.highlights}</h2>
              <ul className="mt-4 grid gap-3">
                {product.highlights[locale].map((h) => (
                  <li key={h} className="flex gap-2.5 text-[0.95rem]"><Check className="mt-0.5 size-4 shrink-0 text-sea" strokeWidth={3} aria-hidden="true" />{h}</li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-sm"><span className="font-semibold text-ink">{t.idealFor}:</span> <span className="text-slate">{product.idealFor[locale]}</span></p>
              <ButtonLink href={enquiry} className="mt-6 w-full">{dict.common.enquireNow}<ArrowRight className="size-4" aria-hidden="true" /></ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <h2 className="text-3xl font-bold tracking-tight">{t.other}</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {others.map((p, i) => (
              <li key={p.slug}><ProductCard index={i} product={p} locale={locale} labels={{ viewDetails: dict.common.viewDetails, enquireNow: dict.common.enquireNow, subjectPrefill: dict.form.subjectPrefill }} /></li>
            ))}
          </ul>
        </div>
      </section>
      {/* Product schema without price, rating or review data — none is published. */}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: product.name[locale], description: product.short[locale], category: product.category[locale], image: absoluteUrl(product.image.src), brand: { "@type": "Brand", name: siteConfig.name[locale] }, url: absoluteUrl(`/products/${product.slug}`) }} />
    </>
  );
}
