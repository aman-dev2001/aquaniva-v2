import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Breadcrumb, type Crumb } from "./Breadcrumb";
import { HeroBackdrop, ScrollCue } from "./HeroBackdrop";
import { FloatingFish } from "@/components/home/FloatingFish";

type Img = { src: string; alt: string };

interface Props {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  eyebrow?: string;
  /** Layout: each main page uses a different one so heroes don't repeat. */
  variant?: "split" | "image" | "collage" | "centered";
  /** Puts the photo on the left in the split layout. */
  reverse?: boolean;
  image?: string;
  imageAlt?: string;
  /** Extra photos for collage / centered variants. */
  images?: Img[];
  /** CTA buttons or quick facts below the lead. */
  children?: ReactNode;
  /** Full-screen on large screens (main pages). Detail pages pass false. */
  fullscreen?: boolean;
}

const DEFAULT_IMG = "https://images.unsplash.com/photo-1654346713091-dfe735b64017?auto=format&fit=crop&w=1920&q=80";

function Heading({ title, lead, eyebrow, crumbs, centered, children }: Pick<Props, "title" | "lead" | "eyebrow" | "crumbs" | "children"> & { centered?: boolean }) {
  return (
    <div className={cn("relative", centered && "mx-auto flex max-w-3xl flex-col items-center text-center")}>
      <Breadcrumb items={crumbs} tone="dark" />
      {eyebrow && <p className={cn("eyebrow animate-rise mt-8", centered && "justify-center")}><span aria-hidden="true" className="h-px w-8 bg-current" />{eyebrow}</p>}
      <h1 className={cn("mt-5 max-w-3xl text-[clamp(2.4rem,1.5rem+3.6vw,4.4rem)] leading-[1.05] font-extrabold tracking-tight text-navy", !eyebrow && "mt-8")}>
        <span className="line"><span>{title}</span></span>
      </h1>
      {lead && <p className="animate-rise mt-6 max-w-2xl text-[clamp(1.05rem,0.98rem+0.3vw,1.2rem)] leading-relaxed text-slate [animation-delay:120ms]">{lead}</p>}
      {children && <div className={cn("animate-rise mt-9 [animation-delay:200ms]", centered && "flex justify-center")}>{children}</div>}
    </div>
  );
}

/** Inner-page hero, light theme, with four distinct layouts. */
export function PageHero({ title, lead, crumbs, eyebrow, variant = "split", reverse = false, image = DEFAULT_IMG, imageAlt = "", images = [], children, fullscreen = true }: Props) {
  const shell = cn(
    "relative isolate flex items-center overflow-hidden pt-[var(--header-h)]",
    fullscreen ? "min-h-[88svh] lg:min-h-[100svh]" : "min-h-[70svh]",
  );
  const heading = <Heading title={title} lead={lead} eyebrow={eyebrow} crumbs={crumbs} centered={variant === "centered"}>{children}</Heading>;

  if (variant === "image") {
    return (
      <section className={cn(shell, "bg-surface")}>
        <div aria-hidden={!imageAlt} className="absolute inset-0 -z-20">
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" quality={72} className="animate-hero-zoom object-cover object-center" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-white/92 via-white/85 to-white/70 lg:bg-gradient-to-r lg:from-white lg:via-white/88 lg:to-white/0" />
        <HeroBackdrop bubbles={false} />
        <div className="container-x py-16 lg:py-24">
          <div className="max-w-2xl">{heading}</div>
        </div>
        {fullscreen && <ScrollCue />}
      </section>
    );
  }

  if (variant === "centered") {
    return (
      <section className={cn(shell, "bg-gradient-to-b from-surface via-mist to-canvas")}>
        <HeroBackdrop />
        <FloatingFish className="absolute top-[24%] left-[6%] w-24 opacity-90 max-md:hidden lg:w-32" />
        <FloatingFish flip delay={-3} className="absolute top-[30%] right-[7%] w-20 opacity-80 max-md:hidden lg:w-28" />
        <div className="container-x w-full py-16 lg:py-20">
          {heading}
          {images.length > 0 && (
            <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-3 gap-3 sm:gap-5">
              {images.slice(0, 3).map((img, i) => (
                <li key={img.src} className={cn("animate-rise relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-surface shadow-lift ring-4 ring-white", i === 1 ? "sm:-translate-y-6" : "sm:translate-y-4")} style={{ animationDelay: `${260 + i * 90}ms` }}>
                  <Image src={img.src} alt={img.alt} fill priority={i === 1} sizes="(min-width: 1024px) 300px, 33vw" quality={70} className="object-cover transition-transform duration-700 hover:scale-105" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    );
  }

  if (variant === "collage") {
    const [a, b, c] = [{ src: image, alt: imageAlt }, ...images];
    return (
      <section className={cn(shell, "bg-gradient-to-br from-surface via-canvas to-mist")}>
        <HeroBackdrop />
        <div className={cn("container-x grid w-full items-center gap-12 py-14 lg:gap-16", reverse ? "lg:grid-cols-[1.05fr_1fr]" : "lg:grid-cols-[1fr_1.05fr]")}>
          <div className={cn(reverse && "lg:order-2")}>{heading}</div>
          <div className={cn("relative grid h-[22rem] grid-cols-6 grid-rows-6 gap-3 sm:h-[30rem] sm:gap-4 lg:h-[34rem]", reverse && "lg:order-1")}>
            {[a, b, c].map((img, i) =>
              img ? (
                <div
                  key={img.src}
                  className={cn(
                    "animate-rise tilt relative overflow-hidden bg-surface shadow-lift ring-4 ring-white",
                    i === 0 && "col-span-4 row-span-4 rounded-[2rem_2rem_2rem_4rem]",
                    i === 1 && "col-span-2 col-start-5 row-span-3 row-start-2 rounded-[1.5rem]",
                    i === 2 && "col-span-3 col-start-3 row-span-2 row-start-5 rounded-[1.5rem]",
                  )}
                  style={{ animationDelay: `${120 + i * 100}ms` }}
                >
                  <Image src={img.src} alt={img.alt} fill priority={i === 0} sizes={i === 0 ? "(min-width: 1024px) 34vw, 66vw" : "(min-width: 1024px) 18vw, 40vw"} quality={70} className="object-cover" />
                </div>
              ) : null,
            )}
            <span aria-hidden="true" className="absolute bottom-6 left-2 size-20 rounded-full border-[10px] border-aqua/25" />
          </div>
        </div>
        {fullscreen && <ScrollCue />}
      </section>
    );
  }

  // split
  return (
    <section className={cn(shell, "bg-gradient-to-b from-surface to-canvas")}>
      <HeroBackdrop />
      <div className={cn("container-x grid w-full items-center gap-12 py-14 lg:gap-16", reverse ? "lg:grid-cols-[0.95fr_1.05fr]" : "lg:grid-cols-[1.05fr_0.95fr]")}>
        <div className={cn(reverse && "lg:order-2")}>{heading}</div>
        <div className={cn("animate-rise relative [animation-delay:120ms]", reverse && "lg:order-1")}>
          <div className={cn("relative aspect-[5/4] overflow-hidden bg-surface shadow-lift ring-4 ring-white lg:aspect-[4/4.6]", reverse ? "rounded-[2rem_6rem_2rem_2rem]" : "rounded-[2rem_2rem_2rem_6rem]")}>
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 44vw, 92vw" quality={72} className="animate-hero-zoom object-cover" />
          </div>
          <div aria-hidden="true" className={cn("absolute -z-10 size-40 rounded-full bg-gradient-to-br from-aqua/30 to-ocean/20 blur-2xl", reverse ? "-right-8 -bottom-8" : "-bottom-8 -left-8")} />
          <FloatingFish flip={reverse} className={cn("absolute -top-8 w-24 max-sm:hidden", reverse ? "-right-6" : "-left-10")} />
        </div>
      </div>
      {fullscreen && <ScrollCue />}
    </section>
  );
}
