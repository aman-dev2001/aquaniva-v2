import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Article, Locale } from "@/types";
import { cn, formatDate, href } from "@/lib/utils";

interface Props {
  article: Article;
  locale: Locale;
  categoryLabel: string;
  readMore: string;
  variant?: "default" | "featured" | "compact";
}

export function ArticleCard({ article, locale, categoryLabel, readMore, variant = "default" }: Props) {
  const url = href(locale, `/news/${article.slug}`);
  const featured = variant === "featured";
  return (
    <article className={cn("group relative flex h-full flex-col", featured && "lg:grid lg:grid-cols-2 lg:items-center lg:gap-12")}>
      <div className={cn("relative overflow-hidden rounded-[var(--radius-card)] bg-mist", featured ? "aspect-[16/10]" : "aspect-[3/2]")}>
        <Image
          src={article.image.src}
          alt={article.image.alt[locale]}
          fill
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          quality={70}
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.05]"
        />
      </div>
      <div className={cn("flex flex-1 flex-col", featured ? "pt-7 lg:pt-0" : "pt-6")}>
        <div className="flex items-center gap-3 text-sm">
          <span className="font-semibold text-ocean-ink">{categoryLabel}</span>
          <span aria-hidden="true" className="size-1 rounded-full bg-line" />
          <time dateTime={article.date} className="text-slate">{formatDate(article.date, locale)}</time>
        </div>
        <h3 className={cn("mt-3 font-bold tracking-tight text-ink transition-colors group-hover:text-navy", featured ? "text-2xl sm:text-3xl lg:text-4xl" : "text-xl")}>
          <Link href={url} className="after:absolute after:inset-0 after:content-['']">{article.title[locale]}</Link>
        </h3>
        <p className={cn("mt-3 leading-relaxed text-slate", featured ? "text-lg" : "line-clamp-2")}>{article.excerpt[locale]}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">
          {readMore}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
