"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { newsletterSchema } from "@/lib/validations";
import { cn } from "@/lib/utils";

interface Labels {
  label: string;
  subscribe: string;
  subscribing: string;
  success: string;
  notConfigured: string;
  invalid: string;
  failure: string;
}

type Status = { kind: "idle" | "loading" | "success" } | { kind: "error"; message: string };

export function NewsletterForm({ labels }: { labels: Labels }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { email: String(new FormData(form).get("email") ?? ""), website: String(new FormData(form).get("website") ?? "") };
    if (!newsletterSchema.safeParse(data).success) {
      setStatus({ kind: "error", message: labels.invalid });
      return;
    }
    setStatus({ kind: "loading" });
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && json.ok) {
        setStatus({ kind: "success" });
        form.reset();
      } else {
        setStatus({ kind: "error", message: json.error === "not_configured" ? labels.notConfigured : labels.failure });
      }
    } catch {
      setStatus({ kind: "error", message: labels.failure });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor="newsletter-email" className="sr-only">{labels.label}</label>
      <div className="flex rounded-full bg-white/10 p-1.5 ring-1 ring-white/20 backdrop-blur focus-within:ring-2 focus-within:ring-aqua">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={labels.label}
          aria-invalid={status.kind === "error" && status.message === labels.invalid ? true : undefined}
          aria-describedby="newsletter-status"
          className="min-w-0 flex-1 bg-transparent px-4 text-white placeholder:text-white/45 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status.kind === "loading"}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-aqua to-emerald px-5 text-sm font-semibold text-navy-950 transition-all hover:from-white hover:to-white disabled:opacity-70"
        >
          {status.kind === "loading" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
          {status.kind === "loading" ? labels.subscribing : labels.subscribe}
        </button>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p id="newsletter-status" aria-live="polite" className={cn("mt-3 min-h-5 text-sm", status.kind === "success" ? "text-aqua" : "text-red-300")}>
        {status.kind === "success" ? labels.success : status.kind === "error" ? status.message : ""}
      </p>
    </form>
  );
}
