/** Shared shape for Organisations → industry sections (Sport, Defence & Security, …). */
export type Source = { label: string; url: string };
export type Theme = { id: string; name: string; icon: string };
export type Finding = { theme: string; text: string; sources: Source[] };
export type HelpItem = { name: string; detail: string };
export type Ambassador = { name: string; title: string; description: string; photo?: string };
export type Ambassadors = { intro: string; chair: Ambassador; members: Ambassador[]; pending?: string };

export type IndustryPageData = {
  slug: string;
  name: string;
  strap: string;
  intro: string;
  findings: Finding[];
  selfHelps: { theme: string; text: string }[];
  forOrganisations: string;
  extraHelp?: HelpItem[];
  ambassadors?: Ambassadors;
};

export type Industry = {
  name: string; // "Sport"
  path: string; // "/organisations/sport"
  summary: string; // shown on the Organisations card
  themes: Theme[];
  hub: {
    strap: string;
    intro: string;
    learnedTitle: string;
    common: Finding[];
    note?: string;
    noteSources?: Source[];
    chooseTitle: string;
  };
  pages: IndustryPageData[];
  pageTitle: (name: string) => string;
  otherTitle: string;
  helps: { title: string; rows: { name: string; icon: string; text: string }[]; org: string };
  orgTitle: string;
  talk: (name?: string) => string;
  help: { title: string; intro: string; items: HelpItem[] };
};
