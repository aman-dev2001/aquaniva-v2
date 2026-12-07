import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Article, Locale } from "@/types";
import { cn, formatDate, href } from "@/lib/utils";
import { accent } from "@/lib/palette";

interface Props {
  article: Article;
  locale: Locale;
  categoryLabel: string;
  readMore: string;
  variant?: "default" | "featured" | "compact";
  index?: number;
}

/**
 * Editorial article card.
 * - featured: full-bleed photo with the headline set on a glass panel.
 * - compact: horizontal list item with thumbnail.
 * - default: photo with an overlapping date tile and coloured category badge.
 */
export function ArticleCard({ article, locale, categoryLabel, readMore, variant = "default", index = 0 }: Props) {
  const url = href(locale, `/news/${article.slug}`);
  const a = accent(index);
  const d = new Date(article.date);
  const day = String(d.getDate()).padStart(2, "0");
  const mon = d.toLocaleString("en-IN", { month: "short" });

  if (variant === "featured") {
    return (
      <article className="group relative isolate flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-navy text-white shadow-lift sm:min-h-[32rem]">
        <Image src={article.image.src} alt={article.image.alt[locale]} fill sizes="(min-width: 1024px) 58vw, 100vw" quality={72} className="-z-20 object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-105" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
        <div className="p-6 sm:p-9">
          <span className={cn("inline-flex rounded-full bg-gradient-to-r px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase", a.grad)}>{categoryLabel}</span>
          <h3 className="mt-4 max-w-2xl text-2xl text-white leading-tight font-bold tracking-tight sm:text-3xl lg:text-[2.4rem]">
            <Link href={url} className="after:absolute after:inset-0 after:content-['']">{article.title[locale]}</Link>
          </h3>
          <p className="mt-3 line-clamp-2 max-w-xl text-white/80">{article.excerpt[locale]}</p>
          <div className="mt-5 flex items-center gap-5 text-sm text-white/75">
            <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
            <span className="flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" />{article.readMinutes} min</span>
            <span className="ml-auto inline-flex items-center gap-1.5 font-semibold text-white">{readMore}<ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" /></span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group relative flex items-center gap-5 rounded-[1.5rem] bg-white p-3 pr-5 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
        <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-[1.1rem] bg-mist sm:w-32">
          <Image src={article.image.src} alt="" fill sizes="128px" quality={60} className="object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
        <div className="min-w-0">
          <span className={cn("text-xs font-bold tracking-wide uppercase", a.text)}>{categoryLabel}</span>
          <h3 className="mt-1 line-clamp-2 font-bold tracking-tight text-navy">
            <Link href={url} className="after:absolute after:inset-0 after:content-['']">{article.title[locale]}</Link>
          </h3>
          <time dateTime={article.date} className="mt-1.5 block text-sm text-slate">{formatDate(article.date, locale)}</time>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] bg-mist">
        <Image src={article.image.src} alt={article.image.alt[locale]} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" quality={70} className="object-cover transition-transform duration-[1000ms] ease-out-soft group-hover:scale-110" />
        <span className={cn("absolute top-4 left-4 rounded-full bg-gradient-to-r px-3 py-1 text-[0.7rem] font-bold tracking-wide text-white uppercase", a.grad)}>{categoryLabel}</span>
      </div>
      <div className="relative -mt-10 ml-5 flex w-fit flex-col items-center rounded-2xl bg-white px-3.5 py-2 text-center shadow-lift ring-1 ring-line">
        <span className="text-xl leading-none font-extrabold text-navy tabular-nums">{day}</span>
        <span className="text-[0.65rem] font-semibold tracking-wider text-slate uppercase">{mon}</span>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-4">
        <h3 className="text-xl font-bold tracking-tight text-navy transition-colors">
          <Link href={url} className="after:absolute after:inset-0 after:content-['']">{article.title[locale]}</Link>
        </h3>
        <p className="mt-2.5 line-clamp-2 leading-relaxed text-slate">{article.excerpt[locale]}</p>
        <span className={cn("mt-4 inline-flex items-center gap-2 text-sm font-semibold", a.text)}>
          {readMore}
          <span aria-hidden="true" className="h-px w-6 bg-current transition-all duration-500 group-hover:w-12" />
        </span>
      </div>
    </article>
  );
}
