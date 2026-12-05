import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { projectCategories, projects } from "@/data/projects";
import { ButtonLink } from "@/components/common/Button";
import { PageHero } from "@/components/common/PageHero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilter } from "@/components/projects/ProjectFilter";

const HERO = "https://images.unsplash.com/photo-1519122295308-bdb40916b529?auto=format&fit=crop&w=1920&q=80";

export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = "en";
  const t = getDictionary(locale).projectsPage;
  return buildMetadata({ locale, path: "/projects", title: t.title, description: t.description, image: HERO });
}

export default async function ProjectsPage() {
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  const t = dict.projectsPage;
  return (
    <>
      <PageHero
        variant="collage"
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
        crumbs={[{ label: dict.common.home, href: "/" }, { label: t.title }]}
        image={HERO}
        imageAlt="Aerial view of fish-farm structures"
        images={projects.slice(1, 3).map((p) => ({ src: p.image.src, alt: p.image.alt.en }))}
      >
        <ButtonLink href="/contact?type=partnership" size="lg">{t.discuss}<ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" /></ButtonLink>
      </PageHero>
      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className="sr-only">{t.title}</h2>
          <ProjectFilter
            cards={projects.map((p) => ({
              key: p.slug,
              category: p.category,
              node: <ProjectCard project={p} categoryLabel={dict.categories.projects[p.category]} cta={dict.projectsSection.viewProject} />,
            }))}
            categories={projectCategories.map((c) => ({ key: c, label: dict.categories.projects[c] }))}
            labels={{ all: dict.common.all, filter: t.filter, empty: t.empty }}
          />
          <p className="mt-8 text-xs text-slate">{dict.projectsSection.sampleNote}</p>
        </div>
      </section>
    </>
  );
}
