"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Expand } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LightboxItem } from "@/components/gallery/Lightbox";

const Lightbox = dynamic(() => import("@/components/gallery/Lightbox").then((mod) => mod.Lightbox), { ssr: false });

export interface HomeGalleryItem extends LightboxItem {
  thumb: string;
  label: string;
}

// Creative mosaic: the first tile is large, others fill around it.
const spans = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-2 row-span-1 max-lg:hidden",
];

export function HomeGallery({ items, labels }: { items: HomeGalleryItem[]; labels: { open: string; close: string; previous: string; next: string; of: string } }) {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  return (
    <>
      <ul className="grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 lg:auto-rows-[13rem] lg:grid-cols-4">
        {items.slice(0, spans.length).map((item, i) => (
          <li key={item.id} className={cn(spans[i])}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${labels.open}: ${item.alt}`}
              className="group relative block size-full overflow-hidden rounded-[1.25rem] bg-surface"
            >
              <Image
                src={item.thumb}
                alt={item.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                quality={70}
                className="object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.07]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <span className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between gap-3 text-left opacity-0 transition-all duration-500 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span className="text-sm font-semibold text-white">{item.label}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/90 text-navy"><Expand className="size-4" aria-hidden="true" /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {active !== null && <Lightbox items={items.slice(0, spans.length)} index={active} onClose={close} onNavigate={setActive} labels={labels} />}
      </AnimatePresence>
    </>
  );
}
