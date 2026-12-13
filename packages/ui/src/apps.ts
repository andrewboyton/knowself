export type AppSlug =
  | "flag"
  | "whistle"
  | "spot"
  | "return"
  | "maternity-return"
  | "maternity-leave";

export type AppDef = {
  slug: AppSlug;
  name: string;
  description: string;
  colour: string;
  status: "live" | "coming_soon";
  defaultOn: boolean;
};

/** From manage-apps_layout_v1. Mirrors the `apps` seed in supabase/migrations. */
export const APPS: AppDef[] = [
  { slug: "flag", name: "Flag", description: "Report an incident", colour: "#ed2a7b", status: "live", defaultOn: true },
  { slug: "whistle", name: "Whistle", description: "Report something you know", colour: "#0076bd", status: "live", defaultOn: true },
  { slug: "spot", name: "Spot", description: "Report a physical problem", colour: "#f47f22", status: "live", defaultOn: true },
  { slug: "return", name: "Return", description: "Back to work after time off", colour: "#2f9e48", status: "live", defaultOn: false },
  { slug: "maternity-return", name: "Maternity return", description: "Back to work after maternity", colour: "#1aa8e0", status: "coming_soon", defaultOn: false },
  { slug: "maternity-leave", name: "Maternity leave", description: "Planning your time off", colour: "#fcb619", status: "coming_soon", defaultOn: false },
];
