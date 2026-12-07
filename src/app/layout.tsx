import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";
import { getDictionary } from "@/lib/i18n";
import { siteConfig } from "@/config/site";
import { getNavigation } from "@/data/navigation";
import { organizationJsonLd, siteUrl, websiteJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/common/MotionProvider";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { JsonLd } from "@/components/common/JsonLd";
import { ScrollAnimations } from "@/components/common/ScrollAnimations";

const jakarta = localFont({
  src: "../fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAFBFA",
  width: "device-width",
  initialScale: 1,
};

const dict = getDictionary();
const name = siteConfig.name.en;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${name} — ${dict.meta.homeTitle}`, template: `%s | ${name}` },
  description: dict.meta.homeDescription,
  applicationName: name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        {/* Hide reveal targets before first paint only when motion is allowed; failsafe shows them if scripts never run. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('gsap-anim');setTimeout(function(){if(!window.__gsapReady)d.classList.remove('gsap-anim')},4000)}}catch(e){}})();",
          }}
        />
      </head>
      <body className="min-h-dvh bg-canvas font-sans">
        <a href="#main" className="sr-only z-[100] rounded-full bg-navy px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {dict.nav.skip}
        </a>
        <MotionProvider>
          <Navbar
            locale="en"
            siteName={name}
            items={getNavigation(dict)}
            labels={{ enquiry: dict.nav.enquiry, openMenu: dict.nav.openMenu, closeMenu: dict.nav.closeMenu, mainNav: dict.nav.mainNav }}
          />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer dict={dict} />
          <WhatsAppButton label={dict.common.whatsapp} />
          <ScrollAnimations />
        </MotionProvider>
        <JsonLd data={[organizationJsonLd("en"), websiteJsonLd("en")]} />
      </body>
    </html>
  );
}
