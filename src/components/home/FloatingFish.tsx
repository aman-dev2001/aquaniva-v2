import { cn } from "@/lib/utils";

/**
 * Lightweight decorative "3D" fish: an original SVG with gradient shading so it reads as a rounded form,
 * gently swimming with CSS transforms. Zero JS, hidden from assistive tech, still under reduced motion.
 */
export function FloatingFish({ className, flip = false, delay = 0 }: { className?: string; flip?: boolean; delay?: number }) {
  const id = `fish-${flip ? "b" : "a"}`;
  return (
    <div aria-hidden="true" className={cn("pointer-events-none select-none", className)}>
      <div className="animate-swim" style={{ animationDelay: `${delay}s` }}>
        <svg viewBox="0 0 160 90" className={cn("h-auto w-full drop-shadow-[0_18px_22px_rgb(8_126_155/0.28)]", flip && "-scale-x-100")}>
          <defs>
            <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5fd6cf" />
              <stop offset="0.55" stopColor="#1aa8b4" />
              <stop offset="1" stopColor="#086f8c" />
            </linearGradient>
            <radialGradient id={`${id}-shine`} cx="0.35" cy="0.3" r="0.55">
              <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${id}-fin`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#20b8b0" />
              <stop offset="1" stopColor="#087e9b" />
            </linearGradient>
          </defs>
          {/* tail */}
          <g className="animate-tail" style={{ transformOrigin: "118px 45px" }}>
            <path d="M116 45 L154 18 Q146 45 154 72 Z" fill={`url(#${id}-fin)`} />
          </g>
          {/* dorsal & pelvic fins */}
          <path d="M58 22 Q76 2 98 18 Q80 20 70 28 Z" fill={`url(#${id}-fin)`} opacity="0.9" />
          <path d="M70 66 Q80 82 94 74 Q84 68 80 62 Z" fill={`url(#${id}-fin)`} opacity="0.85" />
          {/* body */}
          <path d="M10 46 C22 18 60 10 92 16 C108 19 118 32 122 45 C118 58 108 71 92 74 C60 80 22 72 10 46 Z" fill={`url(#${id}-body)`} />
          <path d="M10 46 C22 18 60 10 92 16 C108 19 118 32 122 45 C118 58 108 71 92 74 C60 80 22 72 10 46 Z" fill={`url(#${id}-shine)`} />
          {/* scale hint & gill */}
          <path d="M40 30 Q48 46 40 62" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M60 30 Q66 46 60 62 M78 30 Q84 46 78 62" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* eye */}
          <circle cx="26" cy="41" r="5" fill="#fff" />
          <circle cx="25" cy="41" r="2.6" fill="#0b2538" />
          <circle cx="24" cy="40" r="0.9" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}

/** Rising bubbles, CSS only. */
export function Bubbles({ className }: { className?: string }) {
  const bubbles = [
    { left: "8%", size: 10, delay: 0, dur: 5.5 },
    { left: "28%", size: 6, delay: 1.6, dur: 4.6 },
    { left: "46%", size: 14, delay: 0.8, dur: 6.2 },
    { left: "64%", size: 8, delay: 2.4, dur: 5 },
    { left: "82%", size: 11, delay: 3.2, dur: 5.8 },
  ];
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="animate-bubble absolute bottom-0 rounded-full border border-white/80 bg-white/40 shadow-[inset_-2px_-2px_4px_rgb(8_126_155/0.25)] backdrop-blur-[1px]"
          style={{ left: b.left, width: b.size, height: b.size, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s` }}
        />
      ))}
    </div>
  );
}
