import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { heroImages } from "@/data/hero-images";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { HeroActions, PageHero } from "@/components/common/PageHero";
import Image from "next/image";
import { Carousel } from "@/components/common/Carousel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

const featured = ["farming-1", "hatchery-2", "infrastructure-1", "harvesting-1", "events-1", "farming-2"];


export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).galleryPage;
  return buildMetadata({ locale, path: "/gallery", title: t.title, description: t.description });
}

export default async function GalleryPage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  const t = dict.galleryPage;
  return (
    <>
      <PageHero
        align="center"
        eyebrow="Life on the farm"
        title={t.title}
        lead={t.lead}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: t.title }]}
        images={heroImages.gallery}
      >
        <HeroActions>
          <ButtonLink href="#gallery-browse" size="lg">{t.browseCta}<ArrowDown className="size-4" aria-hidden="true" /></ButtonLink>
        </HeroActions>
      </PageHero>
      <section className="section-y overflow-hidden">
        <div className="container-x">
          <SectionHeading eyebrow={t.featuredEyebrow} title={t.featuredTitle} />
          <div className="mt-10">
            <Carousel
              labels={{ previous: dict.common.previous, next: dict.common.next, region: t.featuredTitle }}
              perView={{ base: 1.08, sm: 1.4, lg: 1.75 }}
              centered
              loop
              autoplay={4500}
              items={featured
                .map((id) => galleryItems.find((g) => g.id === id))
                .filter((g): g is NonNullable<typeof g> => Boolean(g))
                .map((g) => ({
                  key: g.id,
                  node: (
                    <figure className="group relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-surface shadow-lift">
                      <Image src={g.src} alt={g.alt[locale]} fill sizes="(min-width: 1024px) 48vw, 86vw" quality={70} className="object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.05]" />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-transparent" />
                      <figcaption className="absolute inset-x-6 bottom-5 text-white">
                        <span className="text-xs font-semibold tracking-[0.18em] text-white/80 uppercase">{dict.categories.gallery[g.category]}</span>
                        <span className="mt-1 block text-lg font-semibold">{g.alt[locale]}</span>
                      </figcaption>
                    </figure>
                  ),
                }))}
            />
          </div>
        </div>
      </section>
      <section id="gallery-browse" className="section-y scroll-mt-20 bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow={t.browseEyebrow} title={t.browseTitle} />
          <div className="mt-10" />
          <GalleryGrid
            items={galleryItems.map((g) => ({
              id: g.id,
              category: g.category,
              src: g.src,
              thumb: g.thumb,
              width: g.width,
              height: g.height,
              alt: g.alt[locale],
              caption: `${dict.categories.gallery[g.category]} — ${g.alt[locale]}`,
            }))}
            categories={galleryCategories.map((c) => ({ key: c, label: dict.categories.gallery[c] }))}
            labels={{ all: dict.common.all, filter: t.filter, open: t.open, close: dict.common.close, previous: dict.common.previous, next: dict.common.next, of: t.of, showing: t.showing }}
          />
        </div>
      </section>
    </>
  );
}
