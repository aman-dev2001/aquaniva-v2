"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard, Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight, MapPin, Quote, Star } from "lucide-react";
import "swiper/css";
import { cn } from "@/lib/utils";
import { accent } from "@/lib/palette";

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

const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

/** Testimonials: Swiper carousel of quote cards with farm photo, gradient initials avatar and optional genuine rating. */
export function Testimonials({ items, labels }: { items: TestimonialView[]; labels: Labels }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [index, setIndex] = useState(0);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section className="section-y bg-sky-soft relative isolate overflow-hidden" aria-roledescription="carousel" aria-label={labels.title}>
      <Quote aria-hidden="true" className="absolute top-10 right-[6%] -z-10 size-56 rotate-12 text-ocean/[0.05]" />
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4"><span aria-hidden="true" className="h-px w-8 bg-current" />{labels.eyebrow}</p>
            <h2 className="text-[clamp(1.85rem,1.25rem+2.2vw,2.85rem)] leading-[1.12] font-bold tracking-tight">{labels.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">{labels.text}</p>
            <p className="mt-5 inline-flex rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200">{labels.demoNote}</p>
          </div>
          <div className="flex items-center gap-4 lg:justify-end">
            <div className="flex gap-1.5" aria-hidden="true">
              {items.map((it, i) => (
                <span key={it.id} className={cn("h-1.5 rounded-full transition-all duration-500", i === index ? "w-10 bg-gradient-to-r from-ocean to-emerald" : "w-3 bg-navy/15")} />
              ))}
            </div>
            <button type="button" aria-label={labels.previous} className={`tp-${uid} grid size-12 place-items-center rounded-full bg-white text-navy shadow-soft ring-1 ring-line transition-all hover:bg-navy hover:text-white`}>
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" aria-label={labels.next} className={`tn-${uid} grid size-12 place-items-center rounded-full bg-gradient-to-br from-ocean to-aqua text-white shadow-[0_12px_30px_-12px_rgb(8_126_155/.7)] transition-transform hover:scale-105`}>
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="premium-swiper mt-12">
          <Swiper
            modules={[A11y, Autoplay, Keyboard, Navigation]}
            className="!overflow-visible"
            spaceBetween={24}
            slidesPerView={1.05}
            breakpoints={{ 768: { slidesPerView: 1.6 }, 1024: { slidesPerView: 2 } }}
            loop={items.length > 3}
            rewind={items.length <= 3}
            speed={800}
            grabCursor
            watchSlidesProgress
            keyboard={{ enabled: true, onlyInViewport: true }}
            autoplay={reduced ? false : { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            navigation={{ prevEl: `.tp-${uid}`, nextEl: `.tn-${uid}` }}
            onSlideChange={(s) => setIndex(s.realIndex)}
          >
            {items.map((item, i) => {
              const a = accent(i);
              return (
                <SwiperSlide key={item.id} className="!h-auto">
                  <figure className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-line sm:flex-row">
                    <div className="relative aspect-[16/9] shrink-0 sm:aspect-auto sm:w-[38%]">
                      <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 18vw, (min-width: 640px) 35vw, 90vw" quality={65} className="object-cover" />
                      <div aria-hidden="true" className={cn("absolute inset-0 bg-gradient-to-br opacity-30 mix-blend-multiply", a.grad)} />
                      <span className="absolute top-4 left-4 rounded-full bg-white/90 px-2.5 py-1 text-[0.65rem] font-semibold text-slate backdrop-blur">{labels.demo}</span>
                    </div>
                    <div className="relative flex flex-1 flex-col p-6 sm:p-8">
                      <span aria-hidden="true" className={cn("absolute -top-6 right-6 grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white sm:top-6", a.grad, a.glow)}>
                        <Quote className="size-5 fill-current" />
                      </span>
                      {item.rating !== undefined && (
                        <p className="flex gap-0.5" aria-label={`${item.rating} / 5`}>
                          {Array.from({ length: 5 }, (_, k) => (
                            <Star key={k} className={cn("size-4", k < (item.rating ?? 0) ? "fill-amber-400 text-amber-400" : "text-line")} aria-hidden="true" />
                          ))}
                        </p>
                      )}
                      <blockquote className="mt-2 text-lg leading-relaxed font-medium text-navy sm:pr-10">“{item.quote}”</blockquote>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate">{item.story}</p>
                      <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-5">
                        <span aria-hidden="true" className={cn("grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br text-sm font-bold text-white", a.grad)}>{initials(item.name)}</span>
                        <span>
                          <span className="block font-bold text-navy">{item.name}</span>
                          <span className="flex items-center gap-1 text-sm text-slate"><MapPin className="size-3.5" aria-hidden="true" />{item.role} · {item.location}</span>
                        </span>
                      </figcaption>
                    </div>
                  </figure>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
