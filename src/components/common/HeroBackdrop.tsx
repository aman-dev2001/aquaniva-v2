import { cn } from "@/lib/utils";
import { Bubbles } from "@/components/home/FloatingFish";

/** Shared, lightweight animated backdrop for heroes: drifting light blobs, faint contour lines, bubbles and a wave edge. */
export function HeroBackdrop({ className, bubbles = true, wave = true }: { className?: string; bubbles?: boolean; wave?: boolean }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <div className="animate-drift absolute -top-40 -right-32 size-[38rem] rounded-full bg-aqua/12 blur-3xl" />
      <div className="animate-drift absolute top-1/3 -left-40 size-[28rem] rounded-full bg-ocean/[0.08] blur-3xl [animation-delay:-6s]" />
      <svg className="absolute top-0 right-0 h-full w-2/3 text-ocean/[0.06]" viewBox="0 0 600 600" preserveAspectRatio="xMaxYMid slice" fill="none" stroke="currentColor" strokeWidth="1.4">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M0 ${120 + i * 60} C150 ${80 + i * 60} 300 ${170 + i * 60} 450 ${120 + i * 60} S600 ${90 + i * 60} 700 ${130 + i * 60}`} />
        ))}
      </svg>
      {bubbles && <Bubbles className="bottom-10 left-[8%] h-56 w-40 max-sm:hidden" />}
      {wave && (
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-14 w-full text-canvas sm:h-20">
          <path d="M0 64c120 22 240 34 360 26S600 50 720 46s240 14 360 26 240 10 360-8v56H0Z" fill="currentColor" />
        </svg>
      )}
    </div>
  );
}

/** Small animated "scroll" cue for full-screen heroes. */
export function ScrollCue({ label = "Scroll" }: { label?: string }) {
  return (
    <div aria-hidden="true" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold tracking-[0.25em] text-slate uppercase lg:flex">
      <span className="grid h-10 w-6 justify-center rounded-full border-2 border-navy/20 pt-2">
        <span className="animate-scroll-cue block h-2 w-1 rounded-full bg-ocean" />
      </span>
      {label}
    </div>
  );
}
