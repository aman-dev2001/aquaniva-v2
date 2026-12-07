import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Image frame whose content drifts vertically as it scrolls past (driven by GSAP in <ScrollAnimations />). */
export function Parallax({ children, className, distance = 60 }: { children: ReactNode; className?: string; distance?: number }) {
  return (
    <div className={cn("relative overflow-hidden", className)} data-parallax={distance}>
      <div className="absolute inset-[-8%_0]" data-parallax-inner>
        {children}
      </div>
    </div>
  );
}
