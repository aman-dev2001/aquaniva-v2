# AquaNiva Fisheries — Marketing Website

A premium, light-themed, English-only public marketing website for a fisheries and aquaculture organisation, built with **Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Framer Motion and Lucide icons**.

> **Everything organisation-specific is a placeholder.** The name "AquaNiva Fisheries", phone, email, address, logo, team, testimonials, articles and statistics must be replaced with verified details before launch. See *Before going live* below.

---

## Quick start

```bash
npm install
cp .env.example .env.local     # set NEXT_PUBLIC_SITE_URL and (later) CONTACT_WEBHOOK_URL / NEWSLETTER_WEBHOOK_URL
npm run dev                    # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (all content pages are pre-rendered) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (next/core-web-vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |

Requires Node.js 20.9+.

---

## Navigation

The header holds only: **Logo · Home · About Us · Our Solutions · Fish Species · My Projects** and a blue **Contact Us** button (opens `/contact`). No dropdowns. Gallery, Products and Insights are linked from the footer. Below 1024px the header becomes a hamburger that opens a full-height drawer.

## Pages

Every page (including detail pages, legal pages and the 404) opens with an **edge-to-edge, full-screen (`100svh`) photographic hero**: heading, subtitle and CTAs sit on the photo over a subtle dark gradient. Pages with several photos use a **Swiper.js** slider (crossfade, 4.5 s autoplay, infinite loop, arrows, pagination, swipe and keyboard); single-photo pages get a slow zoom. Hero photos per page live in `src/data/hero-images.ts`. Text placement varies (`align`: left, center, bottom) so pages stay distinct. The header is transparent with white text over the hero and turns into a white bar on scroll.


| Route | Content |
|---|---|
| `/` | Full-screen photo slider hero (4 slides) · About · Sustainable Fish Hatchery · Solutions · Fish Species (slider) · My Projects (asymmetric grid) · ocean-blue statistics band · Products (slider) · Gallery mosaic with lightbox · Testimonials (swipe) · Insights. No contact section — the Contact Us button goes to `/contact` |
| `/about` | Story with overlapping photos and parallax · Mission & Vision gradient cards + objectives · Journey timeline · Achievements counters · Why Choose Us + values · Sustainable practices (dark band) · Team · CTA |
| `/solutions`, `/solutions/[slug]` | Consultancy, Hatchery Management, Pond Development, Fish Seed Supply, Water Quality Management, Technical Support |
| `/species`, `/species/[slug]` | Rohu, Catla, Mrigal, Tilapia, Pangasius, Common Carp |
| `/products`, `/products/[slug]` | Seeds, Fingerlings, Fresh Fish, Feed, Equipment (showcase with enquiry links, no checkout). Linked from the home page and footer |
| `/projects`, `/projects/[slug]` | My Projects: 6 clearly marked **sample** projects, category filter, detail pages with outcomes |
| `/gallery` | Featured slider, then category filter, masonry grid and lightbox (linked from the footer) |
| `/news`, `/news/[slug]` | Articles ("Insights" in the footer) |
| `/contact` | Dedicated contact page: hero with phone/email buttons, details, map placeholder, enquiry form. `?type=` and `?subject=` pre-fill it |
| `/privacy-policy`, `/terms` | Template text (needs legal review) |

---

## Project structure

```
src/
  app/                   # one folder per route; layout.tsx is the root layout
    api/contact/route.ts # contact form endpoint
    sitemap.ts robots.ts icon.svg globals.css
  components/
    layout/   Navbar, MobileMenu, Footer (one footer for every page: newsletter, links, gallery thumbnails)
    common/   Button, SectionHeading, PageHero, HeroSwiper, Carousel, CtaSection, Parallax, Breadcrumb, Reveal, Carousel, AnimatedCounter, …
    home/     HeroSection, FloatingFish, ProjectsSection, AboutSection, HatcherySection, ServicesSection, SpeciesSection,
              ProductsSection, GallerySection, HomeGallery, StatisticsSection, Testimonials,
              NewsSection, TeamSection
    species/ products/ services/ projects/ contact/ news/ gallery/ forms/
  config/site.ts         # ← organisation name, phone, email, address, socials, map
  data/                  # ← hero-images, species, products, services, projects, stats, team, testimonials, articles, gallery, legal
  i18n/dictionaries/en.ts# ← all UI copy in one file
  lib/                   # seo, utils, validations, image-loader
  fonts/                 # self-hosted Plus Jakarta Sans
```

---

## Before going live (integration checklist)

1. **Organisation details:** edit `src/config/site.ts`. Once verified, set `publishContactInStructuredData: true` to include them in Organization JSON-LD.
2. **Colours:** tokens live at the top of `src/app/globals.css`: Navy `#0B2538`, Ocean Blue `#087E9B`, Aqua `#20B8B0`, Emerald `#0F9F6E`, Sky Blue `#38B6E8`, Coral accent `#FF7A5C`, Deep Teal `#053742`, off-white `#FAFBFA`. Gradients (`bg-ocean-grad`, `bg-lagoon-grad`, `bg-deep-grad`, `bg-sky-soft`) and glass (`glass`, `glass-light`) are utilities there too. Cards cycle through the accent palette in `src/lib/palette.ts`.
3. **Logo:** replace `LogoMark` in `src/components/common/Logo.tsx` and `src/app/icon.svg`.
4. **Newsletter (footer):** set `NEWSLETTER_WEBHOOK_URL` (Mailchimp/Brevo/Zapier). Until then `/api/newsletter` returns 503 and the form says sign-up isn't connected — it never fakes a subscription.
5. **Contact form:** set `CONTACT_WEBHOOK_URL` to an endpoint that accepts JSON. Until then the form validates and shows an honest "not yet connected" message (the API returns 503). It never shows a false success.
6. **Statistics:** `src/data/stats.ts` holds **sample** figures (years, species, tonnes per year, customers). Replace them with verified numbers and set `statsAreSample = false` to remove the "sample figures" notes.
7. **Projects:** `src/data/projects.ts` holds sample projects (locations say "(sample)"). Replace them with real ones and remove `projectsSection.sampleNote` from the dictionary.
8. **Testimonials and team:** clearly marked demo content. Replace with real people, with consent.
9. **Articles:** `src/data/articles.ts` holds sample articles. Remove the "Demo content" note in `src/app/news/[slug]/page.tsx` once they are real.
10. **Map:** paste a Google Maps embed `src` into `siteConfig.contact.mapEmbedUrl`.
11. **Legal pages:** have `src/data/legal.ts` reviewed and set the "last updated" date.
12. **Domain:** set `NEXT_PUBLIC_SITE_URL` in production (canonical URLs, sitemap, Open Graph).

---

## Technical notes

- **Rendering:** Server Components by default. Client components: navbar and mobile menu, carousels, home gallery and lightbox (code-split, loads on first click), gallery filter, animated counters, news filter, share links, contact form, WhatsApp button.
- **Carousels:** one shared Swiper-based `Carousel` (species, products, gallery featured) plus the testimonial slider: circular arrows, slide counter + progress bar, autoplay, loop/rewind, keyboard and swipe; slides not fully in view are slightly scaled down and faded.
- **Scroll animation layer (GSAP + ScrollTrigger + Lenis):** `src/components/common/ScrollAnimations.tsx`, mounted once in the root layout. It only animates existing elements:
  - Lenis smooth scrolling (synced with GSAP's ticker; paused while the mobile menu or lightbox locks the page)
  - `<Reveal>` blocks fade / slide / scale in with their existing stagger delays; section headings (eyebrow → title → intro) and card grids stagger in
  - `<Parallax>` image frames drift and open with a soft clip reveal; hero backgrounds drift and hero text eases away; decorative blobs float
  - on screens ≥ 1024px the hero is pinned and the next section slides over it; dark colour bands widen as they enter; the About timeline line draws while scrolling
  - everything is rebuilt per route in a `gsap.context` and reverted on navigation; `prefers-reduced-motion` disables smooth scrolling and all motion (content stays visible). An inline script hides reveal targets before first paint only when motion is allowed, with a failsafe if scripts don't load.
- **Hero slider:** Swiper 12 (Autoplay, EffectFade, Navigation, Pagination, Keyboard, A11y modules only). Autoplay is off under reduced motion.
- **Animation:** Framer Motion (`LazyMotion` + `m`, `reducedMotion="user"`): staggered scroll reveals (`Reveal`), image parallax (`Parallax`), nav underline, mobile drawer, lightbox and counters. The hero entrance, floating fish, bubbles and card tilt are pure CSS transforms. All motion stops under `prefers-reduced-motion`.
- **Page transitions:** a CSS fade in `src/app/template.tsx` replays on each navigation.
- **3D:** deliberately light. The floating fish is an original shaded SVG. Image cards get a gentle perspective tilt on hover. There is no WebGL and no 3D library.
- **Images:** `next/image` with explicit `sizes`, aspect-ratio containers (no layout shift) and `priority` only on each page's hero.
- **SEO:** unique titles and descriptions, canonical URLs, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`, breadcrumbs, JSON-LD (Organization, WebSite, BreadcrumbList, Product, Service, FAQPage, Article). No fake reviews, ratings, prices or addresses are emitted.
- **Accessibility:** skip link, landmarks, focus-trapped mobile menu (Escape closes), keyboard lightbox, labelled form fields with announced errors, AA-contrast text tints.

---

## Photography

Photos load from **Unsplash** (free licence) and **Wikimedia Commons** (attribution shown on species and product pages). URLs live in `src/data/` and a few section components.

- **Replace before launch** with photos of your own farms, hatchery, team and products (put them in `public/images/` and change the `src`).
- **Mrigal** uses a stand-in photo; no free-licence photo of *Cirrhinus mrigala* was available.
- **Team and testimonials** intentionally use initial avatars and farm photos, not stock portraits of strangers.
- Photos need an internet connection.
