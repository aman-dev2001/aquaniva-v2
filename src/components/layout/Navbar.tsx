"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import * as m from "framer-motion/m";
import { ArrowRight } from "lucide-react";
import type { NavItem } from "@/data/navigation";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/common/Logo";
import { buttonClasses } from "@/components/common/Button";
import { MobileMenu } from "./MobileMenu";

export interface NavbarLabels {
  enquiry: string;
  openMenu: string;
  closeMenu: string;
  mainNav: string;
}

function subscribeScroll(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}

/** Compact header: transparent with white text over the photo heroes, a clean floating white bar once you scroll. */
export function Navbar({ items, labels, siteName }: { locale: Locale; items: NavItem[]; labels: NavbarLabels; siteName: string }) {
  const pathname = usePathname() ?? "/";
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 24, () => false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`));
  const solid = scrolled || mobileOpen;
  const activeHref = items.find((i) => isActive(i.href))?.href ?? null;

  return (
    <header className="sticky top-0 z-50 -mb-[var(--header-h)] h-[var(--header-h)]">
      <div className={cn("h-full transition-[padding] duration-500 ease-out-soft", solid ? "px-2 pt-2 sm:px-4" : "")}>
        <div
          className={cn(
            "mx-auto flex h-full items-center justify-between gap-6 transition-all duration-500 ease-out-soft",
            solid
              ? "h-[calc(var(--header-h)-0.75rem)] max-w-[1320px] rounded-2xl bg-white/90 px-4 shadow-[0_10px_40px_-18px_rgb(11_37_56/.3)] ring-1 ring-navy/5 backdrop-blur-xl sm:px-6"
              : "container-x",
          )}
        >
          <Link href="/" className="shrink-0 transition-transform duration-300 hover:scale-[1.02]">
            <Logo name={siteName} tone={solid ? "dark" : "light"} />
          </Link>

          <nav aria-label={labels.mainNav} className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
            <ul className="flex items-center gap-0.5 xl:gap-2">
              {items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} onMouseEnter={() => setHovered(item.href)}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("relative z-0 inline-flex h-10 items-center px-4 text-[0.94rem] font-medium transition-colors duration-300", solid ? (active ? "text-navy" : "text-ink/75 hover:text-navy") : active ? "text-white" : "text-white/80 hover:text-white")}
                    >
                      {item.label}
                      {(hovered ?? activeHref) === item.href && (
                        <m.span layoutId="nav-underline" aria-hidden="true" className={cn("absolute inset-x-4 bottom-1 h-[2px] rounded-full", solid ? "bg-gradient-to-r from-ocean to-aqua" : "bg-[#8be6df]")} transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link href="/contact" className={buttonClasses("primary", "sm", "max-sm:hidden")}>
              {labels.enquiry}
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={labels.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={cn("group grid size-11 place-items-center rounded-full transition-colors lg:hidden", solid ? "text-navy hover:bg-surface" : "text-white hover:bg-white/15")}
            >
              <span aria-hidden="true" className="flex w-6 flex-col items-end gap-[5px]">
                <span className="h-0.5 w-6 rounded-full bg-current transition-all duration-300 group-hover:w-4" />
                <span className="h-0.5 w-4 rounded-full bg-current transition-all duration-300 group-hover:w-6" />
                <span className="h-0.5 w-5 rounded-full bg-current transition-all duration-300 group-hover:w-3" />
              </span>
            </button>
          </div>
        </div>
      </div>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} items={items} labels={labels} siteName={siteName} isActive={isActive} />
    </header>
  );
}
