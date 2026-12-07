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
    <section className="section-y relative overflow-hidden">
      <div aria-hidden="true" className="absolute -top-24 right-0 size-96 rounded-full bg-sky/10 blur-3xl" />
      <div className="container-x relative">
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
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {(() => {
            const [lead, ...rest] = sortedArticles.slice(0, 4);
            return (
              <>
                {lead && (
                  <Reveal className="lg:col-span-7" from="left">
                    <ArticleCard variant="featured" article={lead} locale={locale} categoryLabel={dict.categories.articles[lead.category]} readMore={dict.common.readMore} />
                  </Reveal>
                )}
                <ul className="flex flex-col gap-4 lg:col-span-5">
                  {rest.map((a, i) => (
                    <Reveal as="li" key={a.slug} delay={i * 0.08} from="right">
                      <ArticleCard variant="compact" index={i + 1} article={a} locale={locale} categoryLabel={dict.categories.articles[a.category]} readMore={dict.common.readMore} />
                    </Reveal>
                  ))}
                </ul>
              </>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
