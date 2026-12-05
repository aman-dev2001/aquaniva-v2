"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowRight, Mail, Phone, X } from "lucide-react";
import type { NavItem } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/common/Logo";
import { buttonClasses } from "@/components/common/Button";
import { SocialIcons } from "@/components/common/SocialIcons";
import type { NavbarLabels } from "./Navbar";

interface Props {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  labels: NavbarLabels;
  siteName: string;
  isActive: (path: string) => boolean;
}

const noopSubscribe = () => () => {};

/** Full-height drawer with staggered links; rendered into <body> so the header's blur can't clip it. */
export function MobileMenu({ open, onClose, items, labels, siteName, isActive }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        const first = f[0];
        const last = f[f.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <m.div className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label={labels.closeMenu} tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-navy/30 backdrop-blur-sm" />
          <m.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={labels.mainNav}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-canvas shadow-2xl"
          >
            <div className="flex h-[var(--header-h)] items-center justify-between px-5">
              <Link href="/" onClick={onClose}><Logo name={siteName} /></Link>
              <button ref={closeRef} type="button" onClick={onClose} aria-label={labels.closeMenu} className="grid size-11 place-items-center rounded-full text-navy transition-transform hover:rotate-90 hover:bg-surface">
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label={labels.mainNav}>
              <m.ul initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } }}>
                {items.map((item, i) => {
                  const active = isActive(item.href);
                  return (
                    <m.li key={item.href} variants={{ hidden: { opacity: 0, x: 28 }, show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } }}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={cn("group flex items-baseline gap-4 border-b border-line py-4 text-[1.65rem] font-bold tracking-tight transition-colors", active ? "text-ocean" : "text-navy hover:text-ocean")}
                      >
                        <span className="text-xs font-semibold text-slate tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        {item.label}
                        <ArrowRight className="ml-auto size-5 -translate-x-2 self-center opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                      </Link>
                    </m.li>
                  );
                })}
              </m.ul>
            </nav>
            <div className="space-y-4 border-t border-line p-5">
              <Link href="/contact" onClick={onClose} className={buttonClasses("primary", "lg", "w-full")}>
                {labels.enquiry}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <div className="flex flex-col gap-2 text-sm text-slate">
                <a href={siteConfig.contact.phoneHref} className="flex items-center gap-2 hover:text-navy"><Phone className="size-4 text-ocean" aria-hidden="true" />{siteConfig.contact.phone}</a>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 hover:text-navy"><Mail className="size-4 text-ocean" aria-hidden="true" />{siteConfig.contact.email}</a>
              </div>
              <SocialIcons itemClassName="size-10 bg-surface text-navy hover:bg-navy hover:text-white" />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
