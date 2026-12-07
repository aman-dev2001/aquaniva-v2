import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Breadcrumb, type Crumb } from "./Breadcrumb";
import { HeroSwiper } from "./HeroSwiper";

export interface HeroImage {
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position, e.g. "center 30%". */
  position?: string;
}

interface Props {
  title: ReactNode;
  lead?: string;
  eyebrow?: string;
  crumbs?: Crumb[];
  /** One image = static photo; several = autoplaying Swiper slider. */
  images: HeroImage[];
  /** Text placement — varied per page so heroes don't feel identical. */
  align?: "left" | "center" | "bottom";
  children?: ReactNode;
  /** Optional extra content on the right (desktop), e.g. stat cards. */
  aside?: ReactNode;
  sliderLabels?: { previous: string; next: string; slide: string };
}

const DEFAULT_LABELS = { previous: "Previous image", next: "Next image", slide: "Show image" };

/** Immersive, edge-to-edge, full-screen photographic hero with text over a subtle dark gradient. */
export function PageHero({ title, lead, eyebrow, crumbs, images, align = "left", children, aside, sliderLabels = DEFAULT_LABELS }: Props) {
  const multi = images.length > 1;
  const first = images[0];
  const center = align === "center";

  return (
    <section className="relative isolate flex min-h-[100svh] overflow-hidden bg-navy-950 text-white">
      {/* background */}
      <div className="absolute inset-0">
        {multi ? (
          <HeroSwiper images={images} labels={sliderLabels} />
        ) : first ? (
          <Image src={first.src} alt={first.alt} fill priority sizes="100vw" quality={72} className="hero-static-img object-cover" style={{ objectPosition: first.position ?? "center" }} />
        ) : null}
      </div>
      {/* readability overlays (above the photos, below the text) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        {center ? (
          <div className="absolute inset-0 bg-gradient-to-b from-[#052a35]/70 via-[#053742]/55 to-[#052a35]/75" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-[#041d26]/90 via-[#053742]/60 to-[#076e88]/10 max-lg:bg-[#041d26]/60 max-lg:bg-none" />
        )}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#041d26]/60 to-transparent" />
        <div className="absolute -top-40 -left-40 size-[36rem] rounded-full bg-aqua/20 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy-950/75 to-transparent" />
      </div>

      {/* content */}
      <div
        className={cn(
          "pointer-events-none relative z-10 flex w-full pt-[calc(var(--header-h)+2rem)] pb-28 sm:pb-32",
          align === "bottom" ? "items-end" : "items-center",
        )}
      >
        <div className={cn("container-x grid w-full items-center gap-12", Boolean(aside) && "lg:grid-cols-[1.25fr_0.75fr]")}>
          <div className={cn("pointer-events-auto max-w-3xl", center && "mx-auto flex flex-col items-center text-center")}>
            {crumbs && <div className="animate-rise"><Breadcrumb items={crumbs} tone="light" /></div>}
            {eyebrow && (
              <p className={cn("hero-eyebrow animate-rise mt-7 inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] uppercase [animation-delay:60ms]")}>
                <span aria-hidden="true" className="h-px w-8 bg-current" />
                {eyebrow}
                {center && <span aria-hidden="true" className="h-px w-8 bg-current" />}
              </p>
            )}
            <h1 className={cn("mt-5 text-[clamp(2.4rem,1.4rem+4.4vw,5rem)] leading-[1.04] font-extrabold tracking-tight text-balance text-white drop-shadow-[0_2px_24px_rgb(0_0_0/0.25)]", !eyebrow && "mt-7")}>
              {title}
            </h1>
            {lead && <p className="animate-rise mt-6 max-w-2xl text-[clamp(1.02rem,0.95rem+0.4vw,1.25rem)] leading-relaxed text-white/85 [animation-delay:220ms]">{lead}</p>}
            {children && <div className={cn("animate-rise mt-9 w-full sm:w-auto [animation-delay:300ms]", center && "flex justify-center")}>{children}</div>}
          </div>
          {aside && <div className="animate-rise pointer-events-auto hidden lg:block [animation-delay:360ms]">{aside}</div>}
        </div>
      </div>

      {!multi && first?.caption && <p className="absolute right-0 bottom-8 left-0 z-10 container-x text-right text-sm text-white/70">{first.caption}</p>}
    </section>
  );
}

/** Animated multi-line heading helper: each line slides up. */
export function HeroTitle({ lines, highlight }: { lines: string[]; highlight?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="line">
          <span className={cn(i === highlight && "text-gradient-lagoon")} style={{ animationDelay: `${i * 110}ms` }}>{l}</span>
        </span>
      ))}
    </>
  );
}

/** CTA group: stacks full-width on mobile. */
export function HeroActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>*]:max-sm:w-full">{children}</div>;
}
