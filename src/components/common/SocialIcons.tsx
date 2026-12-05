import { siteConfig, type SocialKey } from "@/config/site";
import { cn } from "@/lib/utils";

const paths: Record<SocialKey, { label: string; d: string }> = {
  facebook: { label: "Facebook", d: "M14 8.5V6.8c0-.8.5-1 1-1h2V2.5h-2.8C11.1 2.5 10.4 4.8 10.4 6.3v2.2H8.5V12h1.9v9.5H14V12h2.7l.4-3.5H14Z" },
  instagram: {
    label: "Instagram",
    d: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 2.5c-2.6 0-2.9 0-3.9.1C5 2.7 3 4.6 2.6 7.6c-.1 1-.1 1.4-.1 4.4s0 3.3.1 4.4c.4 3 2.4 4.9 5.5 5.1 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c3-.2 5-2.1 5.4-5.1.1-1 .1-1.4.1-4.4s0-3.3-.1-4.4c-.4-3-2.4-4.9-5.4-5-1-.1-1.3-.1-3.9-.1Zm0 1.7c2.5 0 2.8 0 3.8.1 2.2.1 3.4 1.2 3.6 3.5.1 1 .1 1.3.1 4.2s0 3.2-.1 4.2c-.2 2.3-1.4 3.4-3.6 3.5-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-2.2-.1-3.4-1.2-3.6-3.5-.1-1-.1-1.3-.1-4.2s0-3.2.1-4.2c.2-2.3 1.4-3.4 3.6-3.5 1-.1 1.3-.1 3.8-.1Z",
  },
  youtube: { label: "YouTube", d: "M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" },
  linkedin: { label: "LinkedIn", d: "M6.9 8.8H3.5V20h3.4V8.8ZM5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM20.5 13.6c0-3-.7-5.1-4.1-5.1-1.6 0-2.7.9-3.2 1.7V8.8H10V20h3.4v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.3l-.1-6.4Z" },
};

export function SocialIcons({ className, itemClassName, size = 16 }: { className?: string; itemClassName?: string; size?: number }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {(Object.keys(siteConfig.social) as SocialKey[]).map((key) => (
        <li key={key}>
          <a
            href={siteConfig.social[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={paths[key].label}
            className={cn("grid place-items-center rounded-full transition-colors", itemClassName)}
          >
            <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
              <path d={paths[key].d} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
