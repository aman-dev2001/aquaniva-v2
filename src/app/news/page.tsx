import type { Metadata } from "next";
import { heroImages } from "@/data/hero-images";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { href } from "@/lib/utils";
import { sortedArticles } from "@/data/articles";
import type { ArticleCategory } from "@/types";
import { PageHero } from "@/components/common/PageHero";
import { ArticleCard } from "@/components/news/ArticleCard";
import { ArticleFilter } from "@/components/news/ArticleFilter";


export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).newsPage;
  return buildMetadata({ locale, path: "/news", title: t.title, description: t.description });
}

export default async function NewsPage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  const t = dict.newsPage;
  const featured = sortedArticles.find((a) => a.featured) ?? sortedArticles[0];
  const rest = sortedArticles.filter((a) => a.slug !== featured?.slug);
  const cats = Object.keys(dict.categories.articles) as ArticleCategory[];

  return (
    <>
      <PageHero
        align="bottom"
        eyebrow="Expert insights"
        title={t.title}
        lead={t.lead}
        crumbs={[{ label: dict.common.home, href: href(locale) }, { label: t.title }]}
        images={heroImages.news}
      />
      {featured && (
        <section className="section-y pb-0 sm:pb-0 lg:pb-0">
          <div className="container-x">
            <h2 className="eyebrow mb-6"><span aria-hidden="true" className="h-px w-8 bg-current" />{t.featured}</h2>
            <ArticleCard article={featured} locale={locale} categoryLabel={dict.categories.articles[featured.category]} readMore={dict.common.readMore} variant="featured" />
          </div>
        </section>
      )}
      <section className="section-y">
        <div className="container-x border-t border-line pt-14">
          <h2 className="sr-only">{t.title}</h2>
          <ArticleFilter
            cards={rest.map((a, i) => ({
              key: a.slug,
              category: a.category,
              node: <ArticleCard index={i} article={a} locale={locale} categoryLabel={dict.categories.articles[a.category]} readMore={dict.common.readMore} />,
            }))}
            categories={cats.map((c) => ({ key: c, label: dict.categories.articles[c] }))}
            labels={{ all: dict.common.all, filter: dict.common.category, empty: t.empty }}
          />
        </div>
      </section>
    </>
  );
}
