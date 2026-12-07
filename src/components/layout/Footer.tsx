import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { siteConfig } from "@/config/site";
import { galleryItems } from "@/data/gallery";
import { Logo } from "@/components/common/Logo";
import { SocialIcons } from "@/components/common/SocialIcons";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

/** One footer for every page: deep-teal gradient, newsletter panel, link columns, gallery thumbnails, contact. */
export function Footer({ dict }: { dict: Dictionary }) {
  const f = dict.footer;
  const name = siteConfig.name.en;
  const year = new Date().getFullYear();
  const company = [
    { label: dict.nav.about, href: "/about" },
    { label: dict.nav.solutions, href: "/solutions" },
    { label: dict.nav.species, href: "/species" },
    { label: dict.nav.projects, href: "/projects" },
  ];
  const explore = [
    { label: dict.nav.gallery, href: "/gallery" },
    { label: dict.nav.products, href: "/products" },
    { label: dict.nav.news, href: "/news" },
    { label: dict.nav.contact, href: "/contact" },
  ];
  const thumbs = galleryItems.slice(0, 6);
  const linkCls = "group inline-flex items-center gap-1 text-white/70 transition-colors duration-300 hover:text-white";
  const heading = "text-xs font-bold tracking-[0.2em] text-[#8be6df] uppercase";

  return (
    <footer className="bg-deep-grad relative isolate overflow-hidden text-white">
      {/* decorative waves + rings */}
      <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-8 w-full text-canvas sm:h-12">
        <path d="M0 0h1440v22c-120 20-240 30-360 24S840 18 720 16 480 30 360 36 120 34 0 22Z" fill="currentColor" />
      </svg>
      <svg aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-[28rem] w-[28rem] text-aqua/[0.08]" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
        {[90, 75, 60, 45, 30].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
      </svg>
      <svg aria-hidden="true" className="absolute bottom-24 left-0 -z-10 w-full text-white/[0.04]" viewBox="0 0 1440 200" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2">
        {[0, 1, 2].map((i) => <path key={i} d={`M0 ${80 + i * 40} C240 ${40 + i * 40} 480 ${130 + i * 40} 720 ${80 + i * 40} S1200 ${40 + i * 40} 1440 ${90 + i * 40}`} />)}
      </svg>

      <div className="container-x pt-20 sm:pt-24">
        {/* newsletter */}
        <div className="glass relative grid gap-6 overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12 lg:p-10">
          <div aria-hidden="true" className="absolute -top-16 -left-10 size-48 rounded-full bg-aqua/25 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">{f.newsletterTitle}</h2>
            <p className="mt-2 text-white/70">{f.newsletterText}</p>
          </div>
          <div className="relative">
            <NewsletterForm
              labels={{ label: f.newsletterLabel, subscribe: f.subscribe, subscribing: f.subscribing, success: f.subscribed, notConfigured: f.notConfigured, invalid: f.invalidEmail, failure: f.failure }}
            />
          </div>
        </div>

        {/* columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.75fr_0.75fr_1.1fr] lg:gap-12">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex"><Logo name={name} tone="light" /></Link>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-white/70">{f.intro}</p>
            <ul className="mt-6 space-y-3 text-[0.95rem] text-white/75">
              <li><a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 transition-colors hover:text-white"><span className="grid size-8 place-items-center rounded-full bg-white/10 text-[#8be6df]"><Phone className="size-4" aria-hidden="true" /></span>{siteConfig.contact.phone}</a></li>
              <li><a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 break-all transition-colors hover:text-white"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#8be6df]"><Mail className="size-4" aria-hidden="true" /></span>{siteConfig.contact.email}</a></li>
              <li className="flex items-start gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#8be6df]"><MapPin className="size-4" aria-hidden="true" /></span><span className="pt-1">{siteConfig.contact.address.en}</span></li>
            </ul>
          </div>

          {[{ title: f.quickLinks, items: company }, { title: f.more, items: explore }].map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className={heading}>{col.title}</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {col.items.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                      <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className={heading}>{f.gallery}</h2>
            <ul className="mt-5 grid grid-cols-3 gap-2">
              {thumbs.map((g) => (
                <li key={g.id}>
                  <Link href="/gallery" className="group relative block aspect-square overflow-hidden rounded-xl ring-1 ring-white/10" aria-label={`${dict.nav.gallery}: ${g.alt.en}`}>
                    <Image src={g.thumb} alt="" fill sizes="90px" quality={55} className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    <span aria-hidden="true" className="absolute inset-0 bg-deep/30 transition-colors group-hover:bg-transparent" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs font-bold tracking-[0.2em] text-[#8be6df] uppercase">{f.follow}</p>
            <SocialIcons className="mt-3" itemClassName="size-10 bg-white/[0.08] text-white ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-br hover:from-aqua hover:to-emerald hover:text-navy-950" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {name}. {f.rights}</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy-policy" className="transition-colors hover:text-white">{f.privacy}</Link></li>
            <li><Link href="/terms" className="transition-colors hover:text-white">{f.terms}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
