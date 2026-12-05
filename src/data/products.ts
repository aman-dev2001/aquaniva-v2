import type { Product } from "@/types";

/**
 * Product showcase (not e-commerce). Confirm sizes, specifications and
 * availability before publishing — prices are shared only on enquiry.
 */
const L = (en: string) => ({ en });

export const products: Product[] = [
  {
    slug: "fish-seeds",
    name: L("Fish Seeds"),
    category: L("Spawn & Fry"),
    short: L("Healthy spawn and fry of major carps — the foundation of every good crop."),
    description: L("Good seed is the single most important input in fish farming. We supply spawn and fry of commonly farmed freshwater species for nursery rearing, with guidance on packing, transport and acclimatisation so more of your seed survives."),
    highlights: {
      en: ["Spawn and fry of Indian major carps", "Suited to nursery ponds", "Packing and transport guidance", "Seasonal availability"],
    },
    idealFor: L("Nursery rearing and seed growers"),
    image: { src: "https://images.unsplash.com/photo-1660680300128-f3436f8fa072?auto=format&fit=crop&w=1920&q=80", alt: L("A shoal of young fish") },
  },
  {
    slug: "fish-fingerlings",
    name: L("Fish Fingerlings"),
    category: L("Stocking Material"),
    short: L("Stronger, larger juveniles for direct stocking into grow-out ponds."),
    description: L("Fingerlings are larger than fry and survive better after stocking. We supply fingerlings of carp species for grow-out ponds and recommend stocking densities and species ratios suited to your pond size and management level."),
    highlights: {
      en: ["Uniform, active fingerlings", "Species mixes for polyculture", "Stocking density advice", "Better survival than fry"],
    },
    idealFor: L("Grow-out ponds and restocking"),
    image: { src: "https://images.unsplash.com/photo-1731552466135-549d9f101794?auto=format&fit=crop&w=1920&q=80", alt: L("Young fish in a farm pond") },
  },
  {
    slug: "fresh-fish",
    name: L("Fresh Fish"),
    category: L("Table Fish"),
    short: L("Farm-raised freshwater fish for traders, retailers and institutions."),
    description: L("We supply fresh, farm-raised freshwater fish such as carps, harvested and chilled with care to protect quality. Share your required species, quantity and delivery location, and our team will confirm current availability."),
    highlights: {
      en: ["Farm-raised freshwater species", "Careful harvesting and chilling", "Bulk quantities on request", "Availability varies by season"],
    },
    idealFor: L("Traders, retailers and institutional buyers"),
    image: { src: "https://images.unsplash.com/photo-1611214774777-3d997a9d0e35?auto=format&fit=crop&w=1920&q=80", alt: L("Fresh fish on ice") },
  },
  {
    slug: "fish-feed",
    name: L("Fish Feed"),
    category: L("Nutrition"),
    short: L("Balanced feed for each growth stage, with practical feeding plans."),
    description: L("Feed is usually the largest running cost on a fish farm. We offer feed options for different species and growth stages and help farmers plan feeding schedules that reduce waste, control costs and protect water quality."),
    highlights: {
      en: ["Starter, grower and finisher options", "Floating and sinking formats (as available)", "Feeding-rate guidance", "Helps reduce waste and cost"],
    },
    idealFor: L("Semi-intensive and intensive culture"),
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/d/db/Fish_Food_pellets.jpg", alt: L("Close-up of fish feed pellets"), credit: { label: "Photo: USFWS Mountain-Prairie / Wikimedia Commons (CC BY 2.0)", href: "https://commons.wikimedia.org/wiki/File:Fish_Food_pellets.jpg" } },
  },
  {
    slug: "aquaculture-equipment",
    name: L("Aquaculture Equipment"),
    category: L("Farm Equipment"),
    short: L("Aerators, nets and water-testing kits to run your farm with confidence."),
    description: L("The right equipment makes daily management easier and reduces risk. We help farmers choose and source essentials such as paddle-wheel aerators, harvesting nets, water-testing kits and feeding equipment suited to the size of their operation."),
    highlights: {
      en: ["Paddle-wheel aerators", "Harvesting and drag nets", "Water-testing kits", "Selection advice for your farm size"],
    },
    idealFor: L("New and expanding fish farms"),
    image: { src: "https://images.unsplash.com/photo-1765721684901-bd596ae9b551?auto=format&fit=crop&w=1920&q=80", alt: L("Floats and buoys used on a fish farm") },
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
