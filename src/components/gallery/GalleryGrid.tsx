"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { Expand } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LightboxItem } from "./Lightbox";

// The lightbox is only needed after a click, so it is split into its own chunk.
const Lightbox = dynamic(() => import("./Lightbox").then((mod) => mod.Lightbox), { ssr: false });

export interface GalleryView extends LightboxItem {
  category: string;
  thumb: string;
}

interface Props {
  items: GalleryView[];
  categories: { key: string; label: string }[];
  labels: { all: string; filter: string; open: string; close: string; previous: string; next: string; of: string; showing: string };
}

export function GalleryGrid({ items, categories, labels, showFilter = true }: Props & { showFilter?: boolean }) {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<number | null>(null);
  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);
  const close = useCallback(() => setActive(null), []);
  const tabs = [{ key: "all", label: labels.all }, ...categories];

  return (
    <>
      {showFilter && (
      <>
      <div role="group" aria-label={labels.filter} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            aria-pressed={filter === t.key}
            onClick={() => setFilter(t.key)}
            className={cn(
              "shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
              filter === t.key ? "bg-navy text-white shadow-soft" : "bg-mist text-navy ring-1 ring-line hover:bg-ocean-50",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm text-slate" aria-live="polite">{labels.showing} {visible.length} {labels.of} {items.length}</p>
      </>
      )}

      <m.ul layout className={cn(showFilter && "mt-8", "columns-1 gap-5 sm:columns-2 lg:columns-3")}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item, i) => (
            <m.li
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${labels.open}: ${item.alt}`}
                className="group relative block w-full overflow-hidden rounded-[var(--radius-card)] bg-mist"
              >
                <Image
                  src={item.thumb}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  quality={70}
                  className="h-auto w-full transition-transform duration-700 ease-out-soft group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-navy-950/80 via-transparent to-transparent p-5 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-sm font-semibold text-white">{item.caption}</span>
                  <Expand className="size-5 text-white" aria-hidden="true" />
                </span>
              </button>
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>

      <AnimatePresence>
        {active !== null && <Lightbox items={visible} index={active} onClose={close} onNavigate={setActive} labels={labels} />}
      </AnimatePresence>
    </>
  );
}
