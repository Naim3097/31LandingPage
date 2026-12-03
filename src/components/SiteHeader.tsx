import { Logo } from "./Logo";
import { SocialIconLinks } from "./Social";

const links = [
  { href: "#deals", label: "Deals" },
  { href: "#activities", label: "Activities" },
  { href: "#collect", label: "Stamp card" },
  { href: "#cafe", label: "The café" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div aria-hidden className="site-header-bg absolute inset-0 border-b border-line bg-ink-950/90 backdrop-blur-md" />
      <div className="relative container-x flex h-16 items-center justify-between gap-6">
        <a href="#top" aria-label="31 Cafe and Collectibles, back to top">
          <Logo />
        </a>
        <nav aria-label="Page sections" className="hidden items-center gap-8 text-[0.9375rem] font-medium text-mist md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <SocialIconLinks className="hidden lg:flex" />
          <a href="#rsvp" className="btn btn-primary min-h-10 px-5 py-2 text-[0.9375rem]">
            RSVP
          </a>
        </div>
      </div>
    </header>
  );
}
