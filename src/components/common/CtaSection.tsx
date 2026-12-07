import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "./Button";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  image: string;
  callLabel: string;
}

/** Premium CTA band: gradient panel with photo, decorative rings and two actions. */
export function CtaSection({ eyebrow, title, text, primary, image, callLabel }: Props) {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-x">
        <Reveal from="scale" className="bg-ocean-grad relative isolate grid overflow-hidden rounded-[2.5rem] text-white shadow-[0_40px_80px_-40px_rgb(8_126_155/.7)] lg:grid-cols-[1.15fr_0.85fr]">
          <svg aria-hidden="true" className="absolute -top-20 -left-20 -z-10 size-80 text-white/10" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.5">
            {[90, 70, 50, 30].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
          </svg>
          <div aria-hidden="true" className="absolute right-1/3 -bottom-24 -z-10 size-72 rounded-full bg-emerald/40 blur-3xl" />
          <div className="relative p-8 sm:p-12 lg:p-16">
            <p className="text-xs font-bold tracking-[0.22em] text-white/80 uppercase">{eyebrow}</p>
            <h2 className="mt-4 max-w-xl text-[clamp(1.9rem,1.3rem+2.4vw,3rem)] leading-[1.1] font-extrabold tracking-tight text-white">{title}</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/85">{text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={primary.href} variant="coral" size="lg">
                {primary.label}
                <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={siteConfig.contact.phoneHref} variant="ghost-light" size="lg">
                <Phone className="size-4" aria-hidden="true" />
                {callLabel}
              </ButtonLink>
            </div>
          </div>
          <div className="relative min-h-64 lg:min-h-full">
            <Image src={image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" quality={68} className="object-cover lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#076e88]/40 to-transparent lg:bg-gradient-to-r lg:from-[#0b8fa6]/50" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
