import { Link, useParams } from "react-router-dom";
import { Band, Chevron, Gate, Icon, PageHero } from "./components";
import { NotFoundPage } from "./pages";
import { CONTACT } from "./content";
import type { Ambassador, Ambassadors, HelpItem, Industry, Source } from "./industry";
import { INDUSTRIES } from "./industries";

const themeOf = (ind: Industry, id: string) => ind.themes.find((t) => t.id === id)!;

function Breadcrumb({ ind, page }: { ind: Industry; page?: string }) {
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
          {page ? (
            <Link to={ind.path} className="link">
              {ind.name}
            </Link>
          ) : (
            <span aria-current="page">{ind.name}</span>
          )}
        </li>
        {page && (
          <>
            <li aria-hidden="true">
              <Chevron className="h-3 w-2 text-brand" />
            </li>
            <li aria-current="page">{page}</li>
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

function PageCards({ ind, exclude }: { ind: Industry; exclude?: string }) {
  const pages = ind.pages.filter((s) => s.slug !== exclude);
  return (
    <ul className={`mt-10 grid gap-5 sm:grid-cols-2 ${pages.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {pages.map((s) => (
        <li key={s.slug}>
          <Link to={`${ind.path}/${s.slug}`} className="group flex h-full flex-col justify-between rounded-2xl bg-deck-gradient p-7 text-white transition hover:shadow-lg">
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

function HelpNow({ ind, extra = [] }: { ind: Industry; extra?: HelpItem[] }) {
  const items = [...ind.help.items, ...extra];
  return (
    <section className="deck-x border-t border-grey-light bg-white py-12" aria-labelledby="help-now-title">
      <div className="mx-auto max-w-[1312px]">
        <h2 id="help-now-title" className="text-[20px] font-medium">
          {ind.help.title}
        </h2>
        <p className="mt-2 text-[16px] font-light text-grey-text">{ind.help.intro}</p>
        <ul className={`mt-5 grid gap-3 sm:grid-cols-2 ${items.length > 4 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {items.map((h) => (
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

function TalkToUs({ ind, name }: { ind: Industry; name?: string }) {
  return (
    <Band tone="grey" title="Talk to us">
      <p className="mt-4 max-w-2xl text-[18px] font-light">{ind.talk(name)}</p>
      <a className="btn-primary mt-8" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Self for ${name ?? ind.name}`)}`}>
        Email {CONTACT.email}
      </a>
    </Band>
  );
}

function HowSelfHelps({ ind }: { ind: Industry }) {
  return (
    <section className="deck-x deck-y bg-deck-gradient text-white">
      <div className="mx-auto max-w-[1312px]">
        <h2 className="text-[22px] font-medium md:text-[28px]">{ind.helps.title}</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {ind.helps.rows.map((r) => (
            <li key={r.name}>
              <Icon name={r.icon} className="h-10 w-10" />
              <h3 className="mt-4 text-[19px] font-medium">{r.name}</h3>
              <p className="mt-2 text-[16px] font-light leading-relaxed text-white/95">{r.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-3xl text-[18px] font-light">{ind.helps.org}</p>
      </div>
    </section>
  );
}

function IndustryHub({ ind }: { ind: Industry }) {
  return (
    <>
      <Breadcrumb ind={ind} />
      <PageHero label={`Organisations · ${ind.name}`} title={ind.hub.strap}>
        <p>{ind.hub.intro}</p>
      </PageHero>
      <Band title={ind.hub.learnedTitle}>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {ind.hub.common.map((c) => {
            const t = themeOf(ind, c.theme);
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
        {ind.hub.note && (
          <>
            <p className="mt-12 max-w-3xl text-[18px] font-light">{ind.hub.note}</p>
            {ind.hub.noteSources && <SourceLinks sources={ind.hub.noteSources} />}
          </>
        )}
      </Band>
      <Band tone="grey" title={ind.hub.chooseTitle}>
        <PageCards ind={ind} />
      </Band>
      <HowSelfHelps ind={ind} />
      <TalkToUs ind={ind} />
      <HelpNow ind={ind} />
    </>
  );
}

function IndustryDetail({ ind, slug }: { ind: Industry; slug?: string }) {
  const page = ind.pages.find((s) => s.slug === slug);
  if (!page) return <NotFoundPage />;
  const byTheme = (id: string) => page.selfHelps.find((h) => h.theme === id);
  return (
    <>
      <Breadcrumb ind={ind} page={page.name} />
      <PageHero label={`Organisations · ${ind.name}`} title={ind.pageTitle(page.name)}>
        <p className="font-medium">{page.strap}</p>
        <p className="mt-4">{page.intro}</p>
      </PageHero>
      <nav aria-label="On this page" className="deck-x sticky top-16 z-30 border-b border-grey-light bg-white/95 backdrop-blur">
        <ul className="mx-auto flex max-w-[1312px] gap-6 overflow-x-auto py-3">
          {page.findings.map((f) => {
            const t = themeOf(ind, f.theme);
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
      {page.findings.map((f, i) => {
        const t = themeOf(ind, f.theme);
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
          <h2 className="text-[22px] font-medium md:text-[28px]">{ind.orgTitle}</h2>
          <p className="mt-4 max-w-3xl text-[18px] font-light leading-relaxed">{page.forOrganisations}</p>
          <Link to="/organisations" className="mt-6 inline-flex min-h-[48px] items-center gap-2 text-lg font-medium text-brand-ink hover:underline">
            About EnSuite <Chevron />
          </Link>
        </div>
      </section>
      <TalkToUs ind={ind} name={page.name} />
      <Band title={ind.otherTitle}>
        <PageCards ind={ind} exclude={page.slug} />
      </Band>
      {page.ambassadors && <AmbassadorsBand name={page.name} data={page.ambassadors} />}
      <HelpNow ind={ind} extra={page.extraHelp} />
    </>
  );
}

/* Same profile style as The Core Team on the About page. */
function Profile({ a, role, large = false }: { a: Ambassador; role: string; large?: boolean }) {
  const size = large ? "h-44 w-44" : "h-36 w-36";
  return (
    <>
      {a.photo ? (
        <img src={a.photo} alt={`${a.name}, black and white portrait`} width={640} height={640} className={`${size} rounded-full object-cover`} loading="lazy" />
      ) : (
        <div className={`${size} rounded-full bg-grey-light`} aria-hidden="true" />
      )}
      <p className="mt-5 text-[15px] font-medium text-brand-ink">{role}</p>
      <p className={`${large ? "text-[20px]" : "text-[18px]"} font-medium`}>{a.name}</p>
      <p className="mt-3 text-[15px] font-light">{a.title}</p>
      <p className="mt-3 text-[14px] font-light leading-relaxed text-grey-text">{a.description}</p>
    </>
  );
}

function AmbassadorsBand({ name, data }: { name: string; data: Ambassadors }) {
  return (
    <Gate pending={data.pending}>
      <Band id="ambassadors" title={`${name} ambassadors`} intro={data.intro}>
        <div className="mt-12 flex flex-col items-center text-center">
          <div className="flex max-w-sm flex-col items-center">
            <Profile a={data.chair} role="Chair Ambassador" large />
          </div>
          <span className="mt-10 h-10 w-px border-l border-dashed border-brand/60" aria-hidden="true" />
        </div>
        <ul className="grid gap-12 border-t border-dashed border-brand/60 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {data.members.map((m, i) => (
            <li key={`${m.name}-${i}`} className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <Profile a={m} role="Ambassador" />
            </li>
          ))}
        </ul>
        <p className="mt-14 text-[16px] font-light text-grey-text">
          Interested in becoming a Self ambassador?{" "}
          <a className="link" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`${name} ambassador`)}`}>
            Email {CONTACT.email}
          </a>
        </p>
      </Band>
    </Gate>
  );
}

export function IndustryHubPage({ id }: { id: keyof typeof INDUSTRIES }) {
  return <IndustryHub ind={INDUSTRIES[id]} />;
}

export function IndustryDetailPage({ id }: { id: keyof typeof INDUSTRIES }) {
  const { slug } = useParams();
  return <IndustryDetail ind={INDUSTRIES[id]} slug={slug} />;
}

/** Industries panel on the Organisations page. */
export function IndustriesBand() {
  return (
    <Band id="industries" title="Industries">
      <p className="mt-4 max-w-2xl text-[18px] font-light">How Self helps people in specific sectors.</p>
      <ul className="mt-8 grid max-w-4xl gap-5 md:grid-cols-2">
        {Object.values(INDUSTRIES).map((ind) => (
          <li key={ind.path}>
            <Link to={ind.path} className="flex h-full items-center justify-between rounded-2xl bg-deck-gradient p-7 text-white hover:shadow-lg">
              <span>
                <span className="block text-[26px] font-medium">{ind.name}</span>
                <span className="mt-1 block text-[16px] font-light">{ind.summary}</span>
              </span>
              <Chevron className="h-6 w-4 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </Band>
  );
}
