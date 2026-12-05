import type { GalleryCategory, GalleryItem, Localized } from "@/types";

export const galleryCategories: GalleryCategory[] = ["farming", "harvesting", "hatchery", "infrastructure", "events"];

const L = (en: string): Localized => ({ en });

const alts: Record<GalleryCategory, Localized[]> = {
  farming: [L("Fish farm cages on a calm lake"), L("Circular fish farm pens"), L("Freshwater pond surrounded by grass")],
  harvesting: [L("Fishermen casting nets"), L("Freshly harvested fish on ice"), L("Farmer holding freshly caught fish")],
  hatchery: [L("A shoal of young fish"), L("Young fish in a rearing pond"), L("Fingerlings swimming together")],
  infrastructure: [L("Fish farm cages and service boat"), L("Fish packed in crates"), L("Laboratory shelves with testing equipment")],
  events: [L("Fresh fish at a local market"), L("Fish market stall"), L("Hands holding a freshly caught fish")],
};

const photos: Record<string, string> = {
  "farming-1": "https://images.unsplash.com/photo-1758656911249-c0f1af7dcaec?auto=format&fit=crop&w=1920&q=80",
  "farming-2": "https://images.unsplash.com/photo-1766744489655-328ec3d4f417?auto=format&fit=crop&w=1920&q=80",
  "farming-3": "https://images.unsplash.com/photo-1654346713091-dfe735b64017?auto=format&fit=crop&w=1920&q=80",
  "harvesting-1": "https://images.unsplash.com/photo-1761529729790-b3cdcc25fe24?auto=format&fit=crop&w=1920&q=80",
  "harvesting-2": "https://images.unsplash.com/photo-1611214774777-3d997a9d0e35?auto=format&fit=crop&w=1920&q=80",
  "harvesting-3": "https://images.unsplash.com/photo-1607629194620-a9726803827c?auto=format&fit=crop&w=1920&q=80",
  "hatchery-1": "https://images.unsplash.com/photo-1583122624875-e5621df595b3?auto=format&fit=crop&w=1920&q=80",
  "hatchery-2": "https://images.unsplash.com/photo-1731552467185-aadc0dc27c7e?auto=format&fit=crop&w=1920&q=80",
  "hatchery-3": "https://images.unsplash.com/photo-1660680300128-f3436f8fa072?auto=format&fit=crop&w=1920&q=80",
  "infrastructure-1": "https://images.unsplash.com/photo-1758535012952-67e5f5f133e7?auto=format&fit=crop&w=1920&q=80",
  "infrastructure-2": "https://images.unsplash.com/photo-1685853996091-f9b4fe630374?auto=format&fit=crop&w=1920&q=80",
  "infrastructure-3": "https://images.unsplash.com/photo-1766297247072-93fd815afef3?auto=format&fit=crop&w=1920&q=80",
  "events-1": "https://images.unsplash.com/photo-1783408355128-c6a45a91c130?auto=format&fit=crop&w=1920&q=80",
  "events-2": "https://images.unsplash.com/photo-1783068085338-e8f0b1ff040f?auto=format&fit=crop&w=1920&q=80",
  "events-3": "https://images.unsplash.com/photo-1769771861175-2cdcdf5108db?auto=format&fit=crop&w=1920&q=80",
};

/** Gallery images. Index 2 of each category is square for a varied masonry rhythm. Add `type: "video"` support here later if needed. */
export const galleryItems: GalleryItem[] = galleryCategories.flatMap((category) =>
  [1, 2, 3].map((n) => ({
    id: `${category}-${n}`,
    category,
    // `ar` fixes the crop ratio so the masonry grid has no layout shift (see lib/image-loader.ts)
    src: `${photos[`${category}-${n}`]}&ar=${n === 2 ? "1:1" : "16:11"}`,
    thumb: `${photos[`${category}-${n}`]}&ar=${n === 2 ? "1:1" : "16:11"}`,
    width: 1600,
    height: n === 2 ? 1600 : 1100,
    alt: alts[category][n - 1] ?? L("Gallery image"),
  })),
);
