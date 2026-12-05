import type { Article } from "@/types";

/**
 * SAMPLE ARTICLES for layout and demonstration. Replace with the organisation's
 * own news and articles. To add an article, append an object to this array —
 * listing pages, detail pages, sitemap and structured data update automatically.
 */
export const articles: Article[] = [
  {
    slug: "preparing-ponds-for-the-new-season",
    category: "guides",
    featured: true,
    title: { en: "Preparing Your Pond for the New Season" },
    excerpt: {
      en: "A step-by-step checklist to get ponds ready before stocking — from desilting to water testing.",
    },
    body: {
      en: [
        "A well-prepared pond is the foundation of a good crop. The weeks before stocking are the best time to fix problems that are hard to address once fish are in the water.",
        "Start by draining or reducing water where possible, removing excess silt and unwanted fish, and repairing dykes and outlets. Then test soil and water so that liming and fertilisation can be based on actual needs.",
        "Finally, fill the pond with clean water, allow natural food to develop and confirm that water quality is suitable before releasing seed. If you are unsure about any step, our technical team is happy to help.",
      ],
    },
    author: { en: "Technical Team" },
    date: "2026-11-18",
    readMinutes: 4,
    image: { src: "https://images.unsplash.com/photo-1654346713091-dfe735b64017?auto=format&fit=crop&w=1920&q=80", alt: { en: "Calm freshwater pond" } },
  },
  {
    slug: "making-every-kilo-of-feed-count",
    category: "guides",
    title: { en: "Making Every Kilo of Feed Count" },
    excerpt: {
      en: "Simple feeding practices that reduce waste, protect water quality and improve returns.",
    },
    body: {
      en: [
        "Feed is often the biggest running cost on a fish farm. Small improvements in how it is used can make a noticeable difference to profitability.",
        "Feed at regular times and places, adjust quantities based on regular fish sampling, and watch how quickly fish eat. Uneaten feed is a signal to reduce the ration and check water conditions.",
        "Reducing waste is not only good for your budget — it also keeps the pond healthier, which supports better growth over the whole season.",
      ],
    },
    author: { en: "Technical Team" },
    date: "2026-10-30",
    readMinutes: 3,
    image: { src: "https://upload.wikimedia.org/wikipedia/commons/d/db/Fish_Food_pellets.jpg", alt: { en: "Close-up of fish feed pellets" }, credit: { label: "Photo: USFWS Mountain-Prairie / Wikimedia Commons (CC BY 2.0)", href: "https://commons.wikimedia.org/wiki/File:Fish_Food_pellets.jpg" } },
  },
  {
    slug: "farmer-training-day-highlights",
    category: "events",
    title: { en: "Highlights from Our Farmer Training Day" },
    excerpt: {
      en: "Farmers joined our team for practical sessions on stocking, feeding and pond health. (Sample event.)",
    },
    body: {
      en: [
        "This is a sample event report. Replace it with details of a real training program, including the date, location and topics covered.",
        "A typical training day combines short classroom sessions with field demonstrations — for example, measuring water transparency, sampling fish to estimate growth and calculating daily feed.",
        "Participants are encouraged to share their own experiences, which often leads to the most useful discussions of the day.",
      ],
    },
    author: { en: "Communications Team" },
    date: "2026-10-12",
    readMinutes: 3,
    image: { src: "https://images.unsplash.com/photo-1761529729790-b3cdcc25fe24?auto=format&fit=crop&w=1920&q=80", alt: { en: "Fishermen casting nets" } },
  },
  {
    slug: "why-seed-quality-matters",
    category: "guides",
    title: { en: "Why Seed Quality Matters More Than You Think" },
    excerpt: {
      en: "Healthy fry and fingerlings set the ceiling for what your pond can produce.",
    },
    body: {
      en: [
        "No amount of feed or care can fully make up for weak seed. Healthy fry and fingerlings survive transport better, adapt faster and grow more uniformly.",
        "When buying seed, look for active, uniformly sized fish and ask about the source. Transport in cool conditions and acclimatise seed gradually to pond water before release.",
        "Getting this first step right reduces losses and makes the rest of the season far easier to manage.",
      ],
    },
    author: { en: "Technical Team" },
    date: "2026-09-25",
    readMinutes: 4,
    image: { src: "https://images.unsplash.com/photo-1660680300128-f3436f8fa072?auto=format&fit=crop&w=1920&q=80", alt: { en: "A shoal of young fish" } },
  },
  {
    slug: "sustainable-aquaculture-in-practice",
    category: "sustainability",
    title: { en: "Sustainable Aquaculture in Practice" },
    excerpt: {
      en: "What sustainability looks like on an everyday fish farm — and why it pays.",
    },
    body: {
      en: [
        "Sustainability in aquaculture is often less about big investments and more about consistent good practice.",
        "Responsible stocking densities, efficient feeding, preventive health management and careful water use all reduce environmental impact — and they also tend to lower costs and losses.",
        "Over time, farms that manage their resources carefully remain productive for longer, benefiting both farmers and the wider community.",
      ],
    },
    author: { en: "Editorial Team" },
    date: "2026-09-08",
    readMinutes: 3,
    image: { src: "https://images.unsplash.com/photo-1766744489655-328ec3d4f417?auto=format&fit=crop&w=1920&q=80", alt: { en: "Circular fish farm pens" } },
  },
  {
    slug: "planning-a-better-harvest",
    category: "news",
    title: { en: "Planning a Better Harvest" },
    excerpt: {
      en: "Timing, preparation and handling tips to protect fish quality and price.",
    },
    body: {
      en: [
        "Harvest is when a season's work turns into income, so planning it carefully is worth the effort.",
        "Check market demand, stop feeding a day before, and organise nets, containers, ice and transport in advance. Harvesting during cooler hours reduces stress on fish.",
        "Gentle handling and quick chilling help maintain freshness — which buyers notice and value.",
      ],
    },
    author: { en: "Technical Team" },
    date: "2026-08-20",
    readMinutes: 3,
    image: { src: "https://images.unsplash.com/photo-1577105106699-5c230ed0bd70?auto=format&fit=crop&w=1920&q=80", alt: { en: "Freshly harvested fish" } },
  },
];

export const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
