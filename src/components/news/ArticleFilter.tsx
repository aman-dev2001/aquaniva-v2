"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Category filter for pre-rendered article cards. Cards are rendered on the server
 * and passed in as nodes, so the client bundle only contains the filter logic.
 */
export function ArticleFilter({
  cards,
  categories,
  labels,
}: {
  cards: { category: string; node: ReactNode; key: string }[];
  categories: { key: string; label: string }[];
  labels: { all: string; filter: string; empty: string };
}) {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? cards : cards.filter((c) => c.category === filter);
  return (
    <>
      <div role="group" aria-label={labels.filter} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {[{ key: "all", label: labels.all }, ...categories].map((t) => (
          <button
            key={t.key}
            type="button"
            aria-pressed={filter === t.key}
            onClick={() => setFilter(t.key)}
            className={cn("shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors", filter === t.key ? "bg-navy text-white" : "bg-mist text-navy ring-1 ring-line hover:bg-ocean-50")}
          >
            {t.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="mt-12 rounded-2xl bg-mist p-10 text-center text-slate">{labels.empty}</p>
      ) : (
        <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => <li key={c.key}>{c.node}</li>)}
        </ul>
      )}
    </>
  );
}
