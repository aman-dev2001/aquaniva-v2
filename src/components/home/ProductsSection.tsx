import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { products } from "@/data/products";
import { href } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { Carousel } from "@/components/common/Carousel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";

/** Product showcase: Swiper carousel of tinted product cards with direct enquiry actions. */
export function ProductsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.productsSection;
  return (
    <section className="section-y relative overflow-hidden bg-mist">
      <div aria-hidden="true" className="bg-dots absolute inset-y-0 right-0 w-1/3 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          text={t.text}
          action={
            <ButtonLink href={href(locale, "/products")} variant="outline">
              {t.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          }
        />
        <div className="mt-10">
          <Carousel
            labels={{ previous: dict.common.previous, next: dict.common.next, region: t.title }}
            perView={{ base: 1.12, sm: 2.1, lg: 3.2 }}
            items={products.map((p, i) => ({
              key: p.slug,
              node: <ProductCard product={p} locale={locale} index={i} labels={{ viewDetails: dict.common.viewDetails, enquireNow: dict.common.enquireNow, subjectPrefill: dict.form.subjectPrefill }} />,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
