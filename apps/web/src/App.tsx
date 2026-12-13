import { useState } from "react";
import { SelfLogo } from "@knowself/ui";
import { PhoneMock } from "./PhoneMock";
import { RegisterInterest } from "./RegisterInterest";

const APP_URL = (import.meta.env.VITE_APP_URL as string | undefined) ?? "https://app.knowself.co.uk";

const NAV = [
  { href: "#why", label: "Why Self" },
  { href: "#how", label: "How it works" },
  { href: "#news", label: "News" },
  { href: "#contact", label: "Contact" },
];

export function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Why />
        <How />
        <WhoFor />
        <Principles />
        <Register />
        <News />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-grey-light bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-baseline gap-2" aria-label="Self by Knowself, back to top">
          <SelfLogo className="text-3xl" />
          <span className="text-sm text-ink-soft">by Knowself</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-ink hover:text-brand-ink">
              {n.label}
            </a>
          ))}
          <a href="#register" className="btn-outline !min-h-[40px] !px-5 !text-base">
            Register interest
          </a>
          <a href={APP_URL} className="btn-primary !min-h-[40px] !px-5 !text-base">
            Open the app
          </a>
        </nav>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center md:hidden"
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
        <nav id="mobile-menu" className="border-t border-grey-light bg-white px-6 pb-6 md:hidden" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-grey-light py-4 text-lg">
              {n.label}
            </a>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <a href="#register" onClick={() => setOpen(false)} className="btn-outline">
              Register interest
            </a>
            <a href={APP_URL} className="btn-primary">
              Open the app
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-self-gradient text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-[1.15fr_1fr] md:py-28">
        <div>
          <p className="mb-5 text-lg font-light text-white/90">The Self app</p>
          <h1 className="text-4xl font-medium leading-[1.1] md:text-6xl">
            A tool for increasing self awareness and enabling healthy decision making.
          </h1>
          <p className="mt-6 max-w-xl text-xl font-light text-white/95">
            Capture everyday experiences in a few taps, notice your patterns, and speak out safely when something isn't right.
            You're anonymous by default and you choose what you share.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#register" className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-white px-8 text-lg font-medium text-brand-ink transition hover:bg-grey-light">
              Register interest
            </a>
            <a href={APP_URL} className="inline-flex min-h-[52px] items-center justify-center rounded-full border-2 border-white px-8 text-lg font-medium text-white transition hover:bg-white/15">
              Open the app
            </a>
          </div>
        </div>
        <PhoneMock />
      </div>
    </section>
  );
}

function Why() {
  const items = [
    {
      title: "Your experiences are important",
      body: "Self lets you quickly capture and build up everyday experiences. Use them to discover insights and make healthier decisions.",
    },
    {
      title: "Need to speak out?",
      body: "Build up a collection of experiences that you can share and discuss with an organisation, anonymously if you choose.",
    },
    {
      title: "Become part of the Self community",
      body: "Choose to share your anonymous experiences with our independent research platform to help drive progressive cultural and social change.",
    },
  ];
  return (
    <section id="why" className="section bg-white">
      <div className="container-narrow">
        <p className="eyebrow">Why Self</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-medium leading-tight md:text-5xl">Learn, share and help make a difference.</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {items.map((i, idx) => (
            <div key={i.title}>
              <span
                className="mb-5 block h-1.5 w-12 rounded-full"
                style={{ background: ["#ed2a7b", "#1aa8e0", "#60c5bd"][idx] }}
                aria-hidden="true"
              />
              <h3 className="text-xl font-medium">{i.title}</h3>
              <p className="mt-3 text-lg font-light leading-relaxed text-ink-soft">{i.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function How() {
  const steps = [
    {
      n: "1",
      title: "Self awareness",
      body: "Map your experiences on your Self Health planner to discover patterns, trends and insights.",
      colour: "#60c5bd",
    },
    {
      n: "2",
      title: "Share",
      body: "Choose to share or discuss your experiences anonymously with an organisation.",
      colour: "#ed2a7b",
    },
    {
      n: "3",
      title: "Research",
      body: "Choose to share your anonymous experiences with our research platform. We'll keep you updated on how your data is being used for good.",
      colour: "#1aa8e0",
    },
  ];
  return (
    <section id="how" className="section bg-grey-light">
      <div className="container-narrow">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-3 text-3xl font-medium leading-tight md:text-5xl">How do I use the app?</h2>
        <div className="mt-10 rounded-3xl bg-white p-8 md:p-10">
          <h3 className="text-2xl font-medium">Build experiences</h3>
          <p className="mt-3 max-w-2xl text-lg font-light text-ink-soft">
            Use our quick, icon-based, one-touch experience builder. Tap the <span className="font-medium text-brand-ink">+</span> button,
            pick what happened and how it affected you, and you're done.
          </p>
        </div>
        <h3 className="mt-14 text-2xl font-medium">What do I do with my experiences?</h3>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="rounded-3xl bg-white p-8">
              <span
                className="grid h-12 w-12 place-items-center rounded-full text-xl font-medium text-white"
                style={{ background: s.colour }}
                aria-hidden="true"
              >
                {s.n}
              </span>
              <h4 className="mt-5 text-xl font-medium">{s.title}</h4>
              <p className="mt-2 text-lg font-light leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhoFor() {
  const themes = [
    { title: "Bullying, harassment and abuse", body: "Record what happened, when it suits you, and decide if and when to raise it." },
    { title: "Wanting things to change", body: "Spot what helps and what holds you back, so you can make changes that last." },
    { title: "Feeling disorientated or isolated", body: "Understand your patterns and find support without having to explain yourself first." },
  ];
  return (
    <section className="section bg-white">
      <div className="container-narrow grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-start">
        <div>
          <p className="eyebrow">Who it's for</p>
          <h2 className="mt-3 text-3xl font-medium leading-tight md:text-4xl">
            For students, people starting out and working professionals trying to keep life and work in balance.
          </h2>
        </div>
        <ul className="divide-y divide-grey-light border-y border-grey-light">
          {themes.map((t) => (
            <li key={t.title} className="py-6">
              <h3 className="text-xl font-medium">{t.title}</h3>
              <p className="mt-2 text-lg font-light text-ink-soft">{t.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Principles() {
  const items = [
    { title: "Anonymous by default", body: "You don't need to give your real name to use Self." },
    { title: "You choose what you share", body: "Nothing leaves your account unless you decide to share it." },
    { title: "Independent", body: "Self sits between you and any organisation, so you can speak out safely." },
  ];
  return (
    <section className="bg-ink px-6 py-16 text-white">
      <ul className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3">
        {items.map((i) => (
          <li key={i.title}>
            <h3 className="text-xl font-medium">{i.title}</h3>
            <p className="mt-2 text-lg font-light text-white/80">{i.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Register() {
  return (
    <section id="register" className="section bg-self-gradient text-center text-white">
      <div className="container-narrow">
        <h2 className="text-3xl font-medium md:text-5xl">Interested in finding out more?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-xl font-light">
          Register below for development updates and be the first to get your hands on the app.
        </p>
        <div className="mt-10">
          <RegisterInterest />
        </div>
      </div>
    </section>
  );
}

function News() {
  return (
    <section id="news" className="section bg-white">
      <div className="container-narrow">
        <p className="eyebrow">News</p>
        <h2 className="mt-3 text-3xl font-medium md:text-4xl">Latest news</h2>
        <article className="mt-10 grid gap-6 rounded-3xl border border-grey-light p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm text-ink-soft">December 2026</p>
            <h3 className="mt-2 text-2xl font-medium">Self is being rebuilt for the web</h3>
            <p className="mt-3 max-w-2xl text-lg font-light text-ink-soft">
              We're bringing the Self app to app.knowself.co.uk, starting with sign-up and your personal home. Register your
              interest to hear when new features arrive.
            </p>
          </div>
          <a href="#register" className="btn-outline">
            Get updates
          </a>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section bg-grey-light">
      <div className="container-narrow grid gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 text-3xl font-medium md:text-4xl">Get in touch</h2>
          <p className="mt-5 text-lg font-light text-ink-soft">We'd love to hear from you.</p>
          <p className="mt-6 text-xl">
            <a className="text-brand-ink underline-offset-4 hover:underline" href="mailto:hello@knowself.co.uk">
              hello@knowself.co.uk
            </a>
          </p>
          <p className="mt-2 text-lg font-light text-ink-soft">Leamington Spa, Warwickshire</p>
        </div>
        <div>
          <h3 className="text-2xl font-medium md:mt-[3.25rem]">Media enquiries</h3>
          <p className="mt-6 text-xl">
            <a className="text-brand-ink underline-offset-4 hover:underline" href="mailto:media@knowself.co.uk">
              media@knowself.co.uk
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-ink-soft md:flex-row md:items-center md:justify-between">
        <div className="flex items-baseline gap-2">
          <SelfLogo className="text-2xl" />
          <span className="text-sm">by Knowself</span>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} Knowself Limited. Leamington Spa, United Kingdom.</p>
      </div>
    </footer>
  );
}
