"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectFade, Keyboard, Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-fade";
import type { HeroImage } from "./PageHero";

const DELAY = 4500;
const CIRC = 2 * Math.PI * 25;

/**
 * Full-bleed background slider (Swiper): crossfade, ~4.5s autoplay, infinite loop, arrows + pagination.
 * Slides are absolutely positioned inside a fixed box, so nothing shifts while images change.
 */
export function HeroSwiper({ images, labels }: { images: HeroImage[]; labels: { previous: string; next: string; slide: string } }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [active, setActive] = useState(0);
  const ring = useRef<SVGCircleElement>(null);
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
        onAutoplayTimeLeft={(_, __, progress) => {
          if (ring.current) ring.current.style.strokeDashoffset = String(CIRC * progress);
        }}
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
          <div className="hidden items-center gap-4 sm:flex">
            <p className="text-sm font-semibold text-white tabular-nums">
              {String(active + 1).padStart(2, "0")}
              <span className="text-white/50"> / {String(images.length).padStart(2, "0")}</span>
            </p>
            <span aria-hidden="true" className="h-px w-10 bg-white/40" />
            <p className="max-w-xs truncate text-sm font-medium text-white/80">{images[active]?.caption}</p>
          </div>
          <div className="flex items-center gap-4 max-sm:w-full max-sm:justify-between">
            <div className={`hd-${uid} flex items-center gap-2`} />
            <div className="flex items-center gap-2.5">
              <button type="button" aria-label={labels.previous} className={`hp-${uid} glass grid size-12 place-items-center rounded-full text-white transition-all duration-300 hover:bg-white hover:text-navy`}>
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" aria-label={labels.next} className={`hn-${uid} group relative grid size-14 place-items-center rounded-full text-white`}>
                <svg aria-hidden="true" viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
                  <circle cx="28" cy="28" r="25" fill="none" stroke="rgb(255 255 255 / .25)" strokeWidth="2" />
                  <circle ref={ring} cx="28" cy="28" r="25" fill="none" stroke="url(#hr-${uid})" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={CIRC} strokeDashoffset={CIRC} />
                  <defs>
                    <linearGradient id={`hr-${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8be6df" /><stop offset="1" stopColor="#a7f3d0" /></linearGradient>
                  </defs>
                </svg>
                <span className="grid size-11 place-items-center rounded-full bg-white text-navy transition-transform duration-300 group-hover:scale-105">
                  <ChevronRight className="size-5" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
