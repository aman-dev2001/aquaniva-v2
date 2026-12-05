import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { PageHero } from "@/components/common/PageHero";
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
        variant="collage"
        reverse
        eyebrow="Life on the farm"
        title={t.title}
        lead={t.lead}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: t.title }]}
        image="https://images.unsplash.com/photo-1766744489655-328ec3d4f417?auto=format&fit=crop&w=1920&q=80"
        imageAlt="Circular fish-farm pens seen from above"
        images={[
          { src: "https://images.unsplash.com/photo-1731552467185-aadc0dc27c7e?auto=format&fit=crop&w=1920&q=80", alt: "Young fish in a rearing pond" },
          { src: "https://images.unsplash.com/photo-1761529729790-b3cdcc25fe24?auto=format&fit=crop&w=1920&q=80", alt: "Fishermen casting nets at dawn" },
        ]}
      />
      <section className="section-y overflow-hidden">
        <div className="container-x">
          <SectionHeading eyebrow={t.featuredEyebrow} title={t.featuredTitle} />
          <div className="mt-10">
            <Carousel
              labels={{ previous: dict.common.previous, next: dict.common.next, region: t.featuredTitle }}
              itemClassName="w-[86%] sm:w-[62%] lg:w-[48%]"
              items={featured
                .map((id) => galleryItems.find((g) => g.id === id))
                .filter((g): g is NonNullable<typeof g> => Boolean(g))
                .map((g) => ({
                  key: g.id,
                  node: (
                    <figure className="group relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-surface">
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
      <section className="section-y bg-mist">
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
