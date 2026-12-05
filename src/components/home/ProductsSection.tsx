import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageSquareText } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { products } from "@/data/products";
import { href } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { Carousel } from "@/components/common/Carousel";
import { SectionHeading } from "@/components/common/SectionHeading";

/** Product showcase: clean white cards with image on top and a direct inquiry action. */
export function ProductsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.productsSection;
  return (
    <section className="section-y overflow-hidden bg-mist">
      <div className="container-x">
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
          itemClassName="w-[78%] sm:w-[44%] lg:w-[31.5%] xl:w-[23.5%]"
          items={products.map((p) => {
            const enquiry = `/contact?type=${["fish-seeds", "fish-fingerlings"].includes(p.slug) ? "seed" : "products"}&subject=${encodeURIComponent(`${dict.form.subjectPrefill} ${p.name[locale]}`)}`;
            return {
                key: p.slug,
                node: (
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-line transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift hover:ring-ocean/20">
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <Image
                      src={p.image.src}
                      alt={p.image.alt[locale]}
                      fill
                      sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      quality={70}
                      className="object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.06]"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[0.7rem] font-semibold tracking-wide text-ocean-ink uppercase backdrop-blur">{p.category[locale]}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold tracking-tight text-navy">
                      <Link href={href(locale, `/products/${p.slug}`)} className="after:absolute after:inset-0 after:content-['']">{p.name[locale]}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate">{p.short[locale]}</p>
                    <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-5">
                      <Link href={enquiry} className="inline-flex items-center gap-1.5 rounded-full bg-ocean-50 px-4 py-2 text-sm font-semibold text-ocean-ink transition-colors hover:bg-ocean hover:text-white">
                        <MessageSquareText className="size-4" aria-hidden="true" />
                        {dict.common.enquireNow}
                      </Link>
                      <ArrowUpRight className="size-5 text-slate transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ocean" aria-hidden="true" />
                    </div>
                  </div>
                </article>
                ),
              };
          })}
        />
        </div>
      </div>
    </section>
  );
}
