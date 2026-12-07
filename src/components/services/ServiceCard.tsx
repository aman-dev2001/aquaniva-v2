import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale, Service } from "@/types";
import { cn, href } from "@/lib/utils";
import { accent } from "@/lib/palette";
import { Icon } from "@/components/common/Icon";

/** Solution card: photo header, floating gradient icon overlapping the image, number badge, gradient ring on hover. */
export function ServiceCard({ service, locale, learnMore, index = 0 }: { service: Service; locale: Locale; learnMore: string; index?: number }) {
  const a = accent(index);
  return (
    <article className="ring-grad group relative flex h-full flex-col rounded-[1.75rem] bg-white shadow-soft ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-out-soft hover:-translate-y-2 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-[1.75rem] bg-surface">
        <Image src={service.image.src} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" quality={65} className="object-cover transition-transform duration-[1000ms] ease-out-soft group-hover:scale-110" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
        <span className="glass absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-bold text-white tabular-nums">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="relative">
        <span aria-hidden="true" className={cn("absolute -top-7 left-6 grid size-14 place-items-center rounded-2xl bg-gradient-to-br text-white ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 sm:left-7", a.grad, a.glow)}>
          <Icon name={service.icon} className="size-7" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-6 pt-10 pb-6 sm:px-7">
        <h3 className="text-xl font-bold tracking-tight text-navy">
          <Link href={href(locale, `/solutions/${service.slug}`)} className="after:absolute after:inset-0 after:content-['']">
            {service.name[locale]}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 leading-relaxed text-slate">{service.short[locale]}</p>
        <span className={cn("mt-5 inline-flex items-center gap-2 text-sm font-semibold", a.text)}>
          {learnMore}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
