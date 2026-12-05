import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { projects } from "@/data/projects";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

/** My Projects: one feature card plus two supporting cards in an asymmetric grid. */
export function ProjectsSection({ dict }: { dict: Dictionary }) {
  const t = dict.projectsSection;
  const [lead, ...rest] = projects.slice(0, 3);
  return (
    <section className="section-y relative overflow-hidden">
      <svg aria-hidden="true" className="absolute top-10 -left-32 -z-10 h-96 w-96 text-ocean/[0.06]" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
        {[90, 72, 54, 36, 18].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
      </svg>
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          text={t.text}
          action={
            <ButtonLink href="/projects" variant="outline">
              {t.cta}
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </ButtonLink>
          }
        />
        <ul className="mt-10 grid gap-6 lg:grid-cols-12 lg:grid-rows-2">
          {lead && (
            <Reveal as="li" className="lg:col-span-7 lg:row-span-2">
              <ProjectCard feature project={lead} categoryLabel={dict.categories.projects[lead.category]} cta={t.viewProject} />
            </Reveal>
          )}
          {rest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i + 1) * 0.06} className="lg:col-span-5">
              <ProjectCard compact project={p} categoryLabel={dict.categories.projects[p.category]} cta={t.viewProject} />
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-xs text-slate">{t.sampleNote}</p>
      </div>
    </section>
  );
}
