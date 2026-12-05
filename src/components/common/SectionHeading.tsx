import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
  action?: ReactNode;
}

export function SectionHeading({ eyebrow, title, text, align = "left", tone = "dark", as: Tag = "h2", className, action }: Props) {
  const center = align === "center";
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", center && "md:flex-col md:items-center", className)}>
      <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
        {eyebrow && (
          <p className={cn("eyebrow mb-4", tone === "light" && "text-aqua")}>
            <span aria-hidden="true" className={cn("h-px w-8 bg-current", center && "hidden")} />
            {eyebrow}
          </p>
        )}
        <Tag
          className={cn(
            "text-[clamp(1.85rem,1.25rem+2.2vw,2.85rem)] leading-[1.12] font-bold tracking-tight",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          {title}
        </Tag>
        {text && (
          <p className={cn("mt-5 text-[clamp(1rem,0.95rem+0.25vw,1.125rem)] leading-relaxed", tone === "light" ? "text-white/75" : "text-slate")}>{text}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
