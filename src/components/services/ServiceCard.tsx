import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale, Service } from "@/types";
import { href } from "@/lib/utils";
import { Icon } from "@/components/common/Icon";

export function ServiceCard({ service, locale, learnMore, index }: { service: Service; locale: Locale; learnMore: string; index?: number }) {
  return (
    <article className="group relative flex h-full flex-col rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-line transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift sm:p-8">
      <div className="flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-2xl bg-ocean-50 text-ocean transition-colors duration-500 group-hover:rotate-[-6deg] group-hover:bg-navy group-hover:text-white">
          <Icon name={service.icon} className="size-7" />
        </span>
        {index !== undefined && <span className="text-sm font-semibold text-line tabular-nums transition-colors group-hover:text-ocean">{String(index + 1).padStart(2, "0")}</span>}
      </div>
      <h3 className="mt-7 text-xl font-bold tracking-tight">
        <Link href={href(locale, `/solutions/${service.slug}`)} className="after:absolute after:inset-0 after:content-['']">
          {service.name[locale]}
        </Link>
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-slate">{service.short[locale]}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy">
        {learnMore}
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </article>
  );
}
