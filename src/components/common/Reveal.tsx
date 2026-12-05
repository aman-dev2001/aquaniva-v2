import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  /** Stagger offset in seconds-equivalent (0–0.3); shifts where in the scroll range the reveal plays. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}

/**
 * Scroll-triggered fade-up with zero JavaScript, using CSS scroll-driven animations
 * (`animation-timeline: view()`). Browsers without support — and users who prefer
 * reduced motion — simply see the content, so nothing is ever hidden.
 * Framer Motion is reserved for interactive components (menus, carousel, lightbox, filters).
 */
export function Reveal({ children, delay = 0, className, as: Tag = "div" }: RevealProps) {
  return (
    <Tag className={cn("reveal", className)} style={{ "--reveal-offset": `${Math.round(delay * 100)}%` } as CSSProperties}>
      {children}
    </Tag>
  );
}
