import { Link } from "react-router-dom";
import { Band, Chevron, Gate, Icon, PageHero, Phone, APP_URL } from "./components";
import { RegisterInterest } from "./RegisterInterest";
import { IndustriesBand } from "./industryPages";
import {
  Audience,
  Benefits,
  Challenge,
  DataPromise,
  Feedback,
  Hero,
  HowAppWorks,
  LatestNews,
  Mission,
  PillarMock,
  Problem,
  RegisterBand,
  Silence,
  Solution,
  Usps,
  Roadmap,
  AppsNext,
  History,
  Holistic,
  TwoWays,
  Sharing,
  Research,
  OrgProgramme,
  HorizonOne,
} from "./sections";
import { BENEFITS, COMMUNITIES, CONTACT, DATA, ENSUITE, PILLARS, REGISTER, SECTORS, SOLUTION, TEAM } from "./content";

/* Home: deck order, slides 1 → 27 */
export function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Challenge />
      <Silence />
      <Solution />
      <Benefits />
      <HowAppWorks />
      <Holistic />
      <Audience />
      <Mission />
      <DataPromise />
      <TwoWays />
      <Feedback />
      <RegisterBand />
      <LatestNews />
    </>
  );
}

export function WhySelfPage() {
  return (
    <>
      <PageHero label="Why Self" title="The challenge for working professionals is to achieve balance in personal and work life" />
      <Problem asPage />
      <Challenge />
      <Silence />
      <Band>
        <p className="max-w-3xl text-[24px] font-light leading-snug md:text-[32px]">{SOLUTION.p1}</p>
        <Link to="/how-it-works" className="btn-primary mt-8">
          How it works
        </Link>
      </Band>
    </>
  );
}

export function HowItWorksPage() {
  return (
    <>
      <PageHero label="How it works" title="The Self app">
        <p>{SOLUTION.p1}</p>
        <p className="mt-4">{SOLUTION.p2}</p>
        <p className="mt-4 font-medium">{SOLUTION.strap}</p>
      </PageHero>
      <nav aria-label="On this page" className="deck-x sticky top-16 z-30 border-b border-grey-light bg-white/95 backdrop-blur">
        <ul className="mx-auto flex max-w-[1312px] gap-6 overflow-x-auto py-3">
          {PILLARS.map((p) => (
            <li key={p.id} className="shrink-0">
              <a href={`#${p.id}`} className="flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-brand-ink">
                <Icon name={p.icon} className="h-5 w-5" />
                {p.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {PILLARS.map((p, i) => (
        <section key={p.id} id={p.id} className={`deck-x deck-y scroll-mt-32 ${i % 2 ? "bg-grey-light" : "bg-white"}`}>
          <div className="mx-auto grid max-w-[1312px] items-center gap-14 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              {p.screen ? <Phone src={p.screen} alt={p.screenAlt} /> : <PillarMock id={p.id} />}
            </div>
            <div>
              <Icon name={p.icon} className="h-12 w-12 text-brand" />
              <h2 className="mt-4 text-[26px] font-medium text-brand-ink md:text-[32px]">{p.name}</h2>
              <ul className="mt-6 grid gap-3">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-4 text-[18px] font-light md:text-[20px]">
                    <Chevron className="mt-1.5 text-brand" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
      <Holistic />
      <Benefits />
      <RegisterBand />
    </>
  );
}

export function WhoItsForPage() {
  return (
    <>
      <PageHero label="Who it's for" title="Self is for every stage of life" />
      <Audience />
      <Band tone="grey" title="Professions and communities">
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {[
            ["Professions + Industries", SECTORS],
            ["Communities", COMMUNITIES],
          ].map(([h, list]) => (
            <div key={h as string}>
              <h3 className="text-[18px] font-medium">{h as string}</h3>
              <ul className="mt-4 flex flex-wrap gap-3">
                {(list as string[]).map((s) => (
                  <li key={s} className="rounded-full border border-grey-mid bg-white px-5 py-2 text-[15px] font-light">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Band>
      <RegisterBand />
    </>
  );
}

export function OrganisationsPage() {
  return (
    <>
      <PageHero label="For organisations" title="B2B Opportunity - EnSuite">
        <p>{ENSUITE.intro}</p>
      </PageHero>
      <Band title="The EnSuite family">
        <div className="mt-12 flex flex-col items-center">
          <span className="grid h-36 w-36 place-items-center rounded-full bg-gradient-to-br from-app-blue to-app-sky text-[22px] font-medium text-white">
            EnSuite
          </span>
          <span className="h-10 w-px bg-app-blue" aria-hidden="true" />
          <ul className="grid w-full gap-10 border-t border-app-blue pt-10 md:grid-cols-3">
            {ENSUITE.products.map((p) => (
              <Gate key={p.name} pending={p.pending}>
                <li className="text-center">
                  <span className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-app-blue to-app-sky px-4 text-[19px] font-medium text-white">
                    {p.name}
                  </span>
                  <p className="mx-auto mt-5 max-w-xs text-[16px] font-light">{p.line}</p>
                </li>
              </Gate>
            ))}
          </ul>
        </div>
      </Band>
      <OrgProgramme />
      <IndustriesBand />
      <Usps />
      <Feedback />
      <Band tone="grey" title="Talk to us">
        <p className="mt-4 max-w-2xl text-[18px] font-light">Universities, employers, healthcare organisations and regulators: we'd love to hear from you.</p>
        <a className="btn-primary mt-8" href={`mailto:${CONTACT.email}?subject=EnSuite%20enquiry`}>
          Email {CONTACT.email}
        </a>
      </Band>
    </>
  );
}

export function PrivacyDataPage() {
  return (
    <>
      <PageHero label="Privacy & data" title={DATA.title} />
      <DataPromise showLink={false} />
      <TwoWays showLink={false} />
      <Sharing />
      <Research />
      <Gate>
        <Band tone="grey">
          <p className="max-w-3xl text-[17px] font-light">
            This page explains how Self treats your data in plain English. It is not our privacy policy, which will be published before launch. Questions:{" "}
            <a className="link" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </p>
        </Band>
      </Gate>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero label="About" title="We help people learn, share and make healthy decisions." />
      <Mission />
      <History />
      <Gate>
        <Band title="The Core Team">
          <ul className="mt-12 grid gap-12 md:grid-cols-3">
            {TEAM.map((t) => (
              <li key={t.name} className="md:border-l md:border-dashed md:border-grey-mid md:pl-8 first:md:border-0 first:md:pl-0">
                {t.photo ? (
                  <img src={t.photo} alt={`${t.name}, black and white portrait`} width={640} height={640} className="h-40 w-40 rounded-full object-cover" loading="lazy" />
                ) : (
                  <div className="h-40 w-40 rounded-full bg-grey-light" aria-hidden="true" />
                )}
                <p className="mt-5 text-[15px] font-medium text-brand-ink">{t.role}</p>
                <p className="text-[18px] font-medium">{t.name}</p>
                <p className="mt-3 text-[15px] font-light">{t.title}</p>
                {t.bio.map((b) => (
                  <p key={b.slice(0, 20)} className="mt-3 text-[14px] font-light leading-relaxed text-grey-text">
                    {b}
                  </p>
                ))}
              </li>
            ))}
          </ul>
        </Band>
      </Gate>
      <Roadmap showLink />
      <Band tone="grey">
        <p className="text-[18px] font-light">Know Self · {CONTACT.place}</p>
      </Band>
    </>
  );
}

export function RoadmapPage() {
  return (
    <>
      <PageHero label="Roadmap" title="Where Self is going">
        <p>{SOLUTION.p1}</p>
      </PageHero>
      <Roadmap />
      <HorizonOne />
      <AppsNext />
      <History />
      <RegisterBand />
    </>
  );
}

export function NewsPage() {
  return (
    <>
      <PageHero label="News" title="Latest news" />
      <LatestNews all />
      <RegisterBand />
    </>
  );
}

export function InvestorsPage() {
  return (
    <>
      <PageHero label="Investors" title="Know Self">
        <p>We help people learn, share and make healthy decisions. Our investor presentation is available on request.</p>
      </PageHero>
      <Band>
        <a className="btn-primary" href={`mailto:${CONTACT.invest}?subject=Request%20the%20investor%20deck`}>
          Request the investor deck
        </a>
        <p className="mt-4 text-[15px] font-light text-grey-text">
          Or email{" "}
          <a className="link" href={`mailto:${CONTACT.invest}`}>
            {CONTACT.invest}
          </a>
        </p>
      </Band>
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHero label="Contact" title="Get in touch" />
      <Band>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-[22px] font-light">
              <a className="link" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </p>
            <Gate>
              {CONTACT.phones.map((p) => (
                <p key={p} className="mt-2 text-[18px] font-light">
                  {p}
                </p>
              ))}
            </Gate>
            <p className="mt-2 text-[18px] font-light text-grey-text">{CONTACT.place}</p>
          </div>
          <div>
            <h2 className="text-[22px] font-medium">Media enquiries</h2>
            <p className="mt-3 text-[22px] font-light">
              <a className="link" href={`mailto:${CONTACT.media}`}>
                {CONTACT.media}
              </a>
            </p>
          </div>
        </div>
      </Band>
    </>
  );
}

export function RegisterPage() {
  return (
    <>
      <section className="deck-x deck-y bg-deck-gradient text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-[32px] font-medium md:text-[48px]">{REGISTER.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-[20px] font-light md:text-[24px]">{REGISTER.body}</p>
          <div className="mt-10">
            <RegisterInterest />
          </div>
          <p className="mt-10 text-[16px] font-light">
            Already have an account?{" "}
            <a href={APP_URL} className="font-medium underline underline-offset-4">
              Open the app
            </a>
          </p>
        </div>
      </section>
      <p className="sr-only">{BENEFITS.quote}</p>
    </>
  );
}

export function NotFoundPage() {
  return (
    <PageHero label="Page not found" title="Sorry, we can't find that page.">
      <Link to="/" className="btn-primary">
        Go to the home page
      </Link>
    </PageHero>
  );
}
