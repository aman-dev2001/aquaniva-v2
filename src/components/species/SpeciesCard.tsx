import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale, Species } from "@/types";
import { href } from "@/lib/utils";

/** Image-led species card: tall photo with name overlay, description and link below. */
export function SpeciesCard({ item, locale, learnMore }: { item: Species; locale: Locale; learnMore: string }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-line transition-all duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift hover:ring-ocean/20">
      <div className="relative aspect-[4/3.2] overflow-hidden bg-surface">
        <Image
          src={item.image.src}
          alt={item.image.alt[locale]}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 100vw"
          quality={70}
          className="object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.07]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ocean-ink backdrop-blur">
          {item.group[locale]}
        </span>
        <span className="absolute top-4 right-4 grid size-10 translate-y-1 place-items-center rounded-full bg-white text-ocean opacity-0 shadow-soft transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:opacity-100">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
      <h3 className="text-xl font-bold tracking-tight text-navy sm:text-2xl">
        <Link href={href(locale, `/species/${item.slug}`)} className="after:absolute after:inset-0 after:content-['']">
          {item.name[locale]}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-slate italic">{item.scientific}</p>
      <p className="mt-3 line-clamp-3 flex-1 leading-relaxed text-slate">{item.short[locale]}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-ink">
        {learnMore}
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
      </div>
    </article>
  );
}
