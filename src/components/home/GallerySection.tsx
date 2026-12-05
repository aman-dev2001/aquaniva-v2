import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { galleryItems } from "@/data/gallery";
import { ButtonLink } from "@/components/common/Button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HomeGallery } from "./HomeGallery";

const picks = ["farming-1", "hatchery-2", "harvesting-3", "infrastructure-1", "farming-2", "hatchery-1"];

export function GallerySection({ dict }: { dict: Dictionary }) {
  const t = dict.gallerySection;
  const items = picks
    .map((id) => galleryItems.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g))
    .map((g) => ({
      id: g.id,
      src: g.src,
      thumb: g.thumb,
      width: g.width,
      height: g.height,
      alt: g.alt.en,
      label: dict.categories.gallery[g.category],
      caption: `${dict.categories.gallery[g.category]} — ${g.alt.en}`,
    }));
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          text={t.text}
          action={
            <ButtonLink href="/gallery" variant="outline">
              {t.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          }
        />
        <div className="mt-10">
          <HomeGallery
            items={items}
            labels={{ open: dict.galleryPage.open, close: dict.common.close, previous: dict.common.previous, next: dict.common.next, of: dict.galleryPage.of }}
          />
        </div>
      </div>
    </section>
  );
}
