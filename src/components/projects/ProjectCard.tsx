import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { accent } from "@/lib/palette";

const catAccent: Record<Project["category"], number> = { "pond-development": 0, hatchery: 4, training: 2, sustainability: 1 };

/** Project card. `feature` makes a tall image-led card for asymmetric layouts. */
export function ProjectCard({ project, categoryLabel, cta, feature = false, compact = false, className }: { project: Project; categoryLabel: string; cta: string; feature?: boolean; compact?: boolean; className?: string }) {
  return (
    <article className={cn("ring-grad group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-line transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift hover:ring-ocean/20", className)}>
      <div className={cn("relative overflow-hidden bg-surface", feature ? "min-h-64 flex-1" : compact ? "aspect-[16/8]" : "aspect-[16/11]")}>
        <Image
          src={project.image.src}
          alt={project.image.alt.en}
          fill
          sizes={feature ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          quality={70}
          className="object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.06]"
        />
        <span className={cn("absolute top-4 left-4 z-10 rounded-full bg-gradient-to-r px-3 py-1 text-xs font-bold text-white", accent(catAccent[project.category]).grad, accent(catAccent[project.category]).glow)}>{categoryLabel}</span>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute top-4 right-4 z-10 grid size-10 translate-y-1 place-items-center rounded-full bg-white text-ocean opacity-0 shadow-soft transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-col p-6 sm:p-7">
        <p className="flex items-center gap-1.5 text-sm text-slate">
          <MapPin className={cn("size-4", accent(catAccent[project.category]).text)} aria-hidden="true" />
          {project.location.en} · {project.year}
        </p>
        <h3 className={cn("mt-2.5 font-bold tracking-tight text-navy", feature ? "text-2xl" : "text-xl")}>
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">{project.name.en}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 leading-relaxed text-slate">{project.short.en}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ocean-ink">
          {cta}
          <span aria-hidden="true" className="h-px w-6 bg-current transition-all duration-500 group-hover:w-10" />
        </span>
      </div>
    </article>
  );
}
