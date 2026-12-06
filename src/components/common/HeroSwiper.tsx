"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectFade, Keyboard, Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-fade";
import type { HeroImage } from "./PageHero";

const DELAY = 4500;

/**
 * Full-bleed background slider (Swiper): crossfade, ~4.5s autoplay, infinite loop, arrows + pagination.
 * Slides are absolutely positioned inside a fixed box, so nothing shifts while images change.
 */
export function HeroSwiper({ images, labels }: { images: HeroImage[]; labels: { previous: string; next: string; slide: string } }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [active, setActive] = useState(0);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <>
      <Swiper
        modules={[A11y, Autoplay, EffectFade, Keyboard, Navigation, Pagination]}
        className="hero-swiper !absolute inset-0 size-full"
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1200}
        loop
        allowTouchMove
        keyboard={{ enabled: true, onlyInViewport: true }}
        autoplay={reduced ? false : { delay: DELAY, disableOnInteraction: false, pauseOnMouseEnter: false }}
        navigation={{ prevEl: `.hp-${uid}`, nextEl: `.hn-${uid}` }}
        pagination={{
          el: `.hd-${uid}`,
          clickable: true,
          bulletClass: "hero-dot",
          bulletActiveClass: "hero-dot-active",
          renderBullet: (i, cls) => `<button type="button" class="${cls}" aria-label="${labels.slide} ${i + 1}"><span></span></button>`,
        }}
        a11y={{ prevSlideMessage: labels.previous, nextSlideMessage: labels.next }}
        onSlideChange={(s) => setActive(s.realIndex)}
      >
        {images.map((img, i) => (
          <SwiperSlide key={img.src} className="!h-full">
            <div className="relative size-full overflow-hidden bg-navy">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : "eager"}
                sizes="100vw"
                quality={72}
                className="hero-slide-img object-cover"
                style={{ objectPosition: img.position ?? "center" }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* controls */}
      <div className="absolute inset-x-0 bottom-6 z-20 sm:bottom-9">
        <div className="container-x flex items-center justify-between gap-4">
          <p className="hidden max-w-xs truncate text-sm font-medium text-white/80 sm:block">{images[active]?.caption}</p>
          <div className="flex items-center gap-4 max-sm:w-full max-sm:justify-between">
            <div className={`hd-${uid} flex items-center gap-2`} />
            <div className="flex gap-2">
              <button type="button" aria-label={labels.previous} className={`hp-${uid} grid size-11 place-items-center rounded-full border border-white/35 text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-navy`}>
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" aria-label={labels.next} className={`hn-${uid} grid size-11 place-items-center rounded-full bg-white text-navy transition-transform duration-300 hover:scale-105`}>
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
