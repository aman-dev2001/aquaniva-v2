"use client";

import { useId, useState, type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard, Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "swiper/css";
import { cn } from "@/lib/utils";

type PerView = { base: number; sm?: number; lg?: number; xl?: number };

interface Props {
  items: { key: string; node: ReactNode }[];
  labels: { previous: string; next: string; region: string };
  /** Slides visible per breakpoint; fractions let the next card peek in on purpose. */
  perView?: PerView;
  tone?: "light" | "dark";
  /** Centre mode: the active slide is full size, neighbours are scaled down and faded. */
  centered?: boolean;
  loop?: boolean;
  autoplay?: number | false;
  gap?: number;
}

/**
 * Premium Swiper carousel shared by species, products and gallery: circular arrows,
 * a progress bar with a slide counter, keyboard + swipe, optional autoplay and loop,
 * and a subtle scale/opacity treatment on slides that aren't fully in view.
 */
export function Carousel({ items, labels, perView = { base: 1.12, sm: 2.1, lg: 3 }, tone = "light", centered = false, loop = false, autoplay = 5500, gap = 24 }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [index, setIndex] = useState(0);
  const count = items.length;
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dark = tone === "dark";
  const breakpoints: Record<number, { slidesPerView: number }> = {};
  if (perView.sm) breakpoints[640] = { slidesPerView: perView.sm };
  if (perView.lg) breakpoints[1024] = { slidesPerView: perView.lg };
  if (perView.xl) breakpoints[1280] = { slidesPerView: perView.xl };
  const btn = cn(
    "grid size-12 place-items-center rounded-full transition-all duration-300 disabled:opacity-35 [&.swiper-button-disabled]:opacity-35",
    dark ? "bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-md hover:bg-white hover:text-navy" : "bg-white text-navy shadow-soft ring-1 ring-line hover:bg-gradient-to-br hover:from-ocean hover:to-aqua hover:text-white hover:ring-transparent",
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-label={labels.region} className={cn("premium-swiper", centered && "premium-swiper-centered")}>
      <Swiper
        modules={[A11y, Autoplay, Keyboard, Navigation]}
        className="!overflow-visible"
        spaceBetween={gap}
        slidesPerView={perView.base}
        centeredSlides={centered}
        breakpoints={breakpoints}
        loop={loop}
        rewind={!loop}
        speed={700}
        grabCursor
        watchSlidesProgress
        keyboard={{ enabled: true, onlyInViewport: true }}
        autoplay={autoplay && !reduced ? { delay: autoplay, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
        navigation={{ prevEl: `.cp-${uid}`, nextEl: `.cn-${uid}` }}
        a11y={{ prevSlideMessage: labels.previous, nextSlideMessage: labels.next }}
        onSlideChange={(s) => setIndex(s.realIndex)}
      >
        {items.map((item) => (
          <SwiperSlide key={item.key} className="!h-auto">
            {item.node}
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-9 flex items-center gap-6">
        <p className={cn("shrink-0 text-sm font-semibold tabular-nums", dark ? "text-white" : "text-navy")}>
          {String(index + 1).padStart(2, "0")}
          <span className={dark ? "text-white/50" : "text-slate"}> / {String(count).padStart(2, "0")}</span>
        </p>
        <div className={cn("relative h-[3px] flex-1 overflow-hidden rounded-full", dark ? "bg-white/15" : "bg-line")}>
          <span
            className={cn("absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ease-out-soft", dark ? "bg-gradient-to-r from-aqua to-sky" : "bg-gradient-to-r from-ocean via-aqua to-emerald")}
            style={{ width: `${((index + 1) / count) * 100}%` }}
          />
        </div>
        <div className="flex shrink-0 gap-3">
          <button type="button" aria-label={labels.previous} className={cn(`cp-${uid}`, btn)}>
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" aria-label={labels.next} className={cn(`cn-${uid}`, btn)}>
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
