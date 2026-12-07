import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "light" | "ghost-light" | "whatsapp" | "coral";
type Size = "sm" | "md" | "lg";

const base =
  "btn-shine group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,background-position,color,box-shadow,transform,border-color] duration-500 ease-out-soft active:scale-[0.98] focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary: "bg-[linear-gradient(120deg,#076e88_0%,#0a8aa3_50%,#14a39c_100%)] bg-[length:160%_100%] bg-left text-white shadow-[0_10px_28px_-10px_rgb(8_126_155/.7)] hover:bg-right hover:shadow-[0_14px_34px_-10px_rgb(20_163_156/.75)] hover:-translate-y-0.5",
  secondary: "bg-aqua text-navy-950 shadow-[0_8px_24px_-10px_rgb(32_184_176/.65)] hover:bg-[#3cc8c0]",
  outline: "border border-navy/15 text-navy hover:border-navy hover:bg-navy hover:text-white",
  light: "bg-white text-navy hover:bg-mist shadow-soft",
  "ghost-light": "border border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-navy hover:-translate-y-0.5",
  coral: "bg-coral text-navy-950 shadow-[0_10px_28px_-10px_rgb(255_122_92/.7)] hover:bg-[#ff8f75] hover:-translate-y-0.5",
  whatsapp: "bg-[#178246] text-white hover:bg-[#126b39]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
};

interface ButtonLinkProps extends Omit<ComponentPropsWithoutRef<"a">, "href"> {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  external?: boolean;
}

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** A link styled as a button. Uses next/link for internal routes, <a> for tel:, mailto:, and external URLs. */
export function ButtonLink({ href, variant = "primary", size = "md", className, children, external, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const isExternal = external || /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={classes} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
