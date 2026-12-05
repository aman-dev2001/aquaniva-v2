import { Plus } from "lucide-react";
import type { FAQ, Locale } from "@/types";

/** Accessible FAQ accordion built on native <details> — no client JavaScript needed. */
export function FaqList({ faqs, locale }: { faqs: FAQ[]; locale: Locale }) {
  return (
    <div className="divide-y divide-line rounded-2xl ring-1 ring-line">
      {faqs.map((f) => (
        <details key={f.q.en} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-ink">
            {f.q[locale]}
            <Plus className="size-5 shrink-0 text-ocean transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="pb-5 leading-relaxed text-slate">{f.a[locale]}</p>
        </details>
      ))}
    </div>
  );
}
