import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SelfLogo } from "@knowself/ui";
import { CONTACT } from "./content";

export const APP_URL = (import.meta.env.VITE_APP_URL as string | undefined) ?? "https://app.knowself.co.uk";

/** Items awaiting review stay off the live site. Preview them with VITE_SHOW_PENDING=true. */
export const SHOW_PENDING = import.meta.env.VITE_SHOW_PENDING === "true";

/** Renders children only when they are cleared for publishing (or in preview, with a label). */
export function Gate({ pending, children }: { pending?: string; children: ReactNode }) {
  if (!pending) return <>{children}</>;
  if (!SHOW_PENDING) return null;
  return (
    <div className="relative outline-dashed outline-2 outline-offset-4 outline-amber-500">
      <span className="absolute -top-3 left-2 z-10 rounded bg-amber-400 px-2 py-0.5 text-xs font-medium text-ink">
        Pending review: {pending}
      </span>
      {children}
    </div>
  );
}

const NAV = [
  { to: "/why-self", label: "Why Self" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/who-its-for", label: "Who it's for" },
  { to: "/organisations", label: "Organisations" },
  { to: "/about", label: "About" },
];

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-grey-light bg-white/95 backdrop-blur">
      <div className="deck-x mx-auto flex h-16 max-w-[1440px] items-center justify-between">
        <Link to="/" className="flex items-baseline gap-2" aria-label="Self by Know Self, home">
          <SelfLogo className="text-3xl" />
          <span className="text-sm font-light text-ink-soft">by Know Self</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) => `text-[15px] hover:text-brand-ink ${isActive ? "font-medium text-brand-ink" : "font-light text-ink"}`}
            >
              {n.label}
            </NavLink>
          ))}
          <a href={APP_URL} className="text-[15px] font-light text-ink hover:text-brand-ink">
            Open the app
          </a>
          <Link to="/register" className="btn-primary !min-h-[44px] !px-6 !text-base">
            Register
          </Link>
        </nav>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
            <span className="h-[2px] bg-ink" />
            <span className="h-[2px] bg-ink" />
            <span className="h-[2px] bg-ink" />
          </span>
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="deck-x border-t border-grey-light bg-white pb-6 lg:hidden" aria-label="Main">
          {/* Wireframe: "Burger = Contact - News - Register" first */}
          {[{ to: "/contact", label: "Contact" }, { to: "/news", label: "News" }, ...NAV].map((n) => (
            <Link key={n.to} to={n.to} className="block border-b border-grey-light py-4 text-lg font-light">
              {n.label}
            </Link>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <Link to="/register" className="btn-primary">
              Register
            </Link>
            <a href={APP_URL} className="btn-outline">
              Open the app
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="deck-x border-t border-grey-light bg-white py-14">
      <div className="mx-auto grid max-w-[1312px] gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="flex items-baseline gap-2">
            <SelfLogo className="text-4xl" />
            <span className="text-sm font-light text-ink-soft">by Know Self</span>
          </p>
          <p className="mt-4 max-w-xs text-[15px] font-light text-ink-soft">Learn, share and help make a difference.</p>
        </div>
        <div>
          <h2 className="text-lg font-medium">Get in touch</h2>
          <p className="mt-3 font-light">
            <a className="link" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </p>
          <Gate>
            {CONTACT.phones.map((p) => (
              <p key={p} className="font-light">
                <a className="link" href={`tel:${p.replace(/[^+\d]/g, "").replace("+440", "+44")}`}>
                  {p}
                </a>
              </p>
            ))}
          </Gate>
          <p className="mt-1 font-light text-ink-soft">{CONTACT.place}</p>
          <h2 className="mt-6 text-lg font-medium">Media enquiries</h2>
          <p className="mt-3 font-light">
            <a className="link" href={`mailto:${CONTACT.media}`}>
              {CONTACT.media}
            </a>
          </p>
        </div>
        <nav aria-label="Footer" className="grid content-start gap-2 font-light">
          {[
            ["/how-it-works", "How it works"],
            ["/privacy-and-data", "Privacy & data"],
            ["/organisations", "For organisations"],
            ["/organisations/sport", "Sport"],
            ["/organisations/defence-and-security", "Defence & Security"],
            ["/roadmap", "Roadmap"],
            ["/news", "News"],
            ["/investors", "Investors"],
            ["/contact", "Contact"],
          ].map(([to, label]) => (
            <Link key={to} to={to} className="hover:text-brand-ink">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-[1312px] text-sm font-light text-ink-soft">
        Know Self Copyright © {new Date().getFullYear()}
      </p>
    </footer>
  );
}

/** Slide-style section: title top-left, generous space, deck margins. */
export function Band({
  id,
  tone = "white",
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  tone?: "white" | "grey" | "night" | "gradient" | "sky";
  title?: string;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const bg = {
    white: "bg-white text-ink",
    grey: "bg-grey-light text-ink",
    night: "bg-night text-white",
    gradient: "bg-deck-gradient text-white",
    sky: "bg-gradient-to-br from-[#e8f1f8] to-white text-ink",
  }[tone];
  return (
    <section id={id} className={`deck-x deck-y ${bg} ${className}`} aria-labelledby={title && id ? `${id}-title` : undefined}>
      <div className="mx-auto max-w-[1312px]">
        {title && (
          <h2 id={id ? `${id}-title` : undefined} className="text-[22px] font-medium leading-tight md:text-[28px]">
            {title}
          </h2>
        )}
        {intro && <div className={`mt-3 max-w-2xl text-[15px] font-light md:text-base ${tone === "white" || tone === "grey" || tone === "sky" ? "text-grey-text" : "text-white/90"}`}>{intro}</div>}
        {children}
      </div>
    </section>
  );
}

export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 16" className={`h-4 w-2.5 shrink-0 ${className}`} aria-hidden="true">
      <path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phone frame matching the deck's mockups. */
export function Phone({ src, alt, children }: { src?: string; alt?: string; children?: ReactNode }) {
  return (
    <div className="relative mx-auto w-[260px] rounded-[42px] bg-[#111] p-[11px] shadow-[0_30px_60px_-24px_rgba(5,9,18,0.5)] md:w-[290px]">
      <div className="overflow-hidden rounded-[32px] bg-white">
        {src ? <img src={src} alt={alt ?? ""} width={467} height={832} className="block h-auto w-full" loading="lazy" /> : children}
      </div>
    </div>
  );
}

export function Icon({ name, className = "h-9 w-9" }: { name: string; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, ReactNode> = {
    learn: (
      <>
        <path {...common} d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
      </>
    ),
    reflection: (
      <>
        <path {...common} d="M9 18h6M10 21h4M12 6a5 5 0 0 0-3 9c.5.4.8 1 .8 1.7h4.4c0-.7.3-1.3.8-1.7a5 5 0 0 0-3-9z" />
        <path {...common} d="M12 1.5V3M4.5 4.5l1 1M19.5 4.5l-1 1M2 11h1.5M20.5 11H22" />
      </>
    ),
    share: (
      <>
        <circle {...common} cx="18" cy="5" r="3" />
        <circle {...common} cx="6" cy="12" r="3" />
        <circle {...common} cx="18" cy="19" r="3" />
        <path {...common} d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" />
      </>
    ),
    speak: <path {...common} d="M4 5h16v10H9l-5 4z" />,
    disclosure: (
      <>
        <path {...common} d="M3 6h18v9H10l-5 4v-4H3z" />
        <path {...common} d="M7 10.5h10" />
      </>
    ),
    connect: (
      <>
        <circle {...common} cx="7" cy="7" r="2.5" />
        <circle {...common} cx="17" cy="7" r="2.5" />
        <path {...common} d="M3 20v-5a4 4 0 0 1 8 0v5M13 20v-5a4 4 0 0 1 8 0v5M11 15h2" />
      </>
    ),
    community: (
      <>
        <circle {...common} cx="12" cy="7" r="2.5" />
        <circle {...common} cx="5" cy="9" r="2" />
        <circle {...common} cx="19" cy="9" r="2" />
        <path {...common} d="M8 20v-3a4 4 0 0 1 8 0v3M2 19v-2a3 3 0 0 1 4.5-2.6M22 19v-2a3 3 0 0 0-4.5-2.6" />
      </>
    ),
    health: <path {...common} d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />,
    service: (
      <>
        <path {...common} d="M12 3l8 3v6c0 4.6-3.4 8-8 9-4.6-1-8-4.4-8-9V6z" />
        <path {...common} d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

/** Small decorative wordmark, bottom-right, as on every slide. */
export function SlideMark({ tone = "red" }: { tone?: "red" | "white" }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute bottom-6 right-[clamp(20px,4.3vw,64px)] hidden md:block">
      <SelfLogo tone={tone} className="text-2xl" />
    </span>
  );
}

export function PageHero({ label, title, children }: { label?: string; title: string; children?: ReactNode }) {
  return (
    <section className="deck-x bg-white pb-6 pt-16 md:pt-24">
      <div className="mx-auto max-w-[1312px]">
        {label && <p className="text-[15px] font-medium text-brand-ink">{label}</p>}
        <h1 className="mt-2 max-w-4xl text-[32px] font-medium leading-[1.15] md:text-[48px]">{title}</h1>
        {children && <div className="mt-6 max-w-3xl text-[20px] font-light leading-snug text-ink md:text-[26px]">{children}</div>}
      </div>
    </section>
  );
}
