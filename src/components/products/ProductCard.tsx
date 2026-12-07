import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import type { Locale, Product } from "@/types";
import { cn, href } from "@/lib/utils";
import { accent } from "@/lib/palette";

interface Labels {
  viewDetails: string;
  enquireNow: string;
  subjectPrefill: string;
}

/** Product card: soft tinted frame, photo with overlapping category badge, coral enquiry action. */
export function ProductCard({ product, locale, labels, index = 0, feature = false }: { product: Product; locale: Locale; labels: Labels; index?: number; feature?: boolean }) {
  const a = accent(index);
  const detail = href(locale, `/products/${product.slug}`);
  const enquiry = `${href(locale, "/contact")}?type=${["fish-seeds", "fish-fingerlings"].includes(product.slug) ? "seed" : "products"}&subject=${encodeURIComponent(`${labels.subjectPrefill} ${product.name[locale]}`)}`;
  return (
    <article className={cn("group relative flex h-full flex-col rounded-[2rem] p-2.5 transition-[transform,box-shadow] duration-500 ease-out-soft hover:-translate-y-2 hover:shadow-lift", a.soft)}>
      <div className={cn("relative overflow-hidden rounded-[1.6rem] bg-surface", feature ? "aspect-[4/3.3] lg:aspect-[16/7.2]" : "aspect-[4/3.3]")}>
        <Image
          src={product.image.src}
          alt={product.image.alt[locale]}
          fill
          sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
          quality={70}
          className="object-cover transition-transform duration-[1000ms] ease-out-soft group-hover:scale-110"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-white/90 text-navy opacity-0 backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>
      <span className={cn("relative z-10 -mt-4 ml-4 inline-flex w-fit rounded-full bg-gradient-to-r px-3.5 py-1.5 text-[0.7rem] font-bold tracking-wide text-white uppercase", a.grad, a.glow)}>
        {product.category[locale]}
      </span>
      <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
        <h3 className="text-lg font-bold tracking-tight text-navy">
          <Link href={detail} className="after:absolute after:inset-0 after:content-['']">{product.name[locale]}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-slate">{product.short[locale]}</p>
        <div className="relative z-10 mt-4 flex items-center justify-between gap-3">
          <Link href={enquiry} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-coral hover:text-navy-950">
            <MessageSquareText className="size-4" aria-hidden="true" />
            {labels.enquireNow}
          </Link>
          <span className="truncate text-sm font-semibold text-navy/70 transition-colors group-hover:text-navy">{labels.viewDetails}</span>
        </div>
      </div>
    </article>
  );
}
