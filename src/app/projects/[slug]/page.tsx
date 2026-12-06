import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Check, MapPin, Tag } from "lucide-react";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { getProject, projects } from "@/data/projects";
import { ButtonLink } from "@/components/common/Button";
import { HeroActions, PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return buildMetadata({ locale: "en", path: `/projects/${project.slug}`, title: project.name.en, description: project.short.en, image: project.image.src });
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const locale: Locale = "en";
  const dict = getDictionary(locale);
  const t = dict.projectsPage;
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const meta = [
    { icon: MapPin, label: t.location, value: project.location.en },
    { icon: CalendarDays, label: t.year, value: project.year },
    { icon: Tag, label: t.category, value: dict.categories.projects[project.category] },
  ];
  return (
    <>
      <PageHero
        align="bottom"
        eyebrow={dict.categories.projects[project.category]}
        title={project.name.en}
        lead={project.short.en}
        images={[{ src: project.image.src, alt: project.image.alt.en }]}
        crumbs={[{ label: dict.common.home, href: "/" }, { label: t.title, href: "/projects" }, { label: project.name.en }]}
      >
        <HeroActions>
          <ButtonLink href={`/contact?type=partnership&subject=${encodeURIComponent(project.name.en)}`} size="lg">{t.discuss}<ArrowRight className="size-4" aria-hidden="true" /></ButtonLink>
          <span className="inline-flex items-center gap-2 text-sm text-white/85"><MapPin className="size-4" aria-hidden="true" />{project.location.en} · {project.year}</span>
        </HeroActions>
      </PageHero>
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <p className="mb-6 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-800 ring-1 ring-amber-200">{dict.projectsSection.sampleNote}</p>
            <Reveal>
              <p className="text-xl leading-relaxed text-ink/85 sm:text-2xl sm:leading-relaxed">{project.overview.en}</p>
            </Reveal>
            <Reveal className="mt-10">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.outcomes}</h2>
              <ul className="mt-6 space-y-3">
                {project.outcomes.en.map((o) => (
                  <li key={o} className="flex gap-3 rounded-2xl bg-mist p-5 font-medium">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sea text-white"><Check className="size-4" strokeWidth={3} aria-hidden="true" /></span>
                    {o}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-surface">
              <Image src={project.image.src} alt="" fill sizes="(min-width:1024px) 30vw, 100vw" quality={65} className="object-cover" />
            </div>
            <dl className="rounded-[1.5rem] bg-surface p-7 ring-1 ring-line">
              {meta.map(({ icon: Ico, label, value }) => (
                <div key={label} className="border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                  <dt className="flex items-center gap-2 text-sm text-slate"><Ico className="size-4 text-ocean" aria-hidden="true" />{label}</dt>
                  <dd className="mt-1 pl-6 font-semibold text-navy">{value}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href={`/contact?type=partnership&subject=${encodeURIComponent(project.name.en)}`} className="w-full">{t.discuss}<ArrowRight className="size-4" aria-hidden="true" /></ButtonLink>
          </aside>
        </div>
      </section>
      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className="text-3xl font-bold tracking-tight">{t.other}</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}><ProjectCard project={p} categoryLabel={dict.categories.projects[p.category]} cta={dict.projectsSection.viewProject} /></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
