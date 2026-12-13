import { useEffect, useState } from "react";
import { APPS, AppIcon } from "@knowself/ui";
import { useAuth } from "../lib/auth";
import { Toggle } from "./Onboarding";

/** Manage apps (manage-apps_layout_v1). */
export function ManageApps() {
  const { supabase, session } = useAuth();
  const [state, setState] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase!
      .from("user_apps")
      .select("app_slug, enabled")
      .then(({ data }) => setState(Object.fromEntries(((data ?? []) as { app_slug: string; enabled: boolean }[]).map((r) => [r.app_slug, r.enabled]))));
  }, [supabase]);

  async function toggle(slug: string, on: boolean) {
    setState((s) => ({ ...s, [slug]: on }));
    setError(null);
    const { error: err } = await supabase!.from("user_apps").upsert({ user_id: session!.user.id, app_slug: slug, enabled: on });
    if (err) {
      setState((s) => ({ ...s, [slug]: !on }));
      setError("We couldn't save that change. Please try again.");
    }
  }

  return (
    <div className="bg-white lg:mx-6 lg:mt-2 lg:rounded-2xl">
      <h1 className="bg-grey-light py-3 text-center text-lg lg:bg-white">Manage apps</h1>
      {error && <p className="m-a rounded-xl bg-grey-light p-4" role="alert">{error}</p>}
      <ul>
        {APPS.map((a) => (
          <li
            key={a.slug}
            className={`flex min-h-a4 items-center gap-4 border-b border-grey-light px-a py-3 ${a.status === "coming_soon" ? "bg-grey-light/60" : ""}`}
          >
            <span className="grid w-12 shrink-0 place-items-center">
              <AppIcon slug={a.slug} colour={a.colour} size={44} />
            </span>
            <div className="flex-1">
              <p id={`m-${a.slug}`} className="text-lg">{a.name}</p>
              <p className="text-sm text-ink-soft">{a.description}</p>
            </div>
            {a.status === "live" ? (
              <Toggle labelledBy={`m-${a.slug}`} on={Boolean(state[a.slug])} onChange={(v) => toggle(a.slug, v)} />
            ) : (
              <span className="rounded-full bg-white px-3 py-1 text-center text-sm leading-tight text-brand-ink">Coming<br />soon</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
