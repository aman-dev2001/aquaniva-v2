"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppButton";

export function ShareLinks({ url, title, labels }: { url: string; title: string; labels: { share: string; copy: string; copied: string } }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(`${title} ${url}`)}`, icon: <WhatsAppIcon className="size-4" /> },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, icon: <span aria-hidden="true" className="text-sm font-bold">f</span> },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`, icon: <span aria-hidden="true" className="text-sm font-bold">𝕏</span> },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, icon: <span aria-hidden="true" className="text-xs font-bold">in</span> },
  ];
  const cls = "grid size-10 place-items-center rounded-full bg-mist text-navy ring-1 ring-line transition-colors hover:bg-navy hover:text-white";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-2 text-sm font-semibold text-ink">{labels.share}</span>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${labels.share}: ${l.label}`} className={cls}>{l.icon}</a>
      ))}
      <button
        type="button"
        className={cls}
        aria-label={copied ? labels.copied : labels.copy}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* clipboard unavailable — ignore */
          }
        }}
      >
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? labels.copied : ""}</span>
    </div>
  );
}
