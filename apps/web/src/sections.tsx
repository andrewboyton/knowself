import { useState } from "react";
import { Link } from "react-router-dom";
import { SelfLogo } from "@knowself/ui";
import { PhoneMock } from "./PhoneMock";
import { RegisterInterest } from "./RegisterInterest";
import { Band, Chevron, Gate, Icon, Phone, SlideMark } from "./components";
import {
  AUDIENCE,
  BENEFITS,
  CHALLENGE,
  DATA,
  FEEDBACK,
    HERO,
  MISSION,
  PILLARS,
  PROBLEM,
  REGISTER,
  SILENCE,
  SOLUTION,
  USPS,
  ROADMAP,
  HISTORY,
  HOLISTIC,
  TWO_WAYS,
  SHARING,
  RESEARCH,
  ORG_PROGRAMME,
  HORIZON_ONE,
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
          <p className="mx-auto mt-4 max-w-xl text-[18px] font-light leading-snug text-grey-text md:mx-0 md:text-[20px]">{HERO.support}</p>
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
  return (
    <section id="problem" className="relative overflow-hidden bg-night text-white" aria-labelledby="problem-title">
      {/* Slide 2: portraits at the left and right edges */}
      <img src="/deck/problem-left.jpg" alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 hidden h-[78%] w-auto object-contain xl:block" />
      <img src="/deck/problem-right.jpg" alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 hidden h-[78%] w-auto object-contain xl:block" />
      <div className="deck-x deck-y relative">
        <div className="mx-auto max-w-[1312px]">
          <h2 id="problem-title" className={`font-medium leading-tight ${asPage ? "text-[22px] md:text-[28px]" : "text-[22px] md:text-[28px]"}`}>
            {PROBLEM.label}
          </h2>
          <ul className="mx-auto mt-10 grid max-w-[640px] gap-4 sm:grid-cols-2">
            {PROBLEM.cards.map((c) => (
              <li key={c.big} className="rounded-xl bg-night-card/95 p-6 md:p-7">
                <p className="text-[44px] font-medium leading-none text-brand md:text-[56px]">{c.big}</p>
                <p className="mt-3 text-[17px] font-light leading-snug text-[#939598]">
                  {c.lead} <span className="text-white">{c.em}</span> {c.tail}
                </p>
                <p className="mt-4 text-xs italic text-[#939598]">{c.source}</p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-[640px] text-sm font-light italic text-[#939598]">{PROBLEM.footnote}</p>
        </div>
      </div>
      <SlideMark tone="white" />
    </section>
  );
}

/* Slide 3 */
export function Challenge() {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      {/* Slide 3: full-bleed photo, text over the dark left side */}
      <img src="/deck/challenge.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-gradient-to-r from-night/95 via-night/80 to-night/10 md:via-night/60" aria-hidden="true" />
      <div className="deck-x deck-y relative">
        <div className="mx-auto max-w-[1312px]">
          <p className="max-w-2xl text-[22px] font-light leading-snug md:text-[30px]">
            {CHALLENGE.leadStart}
            <span className="font-medium">{CHALLENGE.leadEm}</span>
          </p>
          <ul className="mt-10 grid max-w-xl gap-7">
            {CHALLENGE.items.map((i) => (
              <li key={i.title} className="flex gap-4">
                <Chevron className="mt-2 text-brand" />
                <div>
                  <p className="text-[20px] font-medium md:text-[22px]">{i.title}</p>
                  <p className="mt-1 text-[17px] font-light text-[#ff7f90]">{i.stat}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-12 inline-flex max-w-md items-center gap-5">
            <img src="/deck/icon-mind.png" alt="" aria-hidden="true" className="h-28 w-auto shrink-0" />
            <span>
              <span className="block text-[48px] font-bold leading-none">{CHALLENGE.badge.big}</span>
              <span className="mt-1 block text-[22px] font-medium leading-tight text-brand">{CHALLENGE.badge.title}</span>
              <span className="block text-[15px] font-light text-white/90">{CHALLENGE.badge.body}</span>
              <span className="mt-2 block text-xs italic text-[#b5b6b8]">{CHALLENGE.badge.source}</span>
            </span>
          </div>
          <p className="mt-8 text-xs font-light text-[#b5b6b8]">{CHALLENGE.sources}</p>
        </div>
      </div>
      <SlideMark />
    </section>
  );
}

/* Slide 4 */
export function Silence() {
  return (
    <section id="silence" className="relative overflow-hidden bg-night text-white" aria-labelledby="silence-title">
      {/* Slide 4: crowd photo behind the text */}
      <img src="/deck/silence-crowd.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/75 to-night/90" aria-hidden="true" />
      <div className="deck-x deck-y relative">
        <div className="mx-auto max-w-[1312px]">
          <h2 id="silence-title" className="text-[22px] font-medium md:text-[28px]">
            {SILENCE.title}
          </h2>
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
        </div>
      </div>
      <SlideMark tone="white" />
    </section>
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
            <Phone src="/deck/screen-solution.jpg" alt="The Self home screen: Self Health with events, highlights and a score of 85, your apps and news." />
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
  // Slide 12: columns are the life stages; Surviving on the top row, Thriving below, each with its photo.
  const rows = [
    { m: AUDIENCE.surviving, photos: ["/deck/audience-1.jpg", "/deck/audience-2.jpg", "/deck/audience-3.jpg"], strong: true },
    { m: AUDIENCE.thriving, photos: ["/deck/audience-4.jpg", "/deck/audience-6.jpg", "/deck/audience-5.jpg"], strong: false },
  ];
  return (
    <>
      <section className="deck-x deck-y bg-grey-light">
        <div className="mx-auto max-w-[1312px]">
          <h2 className="text-[22px] font-medium md:text-[28px]">{AUDIENCE.title}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-[200px_1fr_1fr_1fr] md:items-start">
            <p className="hidden items-center gap-3 text-[16px] font-medium text-brand-ink md:flex" aria-hidden="true">
              {AUDIENCE.stagesLabel} <Chevron className="text-brand" />
            </p>
            {AUDIENCE.stages.map((s) => (
              <div key={s.title} className="hidden md:block">
                <p className="text-[18px] font-medium">{s.title}</p>
                <p className="mt-1 text-[15px] font-light text-grey-text">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="deck-x deck-y relative bg-white">
        <div className="mx-auto grid max-w-[1312px] gap-16">
          {rows.map(({ m, photos, strong }) => (
            <div key={m.title} className="grid gap-8 md:grid-cols-[200px_1fr_1fr_1fr] md:items-center">
              <div className="mx-auto grid h-44 w-44 place-items-center rounded-full border-2 border-brand/70 p-6 text-center md:mx-0">
                <div>
                  <p className="text-[18px] font-medium">{m.title}</p>
                  <p className="mt-2 text-[12px] font-light leading-snug text-caption">{m.body}</p>
                </div>
              </div>
              {m.quotes.map((q, i) => (
                <figure key={q} className="flex items-center gap-4 md:flex-col md:text-center">
                  <img src={photos[i]} alt="" aria-hidden="true" width={240} height={240} loading="lazy" className="h-24 w-24 shrink-0 rounded-full object-cover md:h-36 md:w-36" />
                  <figcaption>
                    <span className="block text-[13px] font-medium text-caption md:hidden">{AUDIENCE.stages[i].title}</span>
                    <span
                      className={`mt-1 inline-block rounded-lg border border-grey-mid bg-white px-4 py-2.5 ${strong ? "text-[17px] font-medium text-brand-ink" : "text-[15px] font-light text-ink"}`}
                    >
                      {q}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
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
            <li key={m} className={`flex items-start gap-5 text-[20px] leading-snug md:text-[24px] ${i >= 3 ? "opacity-75" : ""}`}>
              {i === 3 && <span className="sr-only">Where we're heading:</span>}
              <Chevron className="mt-2" />
              <span>
                <span className="font-medium">Mission {i + 1}</span>
                <span className="font-light"> - {m}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[14px] font-medium uppercase tracking-wide text-white/80 md:ml-[12%]">Missions 4 and 5: where we're heading</p>
      </div>
      <SlideMark tone="white" />
    </section>
  );
}

/* Slide 16 (public version) */
export function DataPromise({ showLink = true }: { showLink?: boolean }) {
  return (
    <Gate>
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
    <section id="feedback" className="relative overflow-hidden bg-[#eef4f9] text-ink" aria-labelledby="feedback-title">
      {/* Slide 26: portrait on the right, fading into the quotes */}
      <img src="/deck/feedback.jpg" alt="" aria-hidden="true" className="absolute inset-y-0 right-0 hidden h-full w-[55%] object-cover object-right lg:block" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-[#eef4f9] via-[#eef4f9]/95 to-transparent lg:block" aria-hidden="true" />
      <div className="deck-x deck-y relative">
        <div className="mx-auto max-w-[1312px]">
          <h2 id="feedback-title" className="text-[22px] font-medium md:text-[28px]">
            Feedback
          </h2>
          <ul className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2 lg:max-w-[880px]">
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
        </div>
      </div>
      <SlideMark />
    </section>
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

/* Self_Road_Map.pdf: Self → Education + Workplace → Relationships + Family → Life */
export function Roadmap({ showLink = false }: { showLink?: boolean }) {
  return (
    <section id="roadmap" className="deck-x deck-y relative overflow-hidden bg-white" aria-labelledby="roadmap-title">
      <div className="mx-auto max-w-[1312px]">
        <h2 id="roadmap-title" className="text-[22px] font-medium md:text-[28px]">
          {ROADMAP.title}
        </h2>
        <ul className="mt-4 grid gap-1">
          {ROADMAP.principles.map((p) => (
            <li key={p} className="text-[17px] font-light text-caption md:text-[18px]">
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-6 lg:grid-cols-[auto_1fr_1fr_1fr] lg:items-stretch">
          <div className="flex items-center justify-center lg:pr-4">
            <span className="grid h-36 w-36 place-items-center rounded-full bg-deck-gradient">
              <SelfLogo tone="white" className="text-[44px]" />
            </span>
          </div>
          {ROADMAP.phases.map((ph, i) => (
            <div key={ph.when} className={`relative rounded-2xl p-6 md:p-8 ${["bg-[#e6e7e8]", "bg-[#eeeff0]", "bg-[#f5f5f6]"][i]}`}>
              <div className="flex items-baseline justify-between">
                <p className="text-[15px] font-medium text-brand-ink">{ph.label}</p>
                <p className="text-right text-[15px] text-brand-ink">
                  <span className="font-light">Yrs </span>
                  <span className="font-medium">{ph.when.replace("Yrs ", "")}</span>
                </p>
              </div>
              <div className="mx-auto mt-6 grid h-36 w-36 place-items-center rounded-full bg-deck-gradient px-3 text-center text-[18px] font-medium leading-tight text-white">
                <span>
                  {ph.hub.map((h, k) => (
                    <span key={h} className="block">
                      {k > 0 && <span className="block text-[15px]">+</span>}
                      {h}
                    </span>
                  ))}
                </span>
              </div>
              <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
                {ph.applets.map((a) => (
                  <li key={a} className="grid min-w-[88px] place-items-center rounded-xl border border-grey-mid bg-white px-3 py-2.5 text-center leading-tight shadow-sm">
                    <span className="text-[12px] font-light text-caption">My</span>
                    <span className="text-[15px] font-medium">{a}</span>
                  </li>
                ))}
              </ul>
              {ph.extras && (
                <ul className="mt-5 flex flex-wrap justify-center gap-2">
                  {ph.extras.map((x) => (
                    <li key={x} className="rounded-full border border-dashed border-brand/60 px-3 py-1 text-[13px] text-brand-ink">
                      {x}
                    </li>
                  ))}
                </ul>
              )}
              {ph.note && <p className="mt-5 text-center text-[13px] font-light text-grey-text">{ph.note}</p>}
              {i < 2 && <Chevron className="absolute -right-4 top-1/2 hidden h-6 w-4 text-brand lg:block" />}
            </div>
          ))}
        </div>
        {showLink && (
          <Link to="/roadmap" className="mt-10 inline-flex min-h-[48px] items-center gap-2 text-lg font-medium text-brand-ink hover:underline">
            See the roadmap <Chevron />
          </Link>
        )}
      </div>
      <SlideMark />
    </section>
  );
}

/* Coming next in the app (manage-apps_layout_v1) */
export function AppsNext() {
  return (
    <Band tone="grey" title="Apps in Self">
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ROADMAP.next.map((a) => (
          <li key={a.name} className="flex items-center justify-between gap-4 rounded-xl bg-white p-5">
            <span>
              <span className="block text-[18px] font-medium">{a.name}</span>
              <span className="block text-[15px] font-light text-grey-text">{a.line}</span>
            </span>
            <span className={`shrink-0 text-[13px] font-medium ${a.status === "Coming soon" ? "text-brand-ink" : "text-[#1f7a35]"}`}>{a.status}</span>
          </li>
        ))}
      </ul>
    </Band>
  );
}

/* History: from the 2018 and 2019 decks to Self on the web */
export function History() {
  return (
    <Band id="history" title="Our story">
      <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-8 lg:grid-cols-5 lg:gap-6">
        <span className="absolute left-0 right-0 top-[22px] hidden border-t border-dashed border-brand/50 lg:block" aria-hidden="true" />
        {HISTORY.map((h) => (
          <li key={h.year} className="relative">
            <span className="relative inline-grid h-11 place-items-center rounded-full bg-deck-gradient px-5 text-[18px] font-medium text-white">{h.year}</span>
            <h3 className="mt-5 text-[20px] font-medium">{h.title}</h3>
            <ul className="mt-3 grid gap-2">
              {h.points.map((p) => (
                <li key={p} className="flex gap-3 text-[16px] font-light text-grey-text">
                  <Chevron className="mt-1.5 text-brand" />
                  {p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Band>
  );
}

/* ---------- Horizon 1 sections ---------- */

function Ticks({ items, tone = "red" }: { items: string[]; tone?: "red" | "white" }) {
  return (
    <ul className="mt-6 grid gap-4">
      {items.map((p) => (
        <li key={p} className={`flex gap-4 text-[16px] font-light md:text-[17px] ${tone === "white" ? "text-white" : "text-grey-text"}`}>
          <Chevron className={`mt-1.5 ${tone === "white" ? "text-white" : "text-brand"}`} />
          {p}
        </li>
      ))}
    </ul>
  );
}

/* Body / Mind / Life */
export function Holistic() {
  const icons = ["health", "reflection", "connect"];
  return (
    <Band id="body-mind-life" title={HOLISTIC.title} className="relative">
      <p className="mt-4 max-w-3xl text-[20px] font-light leading-snug md:text-[24px]">{HOLISTIC.intro}</p>
      <ul className="mt-12 grid gap-10 md:grid-cols-3">
        {HOLISTIC.lenses.map((l, i) => (
          <li key={l.name} className="md:border-l md:border-dashed md:border-grey-mid md:pl-8 first:md:border-0 first:md:pl-0">
            <span className="grid h-16 w-16 place-items-center rounded-full border border-[#e6e7e8] text-brand">
              <Icon name={icons[i]} />
            </span>
            <h3 className="mt-5 text-[22px] font-medium">{l.name}</h3>
            <p className="mt-2 text-[17px] font-light text-grey-text">{l.line}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {HOLISTIC.examples.map((e) => (
          <li key={e} className="rounded-2xl bg-grey-light p-6 text-[17px] font-light leading-snug">
            {e}
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-3xl text-[16px] font-medium">{HOLISTIC.safety}</p>
      <Link to="/register" className="btn-primary mt-8">
        Register interest
      </Link>
      <SlideMark />
    </Band>
  );
}

/* Individual or employer, and the employer promise */
export function TwoWays({ showLink = true }: { showLink?: boolean }) {
  return (
    <>
      <Band id="two-ways" tone="grey" title={TWO_WAYS.title}>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {TWO_WAYS.options.map((o) => (
            <li key={o.name} className="rounded-2xl bg-white p-8">
              <h3 className="text-[22px] font-medium text-brand-ink">{o.name}</h3>
              <p className="mt-3 text-[17px] font-light leading-snug">{o.line}</p>
            </li>
          ))}
        </ul>
      </Band>
      <Band tone="gradient">
        <p className="text-[26px] font-medium leading-tight md:text-[34px]">{TWO_WAYS.promiseTitle}</p>
        <p className="mt-4 max-w-3xl text-[20px] font-light leading-snug md:text-[24px]">{TWO_WAYS.promise}</p>
        <p className="mt-8 max-w-3xl text-[19px] font-light leading-snug md:text-[20px]">{TWO_WAYS.research}</p>
        {showLink && (
          <Link to="/privacy-and-data#sharing" className="mt-8 inline-flex min-h-[48px] items-center gap-2 text-lg font-medium text-white underline-offset-4 hover:underline">
            How sharing works <Chevron />
          </Link>
        )}
      </Band>
    </>
  );
}

export function Sharing() {
  return (
    <Band id="sharing" title={SHARING.title}>
      <div className="max-w-3xl">
        <Ticks items={SHARING.points} />
      </div>
    </Band>
  );
}

export function Research() {
  return (
    <Band id="research" tone="grey" title={RESEARCH.title}>
      <div className="max-w-3xl">
        <Ticks items={RESEARCH.points} />
      </div>
    </Band>
  );
}

export function OrgProgramme() {
  return (
    <>
      <Band id="wellbeing-programme" title={ORG_PROGRAMME.title}>
        <p className="mt-4 max-w-3xl text-[20px] font-light leading-snug md:text-[24px]">{ORG_PROGRAMME.intro}</p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {ORG_PROGRAMME.points.map((p) => (
            <li key={p} className="rounded-full bg-deck-gradient px-5 py-2.5 text-[16px] font-medium text-white">
              {p}
            </li>
          ))}
        </ul>
      </Band>
      <Band id="wellbeing-plans" tone="grey" title={ORG_PROGRAMME.plansTitle}>
        <p className="mt-4 max-w-3xl text-[18px] font-light leading-snug md:text-[20px]">{ORG_PROGRAMME.plans}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8">
            <h3 className="text-[20px] font-medium">What you see</h3>
            <Ticks items={ORG_PROGRAMME.see} />
          </div>
          <div className="rounded-2xl bg-white p-8">
            <h3 className="text-[20px] font-medium">What you never see</h3>
            <Ticks items={ORG_PROGRAMME.never} />
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-[15px] font-light text-grey-text">{ORG_PROGRAMME.how}</p>
      </Band>
    </>
  );
}

export function HorizonOne() {
  return (
    <Band id="horizon-1" title={HORIZON_ONE.title} intro={HORIZON_ONE.intro}>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HORIZON_ONE.applets.map((a) => (
          <li key={a.name} className="flex items-start justify-between gap-4 rounded-xl border border-grey-mid bg-white p-5 shadow-sm">
            <span>
              <span className="block text-[13px] font-light text-caption">My</span>
              <span className="block text-[18px] font-medium">{a.name}</span>
              <span className="mt-1 block text-[15px] font-light text-grey-text">{a.line}</span>
            </span>
            <span className="shrink-0 text-[13px] font-medium text-brand-ink">Coming soon</span>
          </li>
        ))}
      </ul>
    </Band>
  );
}
