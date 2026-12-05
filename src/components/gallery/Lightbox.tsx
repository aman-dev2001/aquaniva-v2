"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import * as m from "framer-motion/m";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

interface Props {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  labels: { close: string; previous: string; next: string; of: string };
}

export function Lightbox({ items, index, onClose, onNavigate, labels }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const count = items.length;

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % count);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + count) % count);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, count, onClose, onNavigate]);

  if (!item) return null;
  const btn = "grid size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white hover:text-navy";

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-[80] flex flex-col bg-navy-950/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between p-4 text-sm text-white/70 sm:p-6">
        <span className="tabular-nums">{index + 1} {labels.of} {count}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={labels.close} className={btn}><X className="size-5" aria-hidden="true" /></button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <m.figure
          key={item.id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-h-full w-full max-w-5xl flex-col items-center"
        >
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(min-width: 1024px) 1024px, 100vw"
            quality={80}
            className="h-auto max-h-[72vh] w-auto rounded-xl object-contain"
          />
          <figcaption className="mt-4 text-center text-white/80">{item.caption}</figcaption>
        </m.figure>
        <button type="button" onClick={() => onNavigate((index - 1 + count) % count)} aria-label={labels.previous} className={`${btn} absolute left-3 sm:left-6`}><ChevronLeft className="size-6" aria-hidden="true" /></button>
        <button type="button" onClick={() => onNavigate((index + 1) % count)} aria-label={labels.next} className={`${btn} absolute right-3 sm:right-6`}><ChevronRight className="size-6" aria-hidden="true" /></button>
      </div>
      <div className="h-6" />
    </m.div>
  );
}
