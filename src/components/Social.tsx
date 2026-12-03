import { Fragment, type SVGProps } from "react";
import { event, type SocialLink } from "@/content/event";
import { cx } from "@/lib/cx";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export function InstagramIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden focusable={false} {...props}>
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.35" cy="6.65" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false} {...props}>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

export function GlobeIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden focusable={false} {...props}>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M2.75 12h18.5M12 2.75c2.6 2.6 3.9 5.7 3.9 9.25S14.6 18.65 12 21.25C9.4 18.65 8.1 15.55 8.1 12S9.4 5.35 12 2.75Z" />
    </svg>
  );
}

const icons = { Instagram: InstagramIcon, TikTok: TikTokIcon } as const;

export function SocialIcon({ social, size = 20 }: { social: SocialLink; size?: number }) {
  const Icon = icons[social.label];
  return <Icon size={size} />;
}

/** Icon-only links (header). */
export function SocialIconLinks({ className }: { className?: string }) {
  return (
    <ul className={cx("flex items-center gap-1", className)}>
      {event.socials.map((s) => (
        <li key={s.url}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener"
            aria-label={`31 Cafe and Collectibles on ${s.label} (${s.handle})`}
            className="grid size-10 place-items-center rounded-lg text-mist transition-colors hover:bg-white/5 hover:text-white"
          >
            <SocialIcon social={s} size={19} />
          </a>
        </li>
      ))}
    </ul>
  );
}

const rowLink = "group inline-flex items-center gap-3 text-[0.9375rem] font-medium text-white transition-colors hover:text-sun-300";
const rowIcon =
  "grid size-9 place-items-center rounded-lg border border-line-strong text-mist transition-colors group-hover:border-sun-500/60 group-hover:text-sun-400";

/** Icon + handle links (footer and "Find us"). Optionally ends with the website. */
export function SocialHandleLinks({ className, withWebsite = false }: { className?: string; withWebsite?: boolean }) {
  return (
    <ul className={cx("space-y-2.5", className)}>
      {event.socials.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noopener" className={rowLink}>
            <span className={rowIcon}>
              <SocialIcon social={s} size={17} />
            </span>
            <span>
              {s.handle}
              <span className="sr-only"> on {s.label}</span>
            </span>
          </a>
        </li>
      ))}
      {withWebsite ? (
        <li>
          <a href={event.website} className={rowLink}>
            <span className={rowIcon}>
              <GlobeIcon size={17} />
            </span>
            <span>31collectibles.com</span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}

/** Renders copy with the words "Instagram" and "TikTok" linked to 31's accounts. */
export function SocialText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(Instagram|TikTok)/g).map((part, i) => {
        const social = event.socials.find((s) => s.label === part);
        return social ? (
          <a key={i} href={social.url} target="_blank" rel="noopener" className="text-link">
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}
