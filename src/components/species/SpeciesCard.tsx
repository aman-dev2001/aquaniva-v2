import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Fish } from "lucide-react";
import type { Locale, Species } from "@/types";
import { cn, href } from "@/lib/utils";
import { accent } from "@/lib/palette";

/** Image-led species card: tall photo, glass badge, colour-tinted gradient, details that rise on hover. */
export function SpeciesCard({ item, locale, learnMore, index = 0 }: { item: Species; locale: Locale; learnMore: string; index?: number }) {
  const a = accent(index);
  const fact = item.facts[0];
  return (
    <article className="group relative isolate flex aspect-[4/5] h-full w-full flex-col justify-end overflow-hidden rounded-[2rem] bg-navy text-white shadow-soft transition-[transform,box-shadow] duration-700 ease-out-soft hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgb(5_55_66/.6)]">
      <Image
        src={item.image.src}
        alt={item.image.alt[locale]}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
        quality={72}
        className="-z-20 object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-110"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/45 to-transparent" />
      <div aria-hidden="true" className={cn("absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t opacity-40 mix-blend-soft-light transition-opacity duration-700 group-hover:opacity-80", a.grad)} />

      <span className="glass absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold">
        <Fish className="size-3.5" aria-hidden="true" />
        {item.group[locale]}
      </span>
      <span className={cn("absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-gradient-to-br text-white transition-transform duration-500 group-hover:rotate-45", a.grad, a.glow)}>
        <ArrowUpRight className="size-5" aria-hidden="true" />
      </span>

      <div className="p-6 sm:p-7">
        <p className="text-sm text-white/70 italic">{item.scientific}</p>
        <h3 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
          <Link href={href(locale, `/species/${item.slug}`)} className="after:absolute after:inset-0 after:content-['']">
            {item.name[locale]}
          </Link>
        </h3>
        <div className="grid transition-[grid-template-rows] duration-700 ease-out-soft lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-within:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="pt-3 text-[0.95rem] leading-relaxed text-white/80">{item.short[locale]}</p>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/15 pt-4 text-sm">
          {fact && (
            <span className="text-white/75">
              {fact.label[locale]}: <strong className="font-semibold text-white">{fact.value[locale]}</strong>
            </span>
          )}
          <span className="ml-auto font-semibold text-[#8be6df]">{learnMore}</span>
        </div>
      </div>
    </article>
  );
}
