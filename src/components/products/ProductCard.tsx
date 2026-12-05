import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale, Product } from "@/types";
import { href } from "@/lib/utils";

interface Labels {
  viewDetails: string;
  enquireNow: string;
  subjectPrefill: string;
}

export function ProductCard({ product, locale, labels }: { product: Product; locale: Locale; labels: Labels }) {
  const detail = href(locale, `/products/${product.slug}`);
  const enquiry = `${href(locale, "/contact")}?type=${["fish-seeds", "fish-fingerlings"].includes(product.slug) ? "seed" : "products"}&subject=${encodeURIComponent(`${labels.subjectPrefill} ${product.name[locale]}`)}`;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-line transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <Image
          src={product.image.src}
          alt={product.image.alt[locale]}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 100vw"
          quality={70}
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur">
          {product.category[locale]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-bold tracking-tight">
          <Link href={detail} className="after:absolute after:inset-0 after:content-['']">
            {product.name[locale]}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 leading-relaxed text-slate">{product.short[locale]}</p>
        <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
            {labels.viewDetails}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
          <Link
            href={enquiry}
            className="rounded-full bg-aqua/10 px-4 py-2 text-sm font-semibold text-aqua-ink transition-colors hover:bg-aqua hover:text-white"
          >
            {labels.enquireNow}
          </Link>
        </div>
      </div>
    </article>
  );
}
