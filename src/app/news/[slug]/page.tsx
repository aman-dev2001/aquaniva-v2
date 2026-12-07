import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, UserRound } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { formatDate, href } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { articles, getArticle, sortedArticles } from "@/data/articles";
import { PageHero } from "@/components/common/PageHero";
import { JsonLd } from "@/components/common/JsonLd";
import { ArticleCard } from "@/components/news/ArticleCard";
import { ShareLinks } from "@/components/news/ShareLinks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const locale: Locale = "en";
  const article = getArticle(slug);
  if (!article) notFound();
  return { locale, article };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, article } = await load(params);
  return buildMetadata({ locale, path: `/news/${article.slug}`, title: article.title[locale], description: article.excerpt[locale], image: article.image.src, type: "article", publishedTime: article.date });
}

export default async function ArticlePage({ params }: Props) {
  const { locale, article } = await load(params);
  const dict = getDictionary(locale);
  const url = absoluteUrl(`/news/${article.slug}`);
  const related = [
    ...sortedArticles.filter((a) => a.slug !== article.slug && a.category === article.category),
    ...sortedArticles.filter((a) => a.slug !== article.slug && a.category !== article.category),
  ].slice(0, 3);

  return (
    <>
      <article>
        <PageHero
          align="bottom"
          eyebrow={dict.categories.articles[article.category]}
          title={article.title[locale]}
          crumbs={[{ label: dict.common.home, href: href(locale) }, { label: dict.nav.news, href: href(locale, "/news") }, { label: article.title[locale] }]}
          images={[{ src: article.image.src, alt: article.image.alt[locale] }]}
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
            <li className="flex items-center gap-1.5"><UserRound className="size-4" aria-hidden="true" />{dict.common.by} {article.author[locale]}</li>
            <li className="flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden="true" /><time dateTime={article.date}>{formatDate(article.date, locale)}</time></li>
            <li className="flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" />{article.readMinutes} {dict.common.minRead}</li>
          </ul>
        </PageHero>
        <div className="container-x max-w-3xl py-16 sm:py-20">
          <p className="mb-8 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-800 ring-1 ring-amber-200">{dict.common.demoContent}</p>
          <div className="prose-ocean">
            <p className="text-xl leading-relaxed font-medium text-ink">{article.excerpt[locale]}</p>
            {article.body[locale].map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
          </div>
          <div className="mt-14 border-t border-line pt-8">
            <ShareLinks url={url} title={article.title[locale]} labels={{ share: dict.common.share, copy: dict.common.copyLink, copied: dict.common.copied }} />
          </div>
        </div>
      </article>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className="text-3xl font-bold tracking-tight">{dict.newsPage.relatedTitle}</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {related.map((a, i) => (
              <li key={a.slug}><ArticleCard index={i} article={a} locale={locale} categoryLabel={dict.categories.articles[a.category]} readMore={dict.common.readMore} /></li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title[locale],
          description: article.excerpt[locale],
          image: [absoluteUrl(article.image.src)],
          datePublished: article.date,
          inLanguage: "en-IN",
          author: { "@type": "Organization", name: `${siteConfig.name[locale]} — ${article.author[locale]}` },
          publisher: { "@type": "Organization", name: siteConfig.name[locale], logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") } },
          mainEntityOfPage: url,
        }}
      />
    </>
  );
}
