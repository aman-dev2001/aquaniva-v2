import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Delay in seconds — pass i * 0.06 for staggered grids. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
  /** Direction the element rises from. */
  from?: "up" | "left" | "right" | "scale";
}

/**
 * Scroll reveal marker. Renders the same element and classes as before; the motion itself is run by
 * GSAP ScrollTrigger in <ScrollAnimations />. Without JS or with reduced motion, content is simply visible.
 */
export function Reveal({ children, delay = 0, className, as: Tag = "div", from = "up" }: RevealProps) {
  return (
    <Tag className={className} data-reveal={from} data-reveal-delay={delay || undefined}>
      {children}
    </Tag>
  );
}
