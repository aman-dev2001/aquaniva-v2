import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "fish-farming-consultancy",
    icon: "compass",
    name: { en: "Fish Farming Consultancy" },
    short: {
      en: "Expert advice to plan, start or improve your fish farm.",
    },
    overview: {
      en: "Our consultants assess your site, water source, budget and goals, then recommend the species, system and management plan that best fit your situation. We help first-time farmers avoid costly mistakes and help established farmers find room to improve.",
    },
    benefits: {
      en: ["Clear, site-specific recommendations", "Realistic planning of costs and timelines", "Better species and system selection", "Reduced risk for new investments"],
    },
    process: [
      { title: { en: "Initial discussion" }, text: { en: "We understand your goals, land, water and budget." } },
      { title: { en: "Site assessment" }, text: { en: "A visit or detailed review of your site and water source." } },
      { title: { en: "Recommendations" }, text: { en: "A practical plan covering species, stocking and management." } },
      { title: { en: "Follow-up" }, text: { en: "Ongoing support as you put the plan into practice." } },
    ],
    faqs: [
      { q: { en: "Do I need a pond before contacting you?" }, a: { en: "No. Many farmers contact us at the planning stage, which is often the best time to get advice." } },
      { q: { en: "Can you visit my site?" }, a: { en: "Site visits can be arranged depending on location. Contact us to discuss scheduling." } },
    ],
    image: { src: "https://images.unsplash.com/photo-1758656911249-c0f1af7dcaec?auto=format&fit=crop&w=1920&q=80", alt: { en: "Fish farm cages on a lake" } },
  },
  {
    slug: "hatchery-management",
    icon: "egg",
    name: { en: "Hatchery Management" },
    short: { en: "Support for setting up and running productive fish hatcheries." },
    overview: {
      en: "A well-run hatchery is the starting point of reliable seed supply. We advise on hatchery layout, broodstock care, induced breeding, incubation and larval rearing, and help teams build routines that keep seed quality consistent from season to season.",
    },
    benefits: {
      en: ["Healthier broodstock and better spawning", "Consistent seed quality", "Efficient use of water and space", "Trained hatchery staff"],
    },
    process: [
      { title: { en: "Facility review" }, text: { en: "Assess site, water supply and existing infrastructure." } },
      { title: { en: "Broodstock plan" }, text: { en: "Selection, nutrition and conditioning of brood fish." } },
      { title: { en: "Breeding & rearing" }, text: { en: "Protocols for breeding, incubation and larval care." } },
      { title: { en: "Season support" }, text: { en: "On-call guidance through the breeding season." } },
    ],
    faqs: [
      { q: { en: "Can you help set up a new hatchery?" }, a: { en: "Yes. We can advise on site selection, layout and equipment, and on the routines needed to run it well." } },
      { q: { en: "Which species do you support?" }, a: { en: "Mainly Indian major carps and other commonly farmed freshwater species. Contact us to discuss your species." } },
    ],
    image: { src: "https://images.unsplash.com/photo-1583122624875-e5621df595b3?auto=format&fit=crop&w=1920&q=80", alt: { en: "A shoal of young fish" } },
  },
  {
    slug: "pond-development",
    icon: "waves",
    name: { en: "Pond Development" },
    short: { en: "Plan and build ponds that are easy to manage." },
    overview: {
      en: "From site selection and soil testing to pond layout, depth, inlets and outlets, we guide you through building or renovating ponds that hold water well and are practical to manage and harvest.",
    },
    benefits: {
      en: ["Better water retention", "Easier feeding, monitoring and harvesting", "Appropriate depth and layout", "Fewer construction mistakes"],
    },
    process: [
      { title: { en: "Site & soil check" }, text: { en: "Assess soil, slope and water source." } },
      { title: { en: "Design" }, text: { en: "Recommend size, depth, dykes and drainage." } },
      { title: { en: "Construction guidance" }, text: { en: "Checkpoints during excavation and finishing." } },
      { title: { en: "Preparation" }, text: { en: "Liming, fertilisation and filling before stocking." } },
    ],
    faqs: [
      { q: { en: "What is a good pond depth?" }, a: { en: "Suitable depth depends on species, climate and water availability. We recommend a depth after assessing your site." } },
      { q: { en: "Can you help renovate an old pond?" }, a: { en: "Yes. Renovation — desilting, repairing dykes and improving drainage — is a common request." } },
    ],
    image: { src: "https://images.unsplash.com/photo-1519122295308-bdb40916b529?auto=format&fit=crop&w=1920&q=80", alt: { en: "Aerial view of fish farm structures" } },
  },
  {
    slug: "fish-seed-supply",
    icon: "fish",
    name: { en: "Fish Seed Supply" },
    short: { en: "Healthy fry and fingerlings for reliable stocking." },
    overview: {
      en: "We supply seed of commonly farmed freshwater species and guide you through transport, acclimatisation and stocking density so your crop starts strong.",
    },
    benefits: {
      en: ["Healthy, active seed", "Species mix for polyculture", "Advice on stocking density", "Guidance on safe transport"],
    },
    process: [
      { title: { en: "Share requirements" }, text: { en: "Tell us your pond size, species and timing." } },
      { title: { en: "Plan the stocking" }, text: { en: "We suggest quantities and species ratios." } },
      { title: { en: "Supply & transport" }, text: { en: "Seed is packed and dispatched with handling advice." } },
      { title: { en: "Stocking support" }, text: { en: "Guidance on acclimatising and releasing seed." } },
    ],
    faqs: [
      { q: { en: "When is seed available?" }, a: { en: "Availability depends on species and breeding season. Contact us for current stock." } },
      { q: { en: "How many fingerlings should I stock?" }, a: { en: "It depends on pond size, depth, water quality and management level. Our team will recommend a suitable density." } },
    ],
    image: { src: "https://images.unsplash.com/photo-1516741539888-96b4c96adf0c?auto=format&fit=crop&w=1920&q=80", alt: { en: "School of young fish underwater" } },
  },
  {
    slug: "water-quality-management",
    icon: "flask",
    name: { en: "Water Quality Management" },
    short: { en: "Testing, monitoring and corrective action for healthy ponds." },
    overview: {
      en: "Most fish health problems begin with water. We help farmers test and interpret key parameters — dissolved oxygen, pH, ammonia, alkalinity and transparency — set up a simple monitoring routine, and take timely corrective action before problems affect the crop.",
    },
    benefits: {
      en: ["Early warning of problems", "Fewer stress-related losses", "Better feed conversion", "Clear, practical test interpretation"],
    },
    process: [
      { title: { en: "Baseline testing" }, text: { en: "Test soil and water to understand your pond." } },
      { title: { en: "Monitoring routine" }, text: { en: "A simple schedule of what to check and when." } },
      { title: { en: "Interpretation" }, text: { en: "Understand results and what they mean for your fish." } },
      { title: { en: "Corrective action" }, text: { en: "Practical steps when parameters move out of range." } },
    ],
    faqs: [
      { q: { en: "How often should I test my pond water?" }, a: { en: "It depends on stocking density and season. Dissolved oxygen and transparency often need frequent checks; we will suggest a schedule for your pond." } },
      { q: { en: "Do I need expensive equipment?" }, a: { en: "No. Affordable test kits cover the essentials for most farms." } },
    ],
    image: { src: "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?auto=format&fit=crop&w=1920&q=80", alt: { en: "Water samples being tested with a pipette" } },
  },
  {
    slug: "technical-support",
    icon: "wrench",
    name: { en: "Technical Support" },
    short: { en: "Help with water quality, fish health and daily management." },
    overview: {
      en: "When something seems wrong in your pond — slow growth, unusual behaviour or water problems — our technical team helps identify likely causes and practical corrective steps, and recommends when to involve a fisheries officer or laboratory.",
    },
    benefits: {
      en: ["Faster response to problems", "Preventive management advice", "Water quality interpretation", "Reduced crop losses"],
    },
    process: [
      { title: { en: "Report the issue" }, text: { en: "Call or WhatsApp with photos and details." } },
      { title: { en: "Assessment" }, text: { en: "We review symptoms and water parameters." } },
      { title: { en: "Action plan" }, text: { en: "Clear steps to stabilise the pond." } },
      { title: { en: "Monitoring" }, text: { en: "Follow-up until conditions improve." } },
    ],
    faqs: [
      { q: { en: "Can you diagnose fish disease remotely?" }, a: { en: "Photos and observations help us suggest likely causes, but a confirmed diagnosis may need a laboratory or a fisheries officer." } },
    ],
    image: { src: "https://images.unsplash.com/photo-1602052577122-f73b9710adba?auto=format&fit=crop&w=1920&q=80", alt: { en: "Laboratory bench with a microscope" } },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
