import type { Testimonial } from "@/types";

/** DEMO CONTENT — fictional sample stories. Replace with verified testimonials (with consent). */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: { en: "Sample Farmer A" },
    location: { en: "Village, District (demo)" },
    role: { en: "Carp farmer" },
    quote: {
      en: "Getting the pond preparation right made the biggest difference to my season.",
    },
    story: {
      en: "Demo story: after attending a training session, this farmer began testing water regularly and adjusting feed based on fish sampling, and found the pond much easier to manage.",
    },
    image: { src: "https://images.unsplash.com/photo-1607629194620-a9726803827c?auto=format&fit=crop&w=1920&q=80", alt: { en: "Farmer holding freshly harvested fish" } },
  },
  {
    id: "t2",
    name: { en: "Sample Farmer B" },
    location: { en: "Village, District (demo)" },
    role: { en: "First-time fish farmer" },
    quote: {
      en: "I had land and water but no experience. The team helped me plan step by step.",
    },
    story: {
      en: "Demo story: with consultation on pond design and species selection, this first-time farmer started with a manageable composite carp system and a simple record-keeping routine.",
    },
    image: { src: "https://images.unsplash.com/photo-1731552466135-549d9f101794?auto=format&fit=crop&w=1920&q=80", alt: { en: "Healthy fish in a farm pond" } },
  },
  {
    id: "t3",
    name: { en: "Sample Farmer Group C" },
    location: { en: "Block, District (demo)" },
    role: { en: "Self-help group" },
    quote: {
      en: "Training in our own language gave our members real confidence.",
    },
    story: {
      en: "Demo story: a women's self-help group took part in hands-on sessions on feeding and harvesting, and now shares responsibilities for managing a community pond.",
    },
    image: { src: "https://images.unsplash.com/photo-1761529729790-b3cdcc25fe24?auto=format&fit=crop&w=1920&q=80", alt: { en: "Community members casting nets" } },
  },
];
