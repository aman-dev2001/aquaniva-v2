import type { Species } from "@/types";

/**
 * Fish species. Descriptions are general species information for freshwater
 * aquaculture in India. Confirm local suitability and regulations before publishing.
 */
const L = (en: string) => ({ en });

export const species: Species[] = [
  {
    slug: "rohu",
    name: L("Rohu"),
    scientific: "Labeo rohita",
    group: L("Indian Major Carp"),
    short: L("A popular column feeder and the backbone of carp polyculture."),
    description: L("Rohu is one of the most widely farmed freshwater fish in South Asia. It feeds mainly on plant matter in the middle layer of the pond, so it pairs well with surface and bottom feeders in composite culture. Its taste and strong market familiarity make it a dependable choice for farmers."),
    facts: [
      { label: L("Feeding zone"), value: L("Column (mid-water)") },
      { label: L("Culture system"), value: L("Composite carp culture") },
      { label: L("Diet"), value: L("Plant matter, supplementary feed") },
    ],
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Labeo_rohita.JPG", alt: L("Rohu (Labeo rohita)"), credit: { label: "Photo: Wikimedia Commons — see licence", href: "https://commons.wikimedia.org/wiki/File:Labeo_rohita.JPG" } },
  },
  {
    slug: "catla",
    name: L("Catla"),
    scientific: "Catla catla",
    group: L("Indian Major Carp"),
    short: L("A fast-growing surface feeder that makes full use of pond plankton."),
    description: L("Catla feeds mainly on zooplankton near the pond surface. In composite culture it occupies a feeding niche that Rohu and Mrigal do not use, which helps farmers make better use of natural pond productivity. It responds well to good pond fertilisation."),
    facts: [
      { label: L("Feeding zone"), value: L("Surface") },
      { label: L("Culture system"), value: L("Composite carp culture") },
      { label: L("Diet"), value: L("Zooplankton") },
    ],
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Catla_catla.JPG", alt: L("Catla, an Indian major carp"), credit: { label: "Photo: Wikimedia Commons (Khalid Mahmood, CC BY-SA 4.0)", href: "https://commons.wikimedia.org/wiki/File:Catla_catla.JPG" } },
  },
  {
    slug: "mrigal",
    name: L("Mrigal"),
    scientific: "Cirrhinus mrigala",
    group: L("Indian Major Carp"),
    short: L("A hardy bottom feeder that completes the classic carp trio."),
    description: L("Mrigal feeds on detritus and organic matter at the pond bottom. Stocked alongside Catla and Rohu, it uses food that would otherwise go to waste, helping keep the pond bottom cleaner and improving overall production from the same water."),
    facts: [
      { label: L("Feeding zone"), value: L("Bottom") },
      { label: L("Culture system"), value: L("Composite carp culture") },
      { label: L("Diet"), value: L("Detritus, organic matter") },
    ],
    image: { src: "https://images.unsplash.com/photo-1783068085338-e8f0b1ff040f?auto=format&fit=crop&w=1920&q=80", alt: L("Freshwater carp at a local market") },
  },
  {
    slug: "tilapia",
    name: L("Tilapia"),
    scientific: "Oreochromis niloticus",
    group: L("Cichlid"),
    short: L("Hardy and adaptable — farm only approved strains under local rules."),
    description: L("Tilapia tolerates a wide range of conditions and suits semi-intensive and intensive systems. Its culture is regulated in many regions, and only approved strains (such as certified monosex or GIFT lines where permitted) should be stocked."),
    facts: [
      { label: L("Feeding zone"), value: L("Omnivore, all levels") },
      { label: L("Culture system"), value: L("Semi-intensive / intensive") },
      { label: L("Note"), value: L("Check local permissions") },
    ],
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/b/b3/Oreochromis-niloticus-Nairobi.JPG", alt: L("Nile tilapia (Oreochromis niloticus)"), credit: { label: "Photo: Wikimedia Commons — see licence", href: "https://commons.wikimedia.org/wiki/File:Oreochromis-niloticus-Nairobi.JPG" } },
  },
  {
    slug: "pangasius",
    name: L("Pangasius"),
    scientific: "Pangasianodon hypophthalmus",
    group: L("Catfish"),
    short: L("A fast-growing catfish suited to well-managed, higher-density ponds."),
    description: L("Pangasius grows quickly on formulated feed and can be cultured at higher densities with good water management. It tolerates low oxygen better than many species, but feeding and water quality must be managed carefully to protect profitability."),
    facts: [
      { label: L("Feeding zone"), value: L("All levels") },
      { label: L("Culture system"), value: L("Intensive monoculture") },
      { label: L("Diet"), value: L("Formulated feed") },
    ],
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/0/07/Iridescent_shark.jpg", alt: L("Pangasius, also called iridescent shark catfish"), credit: { label: "Photo: Wikimedia Commons — see licence", href: "https://commons.wikimedia.org/wiki/File:Iridescent_shark.jpg" } },
  },
  {
    slug: "common-carp",
    name: L("Common Carp"),
    scientific: "Cyprinus carpio",
    group: L("Exotic Carp"),
    short: L("A hardy bottom feeder often added to polyculture systems."),
    description: L("Common carp is a hardy, adaptable species that feeds at the pond bottom on insect larvae, organic matter and supplementary feed. It is often included in composite culture, though its habit of stirring up the bottom should be considered when planning stocking ratios."),
    facts: [
      { label: L("Feeding zone"), value: L("Bottom") },
      { label: L("Culture system"), value: L("Composite culture") },
      { label: L("Diet"), value: L("Larvae, organic matter, feed") },
    ],
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/9/95/Cyprinus-carpio.jpg", alt: L("Common carp (Cyprinus carpio)"), credit: { label: "Photo: Wikimedia Commons — see licence", href: "https://commons.wikimedia.org/wiki/File:Cyprinus-carpio.jpg" } },
  },
];

export function getSpecies(slug: string): Species | undefined {
  return species.find((s) => s.slug === slug);
}
