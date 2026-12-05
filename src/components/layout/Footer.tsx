import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/common/Logo";
import { SocialIcons } from "@/components/common/SocialIcons";

/** Elegant navy footer: brand, two short link lists, contact and socials. */
export function Footer({ dict }: { dict: Dictionary }) {
  const name = siteConfig.name.en;
  const year = new Date().getFullYear();
  const explore = [
    { label: dict.nav.about, href: "/about" },
    { label: dict.nav.solutions, href: "/solutions" },
    { label: dict.nav.species, href: "/species" },
    { label: dict.nav.projects, href: "/projects" },
  ];
  const more = [
    { label: dict.nav.gallery, href: "/gallery" },
    { label: dict.nav.products, href: "/products" },
    { label: dict.nav.news, href: "/news" },
    { label: dict.nav.contact, href: "/contact" },
  ];
  const linkCls = "group inline-flex items-center gap-1 text-white/70 transition-colors duration-300 hover:text-white";

  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white">
      {/* wave edge + faint contour pattern */}
      <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-8 w-full text-canvas sm:h-12">
        <path d="M0 0h1440v22c-120 20-240 30-360 24S840 18 720 16 480 30 360 36 120 34 0 22Z" fill="currentColor" />
      </svg>
      <svg aria-hidden="true" className="absolute -right-24 -bottom-24 -z-10 h-[26rem] w-[26rem] text-aqua/[0.07]" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
        {[90, 75, 60, 45, 30].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
      </svg>
      <div aria-hidden="true" className="absolute -top-20 left-1/3 -z-10 size-96 rounded-full bg-ocean/25 blur-3xl" />

      <div className="container-x grid gap-10 pt-20 pb-12 sm:pt-24 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] lg:gap-12">
        <div className="max-w-sm">
          <Link href="/" className="inline-flex"><Logo name={name} tone="light" /></Link>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-white/70">{dict.footer.intro}</p>
          <SocialIcons className="mt-6" itemClassName="size-10 bg-white/[0.08] text-white ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-aqua hover:text-navy" />
        </div>

        <nav aria-label={dict.footer.quickLinks}>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-aqua uppercase">{dict.footer.quickLinks}</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {explore.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}<ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label={dict.footer.more}>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-aqua uppercase">{dict.footer.more}</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {more.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}<ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-aqua uppercase">{dict.footer.contact}</h2>
          <ul className="mt-5 space-y-4 text-[0.95rem] text-white/70">
            <li><a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 transition-colors hover:text-white"><Phone className="size-4 shrink-0 text-aqua" aria-hidden="true" />{siteConfig.contact.phone}</a></li>
            <li><a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 break-all transition-colors hover:text-white"><Mail className="size-4 shrink-0 text-aqua" aria-hidden="true" />{siteConfig.contact.email}</a></li>
            <li className="flex items-start gap-3"><MapPin className="mt-1 size-4 shrink-0 text-aqua" aria-hidden="true" />{siteConfig.contact.address.en}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {name}. {dict.footer.rights}</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy-policy" className="transition-colors hover:text-white">{dict.footer.privacy}</Link></li>
            <li><Link href="/terms" className="transition-colors hover:text-white">{dict.footer.terms}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
