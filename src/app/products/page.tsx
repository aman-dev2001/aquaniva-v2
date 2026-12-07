import type { Metadata } from "next";
import { heroImages } from "@/data/hero-images";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { products } from "@/data/products";
import { ButtonLink } from "@/components/common/Button";
import { ArrowRight } from "lucide-react";
import { HeroActions, PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { ProductCard } from "@/components/products/ProductCard";


export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).productsPage;
  return buildMetadata({ locale, path: "/products", title: t.title, description: t.description });
}

export default async function ProductsPage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  const t = dict.productsPage;
  return (
    <>
      <PageHero
        eyebrow="Seed · Feed · Fish · Equipment"
        title={t.title}
        lead={t.lead}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: t.title }]}
        images={heroImages.products}
      >
        <HeroActions>
          <ButtonLink href="/contact?type=products" size="lg">{dict.common.enquireNow}<ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" /></ButtonLink>
        </HeroActions>
      </PageHero>
      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className="sr-only">{t.title}</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {products.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 0.08} className={i === 0 ? "lg:col-span-2" : ""}>
                <ProductCard index={i} feature={i === 0} product={p} locale={locale} labels={{ viewDetails: dict.common.viewDetails, enquireNow: dict.common.enquireNow, subjectPrefill: dict.form.subjectPrefill }} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
