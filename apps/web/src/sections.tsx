import { useState } from "react";
import { Link } from "react-router-dom";
import { SelfLogo } from "@knowself/ui";
import { PhoneMock } from "./PhoneMock";
import { RegisterInterest } from "./RegisterInterest";
import { Band, Chevron, Gate, Icon, Phone, SlideMark, SHOW_PENDING } from "./components";
import {
  AUDIENCE,
  BENEFITS,
  CHALLENGE,
  DATA,
  FEEDBACK,
  FEEDBACK_PENDING,
  HERO,
  MISSION,
  PILLARS,
  PROBLEM,
  PROBLEM_STATS_PENDING,
  REGISTER,
  SILENCE,
  SOLUTION,
  USPS,
} from "./content";

/* Slide 1 + slide 5 phone */
export function Hero() {
  return (
    <section className="deck-x relative overflow-hidden bg-white pb-16 pt-14 md:pb-24 md:pt-20">
      <div className="mx-auto grid max-w-[1312px] items-center gap-14 md:grid-cols-[1.25fr_1fr]">
        <div className="text-center md:text-left">
          <SelfLogo className="text-[64px] md:text-[88px]" />
          <h1 className="mt-6 text-[32px] font-medium leading-[1.15] md:text-[48px]">{HERO.headline}</h1>
          <p className="mx-auto mt-6 max-w-xl text-[20px] font-light leading-snug md:mx-0 md:text-[26px]">{HERO.sub}</p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <Link to="/register" className="btn-primary">
              Register interest
            </Link>
            <Link to="/how-it-works" className="inline-flex min-h-[48px] items-center gap-2 text-lg font-medium text-brand-ink hover:underline">
              How it works <Chevron />
            </Link>
          </div>
        </div>
        <PhoneMock />
      </div>
    </section>
  );
}

/* Slide 2 */
export function Problem({ asPage = false }: { asPage?: boolean }) {
  const stats = (
    <Gate pending={PROBLEM_STATS_PENDING}>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:max-w-[720px]">
        {PROBLEM.cards.map((c) => (
          <li key={c.big} className="rounded-xl bg-night-card p-6 md:p-8">
            <p className="text-[44px] font-medium leading-none text-brand md:text-[60px]">{c.big}</p>
            <p className="mt-3 text-[17px] font-light leading-snug text-[#939598]">
              {c.lead} <span className="text-white">{c.em}</span> {c.tail}
            </p>
            <p className="mt-4 text-xs italic text-[#939598]">{c.source}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm font-light italic text-[#939598]">{PROBLEM.footnote}</p>
    </Gate>
  );
  // Every card is a statistic, so the whole band waits for refreshed sources.
  if (!SHOW_PENDING) return null;
  return (
    <Band id="problem" tone="night" title={asPage ? undefined : PROBLEM.label} className="relative">
      {asPage && <h2 className="text-[22px] font-medium md:text-[28px]">{PROBLEM.label}</h2>}
      {stats}
      <SlideMark tone="white" />
    </Band>
  );
}

/* Slide 3 */
export function Challenge() {
  return (
    <section className="deck-x deck-y relative bg-gradient-to-r from-night via-[#2a2e35] to-[#5c5f65] text-white">
      <div className="mx-auto max-w-[1312px]">
        <p className="max-w-2xl text-[22px] font-light leading-snug md:text-[30px]">
          {CHALLENGE.leadStart}
          <span className="font-medium">{CHALLENGE.leadEm}</span>
        </p>
        <ul className="mt-10 grid max-w-2xl gap-7">
          {CHALLENGE.items.map((i) => (
            <li key={i.title} className="flex gap-4">
              <Chevron className="mt-2 text-brand" />
              <div>
                <p className="text-[20px] font-medium md:text-[22px]">{i.title}</p>
                <Gate pending={PROBLEM_STATS_PENDING}>
                  <p className="mt-1 text-[17px] font-light text-[#ff7f90]">{i.stat}</p>
                </Gate>
              </div>
            </li>
          ))}
        </ul>
        <Gate pending={PROBLEM_STATS_PENDING}>
          <div className="mt-12 inline-flex max-w-md items-center gap-6 rounded-xl border border-dashed border-white/30 p-6">
            <span className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-white text-[34px] font-bold text-night">
              {CHALLENGE.badge.big}
            </span>
            <span>
              <span className="block text-[22px] font-medium leading-tight text-brand">{CHALLENGE.badge.title}</span>
              <span className="block text-[15px] font-light text-white/90">{CHALLENGE.badge.body}</span>
              <span className="mt-2 block text-xs italic text-[#939598]">{CHALLENGE.badge.source}</span>
            </span>
          </div>
          <p className="mt-8 text-xs font-light text-[#939598]">{CHALLENGE.sources}</p>
        </Gate>
      </div>
      <SlideMark />
    </section>
  );
}

/* Slide 4 */
export function Silence() {
  return (
    <Band id="silence" tone="night" title={SILENCE.title} className="relative">
      <ul className="mt-10 grid max-w-3xl gap-7">
        {SILENCE.paragraphs.map((p) => (
          <Gate key={p.text.slice(0, 20)} pending={p.pending}>
            <li className="flex gap-5">
              <Chevron className="mt-1.5 text-white" />
              <p className="text-[17px] font-light leading-relaxed md:text-[18px]">{p.text}</p>
            </li>
          </Gate>
        ))}
      </ul>
      <SlideMark tone="white" />
    </Band>
  );
}

/* Slide 5 */
export function Solution() {
  return (
    <section className="deck-x deck-y relative bg-deck-gradient text-white">
      <div className="mx-auto max-w-[1312px]">
        <h2 className="text-[22px] font-medium md:text-[28px]">{SOLUTION.label}</h2>
        <div className="mt-10 grid items-center gap-14 md:grid-cols-[1fr_1.35fr]">
          <div className="order-2 md:order-1">
            <PhoneMock />
          </div>
          <div className="order-1 md:order-2">
            <SelfLogo tone="white" className="text-[56px] md:text-[72px]" />
            <p className="mt-6 text-[24px] font-light leading-snug md:text-[32px]">{SOLUTION.p1}</p>
            <p className="mt-6 text-[24px] font-light leading-snug md:text-[32px]">{SOLUTION.p2}</p>
            <p className="mt-8 text-[24px] font-medium leading-snug md:text-[32px]">{SOLUTION.strap}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Slide 6 */
export function Benefits() {
  return (
    <Band id="benefits" title={BENEFITS.title} className="relative">
      <div className="mt-14 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.columns.map((c, i) => (
          <div
            key={c.title}
            className={`px-6 text-center ${i > 0 ? "lg:border-l lg:border-dashed lg:border-grey-mid" : ""} ${i % 2 === 1 ? "sm:border-l sm:border-dashed sm:border-grey-mid lg:border-l" : ""}`}
          >
            <Icon name={c.icon} className="mx-auto h-12 w-12 text-brand" />
            <h3 className="mt-5 text-[22px] font-medium md:text-[24px]">{c.title}</h3>
            <p className="mt-4 text-[16px] font-light">{c.lead}</p>
            <ul className="mt-5 grid gap-2">
              {c.items.map((it) => (
                <Gate key={it.text} pending={it.pending}>
                  <li className="text-[15px] font-medium text-brand-ink">{it.text}</li>
                </Gate>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-16 text-center text-[20px] font-light italic text-grey-text md:text-[24px]">{BENEFITS.quote}</p>
      <Gate pending={BENEFITS.columns[3].items[0].pending}>
        <p className="mt-10 text-xs font-light text-caption">{BENEFITS.citation}</p>
      </Gate>
      <SlideMark />
    </Band>
  );
}

/* Slides 7–11: the deck's icon list, active pillar red with bullets, others faded */
export function HowAppWorks({ title = "How the app works", showLink = true }: { title?: string; showLink?: boolean }) {
  const [active, setActive] = useState(0);
  const pillar = PILLARS[active];
  return (
    <Band id="how-the-app-works" title={title} className="relative">
      <div className="mt-12 grid items-start gap-12 md:grid-cols-[1fr_1.4fr]">
        <div className="order-2 md:order-1">{pillar.screen ? <Phone src={pillar.screen} alt={pillar.screenAlt} /> : <PillarMock id={pillar.id} />}</div>
        <div className="order-1 md:order-2">
          <div role="tablist" aria-label="Self app features" className="grid gap-2">
            {PILLARS.map((p, i) => {
              const on = i === active;
              return (
                <div key={p.id}>
                  <button
                    role="tab"
                    id={`tab-${p.id}`}
                    aria-selected={on}
                    aria-controls={`panel-${p.id}`}
                    onClick={() => setActive(i)}
                    className={`flex min-h-[48px] w-full items-center gap-5 text-left transition ${on ? "text-brand-ink" : "text-brand/60 hover:text-brand"}`}
                  >
                    <Icon name={p.icon} className="h-8 w-8 shrink-0" />
                    <span className="text-[19px] font-medium md:text-[20px]">{p.name}</span>
                  </button>
                  {on && (
                    <ul role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} className="mb-4 ml-[52px] grid gap-1.5">
                      {p.bullets.map((b) => (
                        <li key={b} className="text-[16px] font-light text-grey-text md:text-[17px]">
                          - {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
          {showLink && (
            <Link to="/how-it-works" className="mt-8 inline-flex min-h-[48px] items-center gap-2 text-lg font-medium text-brand-ink hover:underline">
              See how Self works <Chevron />
            </Link>
          )}
        </div>
      </div>
      <SlideMark />
    </Band>
  );
}

/** Phone screens for pillars without a deck screenshot, drawn from the deck's own labels. */
export function PillarMock({ id }: { id: string }) {
  if (id === "self-community") {
    return (
      <Phone>
        <div className="text-[12px]" role="img" aria-label="The Community screen with your groups and groups you may like.">
          <div className="bg-grey-light py-3 text-center text-[15px]">Community</div>
          <div className="grid grid-cols-3 border-b border-grey-light text-center text-[11px] text-ink-soft">
            <span className="py-2">Feed</span>
            <span className="py-2">Friends</span>
            <span className="border-b-2 border-brand py-2 text-ink">Groups</span>
          </div>
          <p className="bg-grey-light px-3 py-2 text-[11px] text-ink-soft">Your groups</p>
          {[
            ["Surgeons - Edinburgh", "146 Members"],
            ["Bullying and undermining", "2k Members"],
          ].map(([n, m], i) => (
            <div key={n} className="flex items-center gap-3 border-b border-grey-light px-3 py-3">
              <span className={`h-10 w-10 rounded ${i ? "bg-app-pink/30" : "bg-app-sky/30"}`} />
              <span>
                <span className="block">{n}</span>
                <span className="block text-[11px] text-ink-soft">{m}</span>
              </span>
            </div>
          ))}
          <p className="bg-grey-light px-3 py-2 text-[11px] text-ink-soft">Groups you may like</p>
          <div className="flex gap-2 p-3">
            <div className="flex h-32 flex-1 flex-col items-center justify-end rounded bg-app-teal/40 p-2 text-center">
              <span className="text-[12px]">Surgeons</span>
              <span className="text-[10px]">Birmingham · 254 Members</span>
              <span className="mt-2 rounded-full bg-brand px-3 py-0.5 text-[10px] text-white">Join</span>
            </div>
            <div className="h-32 w-10 rounded bg-app-yellow/40" />
          </div>
          <MockNav />
        </div>
      </Phone>
    );
  }
  return (
    <Phone>
      <div className="text-[12px]" role="img" aria-label="The Services screen with support and care, and legal support.">
        <div className="bg-grey-light py-3 text-center text-[15px]">Services</div>
        <div className="grid grid-cols-3 border-b border-grey-light text-center text-[11px] text-ink-soft">
          <span className="py-2">Favourites</span>
          <span className="py-2">Recommended</span>
          <span className="border-b-2 border-brand py-2 text-ink">Discover</span>
        </div>
        {["Support & care", "Legal support"].map((s, i) => (
          <div key={s}>
            <p className="bg-grey-light px-3 py-2 text-[11px] text-ink-soft">{s}</p>
            <div className="flex gap-2 p-3">
              {[0, 1].map((k) => (
                <div key={k} className="flex-1 rounded border border-grey-light">
                  <div className={`h-16 ${i ? (k ? "bg-app-blue/25" : "bg-ink/10") : k ? "bg-app-sky/25" : "bg-app-green/20"}`} />
                  <div className="p-2">
                    <span className="block h-1.5 w-4/5 rounded bg-grey-light" />
                    <span className="mt-1 block h-1.5 w-3/5 rounded bg-grey-light" />
                    <span className="mt-2 inline-block rounded-full bg-brand px-2 py-0.5 text-[9px] text-white">More</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <MockNav />
      </div>
    </Phone>
  );
}

function MockNav() {
  return (
    <div className="flex items-end justify-around border-t border-grey-light bg-grey-light px-2 pb-3 pt-2 text-[9px] text-ink-soft">
      <span>Home</span>
      <span>Activity</span>
      <span className="-mt-4 grid h-9 w-9 place-items-center rounded-full bg-brand text-xl leading-none text-white">+</span>
      <span>Community</span>
      <span>Calendar</span>
    </div>
  );
}

/* Slide 12 */
export function Audience() {
  const row = (m: typeof AUDIENCE.surviving, strong: boolean) => (
    <div className="grid items-center gap-6 md:grid-cols-[200px_1fr]">
      <div className="mx-auto grid h-44 w-44 place-items-center rounded-full border-2 border-brand/70 p-6 text-center">
        <div>
          <p className="text-[18px] font-medium">{m.title}</p>
          <p className="mt-2 text-[12px] font-light leading-snug text-caption">{m.body}</p>
        </div>
      </div>
      <ul className="grid gap-4 sm:grid-cols-3">
        {m.quotes.map((q) => (
          <li
            key={q}
            className={`relative rounded-lg border border-grey-mid bg-white px-5 py-4 text-center ${strong ? "text-[17px] font-medium text-brand-ink" : "text-[15px] font-light text-ink"}`}
          >
            {q}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <>
      <section className="deck-x deck-y bg-grey-light">
        <div className="mx-auto max-w-[1312px]">
          <h2 className="text-[22px] font-medium md:text-[28px]">{AUDIENCE.title}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-[auto_1fr_1fr_1fr] md:items-start">
            <li className="flex items-center gap-3 text-[16px] font-medium text-brand-ink" aria-hidden="true">
              {AUDIENCE.stagesLabel} <Chevron className="text-brand" />
            </li>
            {AUDIENCE.stages.map((s) => (
              <li key={s.title}>
                <p className="text-[18px] font-medium">{s.title}</p>
                <p className="mt-1 text-[15px] font-light text-grey-text">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="deck-x deck-y relative bg-white">
        <div className="mx-auto grid max-w-[1312px] gap-14">
          {row(AUDIENCE.surviving, true)}
          {row(AUDIENCE.thriving, false)}
        </div>
        <SlideMark />
      </section>
    </>
  );
}

/* Slide 14 */
export function Mission() {
  return (
    <section className="deck-x deck-y relative bg-deck-gradient text-white">
      <div className="mx-auto max-w-[1312px]">
        <h2 className="text-[22px] font-medium md:text-[28px]">{MISSION.title}</h2>
        <p className="mt-4 max-w-xl text-[16px] font-light md:text-[17px]">{MISSION.intro}</p>
        <ol className="mt-12 grid gap-8 md:ml-[12%] md:gap-10">
          {MISSION.missions.map((m, i) => (
            <li key={m} className="flex items-start gap-5 text-[20px] leading-snug md:text-[24px]">
              <Chevron className="mt-2" />
              <span>
                <span className="font-medium">Mission {i + 1}</span>
                <span className="font-light"> - {m}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <SlideMark tone="white" />
    </section>
  );
}

/* Slide 16 (public version) */
export function DataPromise({ showLink = true }: { showLink?: boolean }) {
  return (
    <Gate pending={DATA.pending}>
      <Band id="data" title={DATA.title} className="relative">
        <div className="mt-10 grid gap-12 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            {DATA.leads.map((l) => (
              <p key={l} className="text-[22px] font-light leading-snug md:text-[28px]">
                {l}
              </p>
            ))}
            <ul className="mt-8 grid gap-4">
              {DATA.points.map((p) => (
                <li key={p} className="flex gap-4 text-[16px] font-light text-grey-text md:text-[17px]">
                  <Chevron className="mt-1.5 text-brand" />
                  {p}
                </li>
              ))}
            </ul>
            {showLink && (
              <Link to="/privacy-and-data" className="mt-8 inline-flex min-h-[48px] items-center gap-2 text-lg font-medium text-brand-ink hover:underline">
                Privacy & data <Chevron />
              </Link>
            )}
          </div>
          <DataDiagram />
        </div>
        <SlideMark />
      </Band>
    </Gate>
  );
}

function DataDiagram() {
  return (
    <svg viewBox="0 0 420 300" className="mx-auto w-full max-w-[460px]" role="img" aria-label="You share only what you choose: from you, through Self, to a research platform or an organisation of your choice, with a firewall in between.">
      <defs>
        <linearGradient id="dg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ef3b54" />
          <stop offset="1" stopColor="#ec5a9b" />
        </linearGradient>
      </defs>
      <path d="M95 150 C150 150 150 70 205 70" fill="none" stroke="#ee3550" strokeDasharray="4 4" strokeWidth="1.5" />
      <path d="M95 150 C150 150 150 230 205 230" fill="none" stroke="#ee3550" strokeDasharray="4 4" strokeWidth="1.5" />
      <line x1="290" y1="20" x2="290" y2="280" stroke="#f47f22" strokeWidth="2" strokeDasharray="6 5" />
      <text x="296" y="34" fontSize="12" fill="#b85a10" fontWeight="500">Firewall</text>
      <path d="M255 230 L345 230" stroke="#939598" strokeWidth="1.5" markerEnd="url(#a)" />
      <circle cx="55" cy="150" r="44" fill="url(#dg)" />
      <text x="55" y="156" textAnchor="middle" fontSize="18" fill="#fff" fontWeight="700">You</text>
      <circle cx="225" cy="70" r="44" fill="#fff" stroke="#ee3550" strokeWidth="2" />
      <text x="225" y="66" textAnchor="middle" fontSize="15" fill="#ee3550" fontWeight="700">Self</text>
      <text x="225" y="84" textAnchor="middle" fontSize="11" fill="#c81a36">Research</text>
      <circle cx="225" cy="230" r="44" fill="#fff" stroke="#ee3550" strokeWidth="2" />
      <text x="225" y="226" textAnchor="middle" fontSize="15" fill="#ee3550" fontWeight="700">Self</text>
      <text x="225" y="244" textAnchor="middle" fontSize="11" fill="#c81a36">Server</text>
      <circle cx="372" cy="230" r="40" fill="#e6e7e8" />
      <text x="372" y="234" textAnchor="middle" fontSize="11" fill="#1d1d1f">Organisation</text>
      <text x="372" y="285" textAnchor="middle" fontSize="10" fill="#58595b">of your choice</text>
    </svg>
  );
}

/* Slide 21 */
export function Usps({ title = "Why Self is different" }: { title?: string }) {
  return (
    <section className="deck-x deck-y relative bg-deck-gradient text-white">
      <div className="mx-auto max-w-[1312px]">
        <h2 className="text-[22px] font-medium md:text-[28px]">{title}</h2>
        <ul className="mt-12 grid gap-6 md:ml-[8%]">
          {USPS.map((u) => (
            <li key={u.lead} className="flex items-start gap-5 text-[19px] leading-snug md:text-[22px]">
              <Chevron className="mt-1.5" />
              <span>
                <span className="font-medium">{u.lead}</span>
                <span className="font-light">{u.rest}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <SlideMark tone="white" />
    </section>
  );
}

/* Slide 26 */
export function Feedback() {
  return (
    <Gate pending={FEEDBACK_PENDING}>
      <Band id="feedback" tone="sky" title="Feedback" className="relative">
        <ul className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {FEEDBACK.map((f) => (
            <li key={f.who}>
              <blockquote className="text-[17px] italic leading-relaxed md:text-[18px]">
                {f.parts[0]}
                <span className="text-brand-ink">{f.parts[1]}</span>
                {f.parts[2]}
              </blockquote>
              <p className="mt-2 text-sm font-light text-caption">{f.who}</p>
            </li>
          ))}
        </ul>
        <SlideMark />
      </Band>
    </Gate>
  );
}

/* Wireframe: register interest */
export function RegisterBand() {
  return (
    <section id="register" className="deck-x deck-y bg-deck-gradient text-center text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-[28px] font-medium md:text-[40px]">{REGISTER.title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-[20px] font-light md:text-[24px]">{REGISTER.body}</p>
        <div className="mt-10">
          <RegisterInterest />
        </div>
      </div>
    </section>
  );
}

/* Wireframe: latest news */
export const NEWS = [
  {
    date: "December 2026",
    title: "Self is coming to the web",
    body: "We're bringing the Self app to app.knowself.co.uk, starting with sign-up and your personal home. Register your interest to hear when new features arrive.",
  },
];

export function LatestNews({ all = false }: { all?: boolean }) {
  return (
    <Band id="news" title="Latest news">
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {NEWS.map((n) => (
          <li key={n.title} className="rounded-xl border border-grey-light p-7">
            <p className="text-sm font-light text-caption">{n.date}</p>
            <h3 className="mt-2 text-[20px] font-medium">{n.title}</h3>
            <p className="mt-3 text-[16px] font-light text-grey-text">{n.body}</p>
          </li>
        ))}
      </ul>
      {!all && (
        <Link to="/news" className="btn-primary mt-10">
          See all news
        </Link>
      )}
    </Band>
  );
}
