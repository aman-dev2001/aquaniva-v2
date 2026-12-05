"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

const INTERVAL = 6000;

/** Crossfading hero photo slider: autoplay (pauses on hover, focus, hidden tab or reduced motion), arrows, dots, swipe. */
export function HeroSlides({ slides, labels }: { slides: HeroSlide[]; labels: { previous: string; next: string; pause: string; play: string; region: string } }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const startX = useRef<number | null>(null);
  const count = slides.length;
  const go = useCallback((d: number) => setIndex((i) => (i + d + count) % count), [count]);

  useEffect(() => {
    if (!playing || hover || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) go(1);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [playing, hover, go, count, index]);

  const active = slides[index];
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className="relative size-full"
    >
      <div
        className="absolute inset-0"
        style={{ touchAction: "pan-y" }}
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {slides.map((s, i) => (
          <div key={s.src} aria-hidden={i !== index} className={cn("absolute inset-0 transition-opacity duration-[1100ms] ease-out", i === index ? "opacity-100" : "opacity-0")}>
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              sizes="(min-width: 1024px) 46vw, 92vw"
              quality={72}
              className={cn("object-cover", i === index && "animate-kenburns")}
            />
          </div>
        ))}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/0 to-transparent" />
      </div>

      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
        <p aria-live="polite" className="max-w-[16rem] text-sm font-semibold text-white drop-shadow sm:text-base">{active?.caption}</p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? labels.pause : labels.play} className="grid size-9 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-md transition-colors hover:bg-white hover:text-navy">
            {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className="grid size-9 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-md transition-colors hover:bg-white hover:text-navy">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className="grid size-9 place-items-center rounded-full bg-white text-navy transition-transform hover:scale-105">
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="absolute top-5 left-5 flex gap-1.5 sm:top-7 sm:left-7" role="group" aria-label={labels.region}>
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${i + 1} / ${count}: ${s.caption}`}
            aria-current={i === index}
            className="group relative h-1.5 overflow-hidden rounded-full bg-white/40 transition-all duration-500 hover:bg-white/60"
            style={{ width: i === index ? 40 : 14 }}
          >
            {i === index && <span key={`${index}-${playing && !hover}`} className={cn("absolute inset-0 rounded-full bg-white", playing && !hover && "slide-progress")} style={{ animationDuration: `${INTERVAL}ms` }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
