"use client";

import { useRef, type ReactNode } from "react";
import { useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { cn } from "@/lib/utils";

/** Moves its child vertically as the section scrolls past — a gentle depth effect for images. */
export function Parallax({ children, className, distance = 60 }: { children: ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <m.div style={{ y }} className="absolute inset-[-8%_0]">
        {children}
      </m.div>
    </div>
  );
}
