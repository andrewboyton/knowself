import { Link, useParams } from "react-router-dom";
import { Band, Chevron, Icon, PageHero } from "./components";
import { NotFoundPage } from "./pages";
import { CONTACT } from "./content";
import { HELP_NOW, SPORT_HUB, SPORTS, THEMES, type Finding, type Source, type ThemeId } from "./sport";

const themeOf = (id: ThemeId) => THEMES.find((t) => t.id === id)!;

function Breadcrumb({ sport }: { sport?: string }) {
  return (
    <nav aria-label="Breadcrumb" className="deck-x bg-white pt-8">
      <ol className="mx-auto flex max-w-[1312px] flex-wrap items-center gap-2 text-[14px] font-light text-grey-text">
        <li>
          <Link to="/organisations" className="link">
            Organisations
          </Link>
        </li>
        <li aria-hidden="true">
          <Chevron className="h-3 w-2 text-brand" />
        </li>
        <li>
          {sport ? (
            <Link to="/organisations/sport" className="link">
              Sport
            </Link>
          ) : (
            <span aria-current="page">Sport</span>
          )}
        </li>
        {sport && (
          <>
            <li aria-hidden="true">
              <Chevron className="h-3 w-2 text-brand" />
            </li>
            <li aria-current="page">{sport}</li>
          </>
        )}
      </ol>
    </nav>
  );
}

function SourceLinks({ sources }: { sources: Source[] }) {
  return (
    <p className="mt-3 text-[13px] font-light text-caption">
      Sources:{" "}
      {sources.map((s, i) => (
        <span key={s.url}>
          {i > 0 && "; "}
          <a href={s.url} className="link" target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        </span>
      ))}
    </p>
  );
}

function SportCards({ exclude }: { exclude?: string }) {
  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {SPORTS.filter((s) => s.slug !== exclude).map((s) => (
        <li key={s.slug}>
          <Link
            to={`/organisations/sport/${s.slug}`}
            className="group flex h-full flex-col justify-between rounded-2xl bg-deck-gradient p-7 text-white transition hover:shadow-lg"
          >
            <span>
              <span className="block text-[26px] font-medium">{s.name}</span>
              <span className="mt-2 block text-[16px] font-light text-white/90">{s.strap}</span>
            </span>
            <span className="mt-8 inline-flex items-center gap-2 text-[16px] font-medium">
              Read more <Chevron />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function HelpNow({ extra = [] }: { extra?: { name: string; detail: string }[] }) {
  return (
    <section className="deck-x border-t border-grey-light bg-white py-12" aria-labelledby="help-now-title">
      <div className="mx-auto max-w-[1312px]">
        <h2 id="help-now-title" className="text-[20px] font-medium">
          {HELP_NOW.title}
        </h2>
        <p className="mt-2 text-[16px] font-light text-grey-text">{HELP_NOW.intro}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[...HELP_NOW.items, ...extra].map((h) => (
            <li key={h.name} className="rounded-xl border border-grey-light p-5">
              <span className="block text-[16px] font-medium">{h.name}</span>
              <span className="mt-1 block text-[15px] font-light text-grey-text">{h.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TalkToUs({ sport }: { sport?: string }) {
  return (
    <Band tone="grey" title="Talk to us">
      <p className="mt-4 max-w-2xl text-[18px] font-light">
        {sport
          ? `Clubs, academies, governing bodies and player associations in ${sport.toLowerCase()}: we'd love to hear how Self could help your people.`
          : "Clubs, academies, governing bodies and player associations: we'd love to hear how Self could help your people."}
      </p>
      <a className="btn-primary mt-8" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Self for ${sport ?? "sport"}`)}`}>
        Email {CONTACT.email}
      </a>
    </Band>
  );
}

export function SportHubPage() {
  return (
    <>
      <Breadcrumb />
      <PageHero label="Organisations · Sport" title={SPORT_HUB.strap}>
        <p>{SPORT_HUB.intro}</p>
      </PageHero>
      <Band title="What UK sport has learned">
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {SPORT_HUB.common.map((c) => {
            const t = themeOf(c.theme);
            return (
              <li key={c.text} className="flex gap-5">
                <Icon name={t.icon} className="h-10 w-10 shrink-0 text-brand" />
                <div>
                  <h3 className="text-[19px] font-medium">{t.name}</h3>
                  <p className="mt-2 text-[17px] font-light leading-relaxed">{c.text}</p>
                  <SourceLinks sources={c.sources} />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-12 max-w-3xl text-[18px] font-light">{SPORT_HUB.duty}</p>
        <SourceLinks sources={[SPORT_HUB.dutySource]} />
      </Band>
      <Band tone="grey" title="Choose your sport">
        <SportCards />
      </Band>
      <HowSelfHelpsAll />
      <TalkToUs />
      <HelpNow />
    </>
  );
}

function HowSelfHelpsAll() {
  const rows: { name: string; icon: string; text: string }[] = [
    { name: "Self Reflection", icon: "reflection", text: "A private place to capture how training, coaching and competition make you feel, in a few taps." },
    { name: "Self Health", icon: "health", text: "Patterns over time, so problems are noticed early. No calorie counting and no weight tracking." },
    { name: "Self Disclosure", icon: "disclosure", text: "Record concerns in your own words and choose if and when to share them with your club or governing body." },
    { name: "Self Community", icon: "community", text: "Connect with others who understand, with Self ambassadors keeping conversations safe." },
    { name: "Self Service", icon: "service", text: "Find qualified specialists, from eating disorder support to career transition." },
  ];
  return (
    <section className="deck-x deck-y bg-deck-gradient text-white">
      <div className="mx-auto max-w-[1312px]">
        <h2 className="text-[22px] font-medium md:text-[28px]">How Self helps athletes</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {rows.map((r) => (
            <li key={r.name}>
              <Icon name={r.icon} className="h-10 w-10" />
              <h3 className="mt-4 text-[19px] font-medium">{r.name}</h3>
              <p className="mt-2 text-[16px] font-light leading-relaxed text-white/95">{r.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-3xl text-[18px] font-light">
          For organisations, EnSuite turns anonymous, combined insight into a clear picture of culture and welfare, so clubs and governing bodies can act early.
        </p>
      </div>
    </section>
  );
}

export function SportPage() {
  const { slug } = useParams();
  const sport = SPORTS.find((s) => s.slug === slug);
  if (!sport) return <NotFoundPage />;
  const byTheme = (id: ThemeId) => sport.selfHelps.find((h) => h.theme === id);
  return (
    <>
      <Breadcrumb sport={sport.name} />
      <PageHero label="Organisations · Sport" title={`Self for ${sport.name.toLowerCase()}`}>
        <p className="font-medium">{sport.strap}</p>
        <p className="mt-4">{sport.intro}</p>
      </PageHero>
      <nav aria-label="On this page" className="deck-x sticky top-16 z-30 border-b border-grey-light bg-white/95 backdrop-blur">
        <ul className="mx-auto flex max-w-[1312px] gap-6 overflow-x-auto py-3">
          {sport.findings.map((f) => {
            const t = themeOf(f.theme);
            return (
              <li key={f.theme} className="shrink-0">
                <a href={`#${f.theme}`} className="flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-brand-ink">
                  <Icon name={t.icon} className="h-5 w-5" />
                  {t.name}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      {sport.findings.map((f: Finding, i) => {
        const t = themeOf(f.theme);
        const help = byTheme(f.theme);
        return (
          <section key={f.theme} id={f.theme} className={`deck-x deck-y scroll-mt-32 ${i % 2 ? "bg-grey-light" : "bg-white"}`} aria-labelledby={`${f.theme}-title`}>
            <div className="mx-auto grid max-w-[1312px] gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14">
              <div>
                <div className="flex items-center gap-4">
                  <Icon name={t.icon} className="h-10 w-10 text-brand" />
                  <h2 id={`${f.theme}-title`} className="text-[22px] font-medium md:text-[28px]">
                    {t.name}
                  </h2>
                </div>
                <p className="mt-3 text-[14px] font-medium text-brand-ink">The problem</p>
                <p className="mt-2 text-[17px] font-light leading-relaxed md:text-[18px]">{f.text}</p>
                <SourceLinks sources={f.sources} />
              </div>
              {help && (
                <div className="self-start rounded-2xl bg-deck-gradient p-7 text-white">
                  <p className="text-[14px] font-medium">How Self can help</p>
                  <p className="mt-3 text-[17px] font-light leading-relaxed">{help.text}</p>
                </div>
              )}
            </div>
          </section>
        );
      })}
      <section className="deck-x deck-y bg-white">
        <div className="mx-auto max-w-[1312px]">
          <h2 className="text-[22px] font-medium md:text-[28px]">For clubs and governing bodies</h2>
          <p className="mt-4 max-w-3xl text-[18px] font-light leading-relaxed">{sport.forOrganisations}</p>
          <Link to="/organisations" className="mt-6 inline-flex min-h-[48px] items-center gap-2 text-lg font-medium text-brand-ink hover:underline">
            About EnSuite <Chevron />
          </Link>
        </div>
      </section>
      <TalkToUs sport={sport.name} />
      <Band title="Other sports">
        <SportCards exclude={sport.slug} />
      </Band>
      <HelpNow extra={sport.extraHelp} />
    </>
  );
}

/** Teaser used on the Organisations page. */
export function IndustriesBand() {
  return (
    <Band id="industries" title="Industries">
      <p className="mt-4 max-w-2xl text-[18px] font-light">How Self helps people in specific sectors, starting with sport.</p>
      <Link to="/organisations/sport" className="mt-8 flex max-w-xl items-center justify-between rounded-2xl bg-deck-gradient p-7 text-white hover:shadow-lg">
        <span>
          <span className="block text-[26px] font-medium">Sport</span>
          <span className="mt-1 block text-[16px] font-light">Football · Swimming · Gymnastics · Cycling</span>
        </span>
        <Chevron className="h-6 w-4" />
      </Link>
    </Band>
  );
}
