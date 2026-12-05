"use client";

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { cn, whatsappLink } from "@/lib/utils";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 4.9 5-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9a8.1 8.1 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.2Z" />
    </svg>
  );
}

function subscribe(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}

/** Floating WhatsApp shortcut. Appears once the visitor scrolls past the first screen, so it never covers hero content. */
export function WhatsAppButton({ label }: { label: string }) {
  const visible = useSyncExternalStore(subscribe, () => window.scrollY > window.innerHeight * 0.6, () => false);
  return (
    <a
      href={whatsappLink(siteConfig.contact.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "group fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#178246] text-white shadow-[0_12px_32px_-8px_rgb(23_130_70/.6)] transition-all duration-500 ease-out-soft sm:right-7 sm:bottom-7",
        visible ? "scale-100 opacity-100" : "pointer-events-none scale-50 opacity-0",
      )}
    >
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#178246]/40 [animation-duration:2.5s]" />
      <WhatsAppIcon className="relative size-7 transition-transform duration-300 group-hover:scale-110" />
    </a>
  );
}
