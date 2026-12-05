import type { Project, ProjectCategory } from "@/types";

/**
 * SAMPLE PROJECTS — illustrative examples of the kind of work an aquaculture
 * organisation does. Replace names, locations, years and outcomes with real,
 * verified projects before publishing.
 */
const L = (en: string) => ({ en });

export const projectCategories: ProjectCategory[] = ["pond-development", "hatchery", "training", "sustainability"];

export const projects: Project[] = [
  {
    slug: "community-pond-cluster",
    category: "pond-development",
    name: L("Community Pond Cluster Development"),
    location: L("District, State (sample)"),
    year: "2025",
    short: L("Planning and renovation of a cluster of village ponds for composite carp culture."),
    overview: L("Sample project: a group of under-used village ponds was desilted, embankments were repaired and inlets and outlets improved. Farmers received guidance on liming, stocking ratios and feeding so the ponds could support a regular carp crop."),
    outcomes: {
      en: ["Ponds renovated and brought back into use", "Stocking and feeding plans for each pond", "Farmer group formed to share equipment"],
    },
    image: { src: "https://images.unsplash.com/photo-1519122295308-bdb40916b529?auto=format&fit=crop&w=1920&q=80", alt: L("Aerial view of fish farm structures") },
  },
  {
    slug: "carp-hatchery-upgrade",
    category: "hatchery",
    name: L("Carp Hatchery Upgrade"),
    location: L("District, State (sample)"),
    year: "2025",
    short: L("Modernising breeding and incubation facilities to improve seed quality."),
    overview: L("Sample project: an existing carp hatchery was reorganised with improved incubation tanks, better water flow and a broodstock management routine, supported by staff training through the breeding season."),
    outcomes: {
      en: ["Improved incubation set-up", "Written broodstock management routine", "Hatchery staff trained"],
    },
    image: { src: "https://images.unsplash.com/photo-1583122624875-e5621df595b3?auto=format&fit=crop&w=1920&q=80", alt: L("A shoal of young fish") },
  },
  {
    slug: "farmer-field-school",
    category: "training",
    name: L("Farmer Field School Programme"),
    location: L("Block, District (sample)"),
    year: "2024",
    short: L("Season-long, hands-on training for new and existing fish farmers."),
    overview: L("Sample project: farmers met regularly at a demonstration pond to learn pond preparation, stocking, feeding, water testing and harvesting by doing them together across a full crop cycle."),
    outcomes: {
      en: ["Practical sessions across a full crop cycle", "Simple record-keeping adopted", "Local language learning materials"],
    },
    image: { src: "https://images.unsplash.com/photo-1761529729790-b3cdcc25fe24?auto=format&fit=crop&w=1920&q=80", alt: L("Fishermen casting nets") },
  },
  {
    slug: "water-saving-pond-management",
    category: "sustainability",
    name: L("Water-Wise Pond Management"),
    location: L("District, State (sample)"),
    year: "2024",
    short: L("Introducing practices that reduce water exchange and feed waste."),
    overview: L("Sample project: participating farms adopted regular water testing, feeding based on fish sampling and partial harvesting to reduce water use and waste while keeping fish healthy."),
    outcomes: {
      en: ["Routine water testing introduced", "Feeding adjusted by fish sampling", "Partial harvesting trialled"],
    },
    image: { src: "https://images.unsplash.com/photo-1654346713091-dfe735b64017?auto=format&fit=crop&w=1920&q=80", alt: L("Calm freshwater pond") },
  },
  {
    slug: "district-water-testing-support",
    category: "sustainability",
    name: L("Water Testing Support Desk"),
    location: L("District, State (sample)"),
    year: "2023",
    short: L("A local point where farmers can test water and get advice."),
    overview: L("Sample project: a small testing desk with basic kits was set up so farmers could bring water samples, understand results and receive practical recommendations."),
    outcomes: {
      en: ["Basic test kits available locally", "Result interpretation for farmers", "Follow-up visits where needed"],
    },
    image: { src: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1920&q=80", alt: L("Water samples in test tubes") },
  },
  {
    slug: "harvest-and-market-linkage",
    category: "training",
    name: L("Harvest & Market Linkage"),
    location: L("District, State (sample)"),
    year: "2023",
    short: L("Helping farmer groups plan harvests and reach buyers."),
    overview: L("Sample project: farmer groups were trained in harvest planning, handling and chilling, and connected with local buyers to coordinate timing and quantities."),
    outcomes: {
      en: ["Harvest calendars for farmer groups", "Better handling and chilling", "Introductions to local buyers"],
    },
    image: { src: "https://images.unsplash.com/photo-1685853996091-f9b4fe630374?auto=format&fit=crop&w=1920&q=80", alt: L("Harvested fish packed in crates") },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
