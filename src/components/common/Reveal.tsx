"use client";

import type { ReactNode } from "react";
import * as m from "framer-motion/m";

interface RevealProps {
  children: ReactNode;
  /** Delay in seconds — pass i * 0.06 for staggered grids. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
  /** Direction the element rises from. */
  from?: "up" | "left" | "right" | "scale";
}

const offsets = {
  up: { y: 28 },
  left: { x: -36 },
  right: { x: 36 },
  scale: { scale: 0.94 },
} as const;

/**
 * Scroll reveal (Framer Motion, whileInView, plays once). MotionConfig reducedMotion="user"
 * turns the movement off for people who prefer reduced motion.
 */
export function Reveal({ children, delay = 0, className, as = "div", from = "up" }: RevealProps) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
