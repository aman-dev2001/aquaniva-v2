"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Category filter for server-rendered project cards. */
export function ProjectFilter({
  cards,
  categories,
  labels,
}: {
  cards: { key: string; category: string; node: ReactNode }[];
  categories: { key: string; label: string }[];
  labels: { all: string; filter: string; empty: string };
}) {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? cards : cards.filter((c) => c.category === filter);
  return (
    <>
      <div role="group" aria-label={labels.filter} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {[{ key: "all", label: labels.all }, ...categories].map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={filter === c.key}
            onClick={() => setFilter(c.key)}
            className={cn(
              "shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
              filter === c.key ? "bg-navy text-white shadow-soft" : "bg-white text-navy ring-1 ring-line hover:bg-ocean-50",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="mt-12 rounded-2xl bg-white p-10 text-center text-slate ring-1 ring-line">{labels.empty}</p>
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visible.map((c) => <li key={c.key}>{c.node}</li>)}
        </ul>
      )}
    </>
  );
}
