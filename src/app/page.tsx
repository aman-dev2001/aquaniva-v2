import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { testimonials } from "@/data/testimonials";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { HatcherySection } from "@/components/home/HatcherySection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { SpeciesSection } from "@/components/home/SpeciesSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { StatisticsSection } from "@/components/home/StatisticsSection";
import { Testimonials } from "@/components/home/Testimonials";
import { NewsSection } from "@/components/home/NewsSection";
import { CtaSection } from "@/components/common/CtaSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";

export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  return buildMetadata({ locale, path: "/", title: dict.meta.homeTitle, description: dict.meta.homeDescription });
}

export default async function HomePage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  return (
    <>
      <HeroSection dict={dict} />
      <AboutSection locale={locale} dict={dict} />
      <HatcherySection dict={dict} />
      <ServicesSection locale={locale} dict={dict} />
      <SpeciesSection locale={locale} dict={dict} />
      <ProjectsSection dict={dict} />
      <StatisticsSection locale={locale} dict={dict} />
      <ProductsSection locale={locale} dict={dict} />
      <GallerySection dict={dict} />
      <Testimonials
        items={testimonials.map((t) => ({
          id: t.id,
          name: t.name[locale],
          location: t.location[locale],
          role: t.role[locale],
          quote: t.quote[locale],
          story: t.story[locale],
          image: t.image.src,
          alt: t.image.alt[locale],
          rating: t.rating,
        }))}
        labels={{
          eyebrow: dict.testimonials.eyebrow,
          title: dict.testimonials.title,
          text: dict.testimonials.text,
          demo: dict.common.demoContent,
          demoNote: dict.testimonials.demoNote,
          previous: dict.common.previous,
          next: dict.common.next,
        }}
      />
      <NewsSection locale={locale} dict={dict} />
      <CtaSection
        eyebrow={dict.cta.eyebrow}
        title={dict.cta.title}
        text={dict.cta.text}
        primary={{ label: dict.cta.primary, href: "/contact" }}
        callLabel={dict.cta.call}
        image="https://images.unsplash.com/photo-1607629194620-a9726803827c?auto=format&fit=crop&w=1600&q=75"
      />
    </>
  );
}
