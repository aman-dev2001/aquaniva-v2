import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/types";
import { sortedArticles } from "@/data/articles";
import { href } from "@/lib/utils";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ArticleCard } from "@/components/news/ArticleCard";

export function NewsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.newsSection;
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          text={t.text}
          action={
            <ButtonLink href={href(locale, "/news")} variant="outline">
              {t.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          }
        />
        <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {sortedArticles.slice(0, 3).map((a, i) => (
            <Reveal as="li" key={a.slug} delay={i * 0.08}>
              <ArticleCard article={a} locale={locale} categoryLabel={dict.categories.articles[a.category]} readMore={dict.common.readMore} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
