"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ChevronLeft, ChevronRight, MapPin, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TestimonialView {
  id: string;
  name: string;
  location: string;
  role: string;
  quote: string;
  story: string;
  image: string;
  alt: string;
  /** Only shown when a genuine rating exists. */
  rating?: number;
}

interface Labels {
  eyebrow: string;
  title: string;
  text: string;
  demo: string;
  demoNote: string;
  previous: string;
  next: string;
}

export function Testimonials({ items, labels }: { items: TestimonialView[]; labels: Labels }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const count = items.length;
  const go = (delta: number) => setState(([i]) => [(i + delta + count) % count, delta]);
  const item = items[index];
  const startX = useRef<number | null>(null);
  if (!item) return null;

  return (
    <section className="section-y relative overflow-hidden bg-mist" aria-roledescription="carousel" aria-label={labels.title}>
      <div className="container-x grid gap-12 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-4"><span aria-hidden="true" className="h-px w-8 bg-current" />{labels.eyebrow}</p>
          <h2 className="text-[clamp(1.85rem,1.25rem+2.2vw,2.85rem)] leading-[1.12] font-bold tracking-tight">{labels.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate">{labels.text}</p>
          <p className="mt-6 inline-flex rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200">{labels.demoNote}</p>
          <div className="mt-10 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className="grid size-12 place-items-center rounded-full bg-white text-navy shadow-soft ring-1 ring-line transition-colors hover:bg-navy hover:text-white">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={labels.next} className="grid size-12 place-items-center rounded-full bg-navy text-white shadow-soft transition-colors hover:bg-navy-900">
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
            <div className="ml-2 flex" role="tablist" aria-label={labels.title}>
              {items.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`${i + 1} / ${count}`}
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  className="group grid h-11 min-w-6 place-items-center px-1"
                >
                  <span aria-hidden="true" className={cn("block h-2 rounded-full transition-all duration-500", i === index ? "w-8 bg-aqua" : "w-2 bg-navy/20 group-hover:bg-navy/40")} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative" aria-live="polite">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <m.figure
              key={item.id}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid overflow-hidden rounded-[2rem] bg-white shadow-lift ring-1 ring-line md:grid-cols-[0.85fr_1.15fr]"
              aria-roledescription="slide"
              onPointerDown={(e) => { startX.current = e.clientX; }}
              onPointerUp={(e) => {
                if (startX.current === null) return;
                const dx = e.clientX - startX.current;
                startX.current = null;
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              }}
              style={{ touchAction: "pan-y" }}
            >
              <div className="relative min-h-56 md:min-h-full">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 30vw, 100vw" quality={70} className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
                <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate backdrop-blur">{labels.demo}</span>
              </div>
              <div className="relative p-7 sm:p-10">
                <Quote className="size-11 text-aqua/30" aria-hidden="true" />
                {item.rating !== undefined && (
                  <p className="mt-3 flex gap-0.5" aria-label={`${item.rating} / 5`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className={cn("size-4", i < (item.rating ?? 0) ? "fill-amber-400 text-amber-400" : "text-line")} aria-hidden="true" />
                    ))}
                  </p>
                )}
                <blockquote className="mt-3 text-xl leading-snug font-semibold tracking-tight text-ink sm:text-2xl">“{item.quote}”</blockquote>
                <p className="mt-4 leading-relaxed text-slate">{item.story}</p>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-6">
                  <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-ocean to-aqua text-lg font-bold text-white ring-4 ring-ocean-50">
                    {item.name.split(" ").filter(Boolean).slice(-1)[0]?.charAt(0) ?? "•"}
                  </span>
                  <span>
                    <span className="block text-lg font-bold text-ink">{item.name}</span>
                    <span className="block text-sm text-slate">{item.role}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-sm text-ocean-ink"><MapPin className="size-3.5" aria-hidden="true" />{item.location}</span>
                  </span>
                </figcaption>
              </div>
            </m.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
