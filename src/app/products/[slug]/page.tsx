import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info, Phone } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { getProduct, products } from "@/data/products";
import { Breadcrumb } from "@/components/common/Breadcrumb";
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
      <div className="bg-gradient-to-b from-surface to-mist pt-[var(--header-h)]">
        <div className="container-x pt-8 pb-24 sm:pb-28">
          <Breadcrumb items={[{ label: dict.common.home, href: href(locale) }, { label: dict.nav.products, href: href(locale, "/products") }, { label: product.name[locale] }]} tone="dark" />
        </div>
      </div>
      <section className="bg-mist">
        <div className="container-x pb-16 sm:pb-24">
          <div className="-mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-white shadow-lift">
                <Image src={product.image.src} alt={product.image.alt[locale]} fill priority sizes="(min-width:1024px) 50vw, 100vw" quality={75} className="object-cover" />
              </div>
          {product.image.credit && (
            <a href={product.image.credit.href} target="_blank" rel="noopener noreferrer" className="mt-2 block text-xs text-current opacity-60 hover:opacity-100">
              {product.image.credit.label}
            </a>
          )}
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col lg:pt-20">
              <p className="eyebrow">{product.category[locale]}</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{product.name[locale]}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">{product.description[locale]}</p>
              <div className="mt-8 rounded-2xl bg-white p-6 ring-1 ring-line">
                <h2 className="text-sm font-bold tracking-wide text-navy uppercase">{t.highlights}</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {product.highlights[locale].map((h) => (
                    <li key={h} className="flex gap-2.5 text-[0.95rem]"><Check className="mt-0.5 size-4 shrink-0 text-aqua" strokeWidth={3} aria-hidden="true" />{h}</li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-sm"><span className="font-semibold text-ink">{t.idealFor}:</span> <span className="text-slate">{product.idealFor[locale]}</span></p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={enquiry} size="lg">{dict.common.enquireNow}<ArrowRight className="size-4" aria-hidden="true" /></ButtonLink>
                <ButtonLink href={siteConfig.contact.phoneHref} variant="outline" size="lg"><Phone className="size-4" aria-hidden="true" />{dict.common.callNow}</ButtonLink>
              </div>
              <p className="mt-6 flex gap-2.5 text-sm text-slate"><Info className="mt-0.5 size-4 shrink-0 text-ocean" aria-hidden="true" /><span><strong className="text-ink">{t.availability}.</strong> {t.availabilityText}</span></p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <h2 className="text-3xl font-bold tracking-tight">{t.other}</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {others.map((p) => (
              <li key={p.slug}><ProductCard product={p} locale={locale} labels={{ viewDetails: dict.common.viewDetails, enquireNow: dict.common.enquireNow, subjectPrefill: dict.form.subjectPrefill }} /></li>
            ))}
          </ul>
        </div>
      </section>
      {/* Product schema without price, rating or review data — none is published. */}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: product.name[locale], description: product.short[locale], category: product.category[locale], image: absoluteUrl(product.image.src), brand: { "@type": "Brand", name: siteConfig.name[locale] }, url: absoluteUrl(`/products/${product.slug}`) }} />
    </>
  );
}
