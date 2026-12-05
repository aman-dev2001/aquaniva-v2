"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  items: { key: string; node: ReactNode }[];
  labels: { previous: string; next: string; region: string };
  /** Tailwind width classes for each slide, mobile-first. */
  itemClassName?: string;
  tone?: "light" | "dark";
}

/**
 * Lightweight carousel built on native horizontal scroll + CSS scroll-snap:
 * touch swipe and trackpad work natively, arrows scroll by one card, and a progress bar
 * shows position. No dependencies; content stays server-rendered.
 */
export function Carousel({ items, labels, itemClassName = "w-[82%] sm:w-[46%] lg:w-[31.5%]", tone = "light" }: Props) {
  const track = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ start: true, end: false, progress: 0 });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4, progress: max > 0 ? el.scrollLeft / max : 1 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const frame = requestAnimationFrame(update);
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.querySelector("li");
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.getBoundingClientRect().width + 24), behavior: "smooth" });
  };

  const btn = cn(
    "grid size-12 place-items-center rounded-full transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-35",
    tone === "light" ? "bg-white text-navy shadow-soft ring-1 ring-line enabled:hover:bg-navy enabled:hover:text-white" : "bg-white/10 text-white ring-1 ring-white/20 enabled:hover:bg-aqua enabled:hover:text-navy-950",
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-label={labels.region}>
      <ul
        ref={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 xl:mx-0 xl:scroll-px-0 xl:px-0"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {items.map((it) => (
          <li key={it.key} className={cn("shrink-0 snap-start", itemClassName)}>
            {it.node}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex items-center gap-6">
        <div className={cn("relative h-[3px] flex-1 overflow-hidden rounded-full", tone === "light" ? "bg-line" : "bg-white/15")}>
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-ocean to-aqua transition-[width] duration-300"
            style={{ width: `${Math.max(12, state.progress * 100)}%` }}
          />
        </div>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => step(-1)} disabled={state.start} aria-label={labels.previous}>
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" className={btn} onClick={() => step(1)} disabled={state.end} aria-label={labels.next}>
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
