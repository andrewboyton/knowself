import type { Industry } from "./industry";
import { HELP_NOW, SPORT_HUB, SPORTS, THEMES } from "./sport";
import { DEFENCE_HUB, DEFENCE_PAGES, DEFENCE_THEMES } from "./defence";

const sport: Industry = {
  name: "Sport",
  path: "/organisations/sport",
  summary: "Football · Swimming · Gymnastics · Cycling",
  themes: THEMES,
  hub: {
    strap: SPORT_HUB.strap,
    intro: SPORT_HUB.intro,
    learnedTitle: "What UK sport has learned",
    common: SPORT_HUB.common,
    note: SPORT_HUB.duty,
    noteSources: [SPORT_HUB.dutySource],
    chooseTitle: "Choose your sport",
  },
  pages: SPORTS,
  pageTitle: (n) => `Self for ${n.toLowerCase()}`,
  otherTitle: "Other sports",
  helps: {
    title: "How Self helps athletes",
    rows: [
      { name: "Self Reflection", icon: "reflection", text: "A private place to capture how training, coaching and competition make you feel, in a few taps." },
      { name: "Self Health", icon: "health", text: "Patterns over time, so problems are noticed early. No calorie counting and no weight tracking." },
      { name: "Self Disclosure", icon: "disclosure", text: "Record concerns in your own words and choose if and when to share them with your club or governing body." },
      { name: "Self Community", icon: "community", text: "Connect with others who understand, with Self ambassadors keeping conversations safe." },
      { name: "Self Service", icon: "service", text: "Find qualified specialists, from eating disorder support to career transition." },
    ],
    org: "For organisations, EnSuite turns anonymous, combined insight into a clear picture of culture and welfare, so clubs and governing bodies can act early.",
  },
  orgTitle: "For clubs and governing bodies",
  talk: (n) =>
    n
      ? `Clubs, academies, governing bodies and player associations in ${n.toLowerCase()}: we'd love to hear how Self could help your people.`
      : "Clubs, academies, governing bodies and player associations: we'd love to hear how Self could help your people.",
  help: HELP_NOW,
};

/** Signposting: needs clinical/safeguarding sign-off. Numbers checked 16 Dec 2026. */
const defence: Industry = {
  name: "Defence & Security",
  path: "/organisations/defence-and-security",
  summary: "Army · Royal Navy · Royal Air Force",
  themes: DEFENCE_THEMES,
  hub: { ...DEFENCE_HUB, chooseTitle: "Choose your service" },
  pages: DEFENCE_PAGES,
  pageTitle: (n) => `Self for the ${n}`,
  otherTitle: "Other services",
  helps: {
    title: "How Self helps those who serve",
    rows: [
      { name: "Self Reflection", icon: "reflection", text: "A private place to capture everyday experiences of service life, in a few taps." },
      { name: "Self Health", icon: "health", text: "Patterns in mood, sleep and stress over time, so problems are noticed early." },
      { name: "Self Disclosure", icon: "disclosure", text: "Record concerns in your own words and choose if and when to share them, outside the chain of command." },
      { name: "Self Community", icon: "community", text: "Connect with serving personnel, veterans and families who understand." },
      { name: "Self Service", icon: "service", text: "Find qualified specialists, from mental health support to career transition." },
    ],
    org: "For Defence organisations, EnSuite turns anonymous, combined insight into a clear picture of culture and wellbeing, alongside existing complaints and safeguarding routes.",
  },
  orgTitle: "For commands, units and welfare teams",
  talk: (n) =>
    n
      ? `Commands, units, welfare teams and service charities working with the ${n}: we'd love to hear how Self could help your people.`
      : "Commands, units, welfare teams and service charities: we'd love to hear how Self could help your people.",
  help: {
    title: "Where to get help now",
    intro: "Self is not an emergency or reporting service. If you or someone else needs help now:",
    items: [
      { name: "Emergency", detail: "If someone is in immediate danger, call 999." },
      { name: "Combat Stress", detail: "Veterans and families: 0800 138 1619. Serving personnel and families: 0800 323 4444. 24 hours." },
      { name: "Veterans' Gateway", detail: "0808 802 1212, for housing, money, employment and wellbeing." },
      { name: "Samaritans", detail: "116 123, free, any time." },
    ],
  },
};

export const INDUSTRIES = { sport, defence };
