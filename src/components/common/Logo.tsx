import { cn } from "@/lib/utils";

/** Original placeholder brand mark: a fish shape cut by a water line inside a rounded badge. Replace with the real logo. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("shrink-0", className)} aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#0B2538" />
      <path d="M9 21.5c3.2-5.6 8.4-8.2 13.6-7.4 2.9.4 5.4 1.9 7.4 4.1l3-2.7v9.8l-3-2.6c-2.4 2.6-5.6 4-9 3.9-5.1-.1-9.4-2-12-5.1Z" fill="#087E9B" />
      <circle cx="25.4" cy="19.6" r="1.4" fill="#fff" />
      <path d="M6 27.5c2.4 0 2.4-1.6 4.8-1.6s2.4 1.6 4.8 1.6 2.4-1.6 4.8-1.6 2.4 1.6 4.8 1.6 2.4-1.6 4.8-1.6 2.4 1.6 4.8 1.6" fill="none" stroke="#20B8B0" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ name, tone = "dark", className }: { name: string; tone?: "dark" | "light"; className?: string }) {
  const [first, ...rest] = name.split(" ");
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="size-10" />
      <span className="flex flex-col leading-none">
        <span className={cn("text-[1.15rem] font-extrabold tracking-tight", tone === "light" ? "text-white" : "text-navy")}>{first}</span>
        {rest.length > 0 && (
          <span className={cn("logo-sub mt-1 text-[0.68rem] font-semibold tracking-[0.2em] uppercase", tone === "light" ? "text-white/70" : "text-ocean-ink")}>
            {rest.join(" ")}
          </span>
        )}
      </span>
    </span>
  );
}
