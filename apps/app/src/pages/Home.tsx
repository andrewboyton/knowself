import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { APPS, AppIcon, type AppSlug } from "@knowself/ui";
import { useAuth } from "../lib/auth";

type Org = { id: string; name: string; strapline: string | null; banner_url: string | null; logo_url: string | null };
type News = { id: string; title: string; excerpt: string; image_url: string | null };

/** Home dashboard (Ensos_Homepage_layout_template_v1 / self_home_09 and _10). */
export function Home() {
  const { supabase, session } = useAuth();
  const [orgs, setOrgs] = useState<Org[]>([]);
  const [orgIndex, setOrgIndex] = useState(0);
  const [enabled, setEnabled] = useState<AppSlug[] | null>(null);
  const [news, setNews] = useState<News[]>([]);
  const [moreHealth, setMoreHealth] = useState(false);
  const [moreApps, setMoreApps] = useState(false);
  const [moreNews, setMoreNews] = useState(false);

  useEffect(() => {
    if (!supabase || !session) return;
    supabase
      .from("organisation_memberships")
      .select("organisations(id, name, strapline, banner_url, logo_url)")
      .then(({ data }) => setOrgs(((data ?? []) as unknown as { organisations: Org }[]).map((r) => r.organisations).filter(Boolean)));
    supabase
      .from("user_apps")
      .select("app_slug, enabled")
      .eq("enabled", true)
      .then(({ data }) => setEnabled(((data ?? []) as { app_slug: AppSlug }[]).map((r) => r.app_slug)));
    supabase
      .from("news_items")
      .select("id, title, excerpt, image_url")
      .order("published_at", { ascending: false })
      .limit(4)
      .then(({ data }) => setNews((data ?? []) as News[]));
  }, [supabase, session]);

  const myApps = APPS.filter((a) => enabled?.includes(a.slug));
  const visibleApps = moreApps ? myApps : myApps.slice(0, 2);
  const org = orgs[orgIndex];

  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-6 lg:px-6">
      {/* Organisation strip */}
      <section aria-labelledby="org-title" className="lg:col-span-2">
        <div className="flex items-center justify-between bg-grey-light px-a py-3">
          <h2 id="org-title" className="font-medium">Organisation</h2>
          {orgs.length > 1 && (
            <div className="flex gap-2" role="tablist" aria-label="Your organisations">
              {orgs.map((o, i) => (
                <button
                  key={o.id}
                  role="tab"
                  aria-selected={i === orgIndex}
                  aria-label={o.name}
                  onClick={() => setOrgIndex(i)}
                  className={`h-3 w-3 rounded-full border-2 border-grey-dark ${i === orgIndex ? "bg-grey-dark" : ""}`}
                />
              ))}
            </div>
          )}
        </div>
        {org ? (
          <div
            className="relative flex min-h-[calc(var(--a)*7)] items-center justify-between gap-4 bg-ink bg-cover bg-center px-a py-a text-white"
            style={org.banner_url ? { backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.55), rgba(0,0,0,.2)), url(${org.banner_url})` } : undefined}
          >
            <p className="text-2xl font-medium">{org.name}</p>
            {org.strapline && <p className="text-right text-xl font-light uppercase tracking-wider">{org.strapline}</p>}
          </div>
        ) : (
          <div className="relative overflow-hidden bg-self-gradient px-a py-a text-white">
            <span aria-hidden="true" className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 text-[6rem] font-bold leading-none text-white/15">
              Self
            </span>
            <p className="relative ml-auto max-w-[16rem] text-right text-lg leading-snug">An independent app for you to speak, share and learn about you.</p>
          </div>
        )}
      </section>

      {/* Self Health */}
      <Section title="Self Health" expanded={moreHealth} onToggle={() => setMoreHealth((v) => !v)}>
        <div className="grid grid-cols-3 gap-[2px] bg-grey-light">
          <Tile>
            <span className="h-5 w-5 rounded bg-app-sky" aria-hidden="true" />
            <span className="text-3xl font-light text-app-sky">0</span>
            <span className="text-sm text-ink-soft">Events</span>
          </Tile>
          <Tile>
            <span className="h-5 w-8 rounded-full bg-brand" aria-hidden="true" />
            <span className="text-3xl font-light text-brand">0</span>
            <span className="text-sm text-ink-soft">Highlights</span>
          </Tile>
          <Tile>
            <ScoreRing value={0} />
          </Tile>
        </div>
        <p className="bg-white px-a py-3 text-ink-soft">
          Capture your first experience with the <span className="font-medium text-brand-ink">+</span> button.
        </p>
        {moreHealth && (
          <div className="grid grid-cols-2 gap-[2px] bg-grey-light">
            <Tile>
              <span className="text-sm text-ink-soft">Open events</span>
              <span className="text-2xl font-light text-app-sky">0</span>
            </Tile>
            <Tile>
              <span className="text-sm text-ink-soft">Drafts</span>
              <span className="text-2xl font-light text-app-sky">0</span>
            </Tile>
          </div>
        )}
      </Section>

      {/* Apps */}
      <Section title="Apps" expanded={moreApps} onToggle={myApps.length > 2 ? () => setMoreApps((v) => !v) : undefined}>
        <div className="grid grid-cols-3 gap-[2px] bg-grey-light">
          {enabled === null
            ? [0, 1, 2].map((i) => <Tile key={i}><span className="h-10 w-10 animate-pulse rounded-full bg-grey-light" /></Tile>)
            : visibleApps.map((a) => (
                <div key={a.slug} className="flex h-a6 min-h-[110px] flex-col items-center justify-center gap-2 bg-white" title={`${a.description} (coming soon)`}>
                  <AppIcon slug={a.slug} colour={a.colour} size={44} />
                  <span className="text-ink-soft">{a.name}</span>
                </div>
              ))}
          {enabled !== null && (
            <Link to="/apps" className="flex h-a6 min-h-[110px] flex-col items-center justify-center gap-2 bg-white hover:bg-grey-light/50">
              <AppIcon slug="add" colour="#bbbdc0" size={44} />
              <span className="text-ink-soft">Add</span>
            </Link>
          )}
        </div>
      </Section>

      {/* News */}
      <Section title="News" expanded={moreNews} onToggle={news.length > 1 ? () => setMoreNews((v) => !v) : undefined} className="lg:col-span-2">
        <ul className="divide-y divide-grey-light bg-white">
          {(moreNews ? news : news.slice(0, 1)).map((n) => (
            <li key={n.id} className="flex gap-4 px-a py-4">
              <div className="flex-1">
                <h3 className="font-bold">{n.title}</h3>
                <p className="mt-1 line-clamp-2 text-ink-soft">{n.excerpt}</p>
              </div>
              {n.image_url ? (
                <img src={n.image_url} alt="" className="h-20 w-20 shrink-0 object-cover" />
              ) : (
                <div className="h-20 w-20 shrink-0 bg-self-gradient opacity-80" aria-hidden="true" />
              )}
            </li>
          ))}
          {news.length === 0 && <li className="px-a py-4 text-ink-soft">No news yet.</li>}
        </ul>
      </Section>
    </div>
  );
}

function Section(props: { title: string; expanded: boolean; onToggle?: () => void; children: React.ReactNode; className?: string }) {
  const id = `sec-${props.title.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <section aria-labelledby={id} className={`mt-[2px] ${props.className ?? ""}`}>
      <div className="flex min-h-a2 items-center justify-between bg-grey-light px-a py-3">
        <h2 id={id} className="font-medium">{props.title}</h2>
        {props.onToggle && (
          <button type="button" onClick={props.onToggle} aria-expanded={props.expanded} className="min-h-[44px] text-ink-soft">
            {props.expanded ? "Show less ⌃" : "Show more ⌄"}
          </button>
        )}
      </div>
      {props.children}
    </section>
  );
}

function Tile({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-[110px] flex-col items-center justify-center gap-1 bg-white py-3">{children}</div>;
}

function ScoreRing({ value }: { value: number }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  return (
    <svg width="76" height="76" viewBox="0 0 76 76" role="img" aria-label={`Self Health score ${value} out of 100`}>
      <circle cx="38" cy="38" r={r} fill="none" stroke="#f1f1f2" strokeWidth="5" />
      <circle
        cx="38"
        cy="38"
        r={r}
        fill="none"
        stroke="#60c5bd"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={`${(value / 100) * c} ${c}`}
        transform="rotate(-90 38 38)"
      />
      <text x="38" y="46" textAnchor="middle" fontSize="22" fontWeight="300" fill="#60c5bd">
        {value}
      </text>
    </svg>
  );
}
