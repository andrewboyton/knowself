import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { APPS, AppIcon } from "@knowself/ui";
import { useAuth } from "../lib/auth";
import { generateAlias } from "../lib/alias";
import { setPin } from "../lib/pin";
import { AuthLayout } from "../components/AuthLayout";
import { HelpSheet } from "../components/HelpSheet";
import { Progress } from "./Register";

const LIFE_STAGES = [
  { value: "education", label: "In education" },
  { value: "starting_career", label: "Starting my career" },
  { value: "working_professional", label: "Working professional" },
  { value: "prefer_not_to_say", label: "Prefer not to say" },
];

const MOTIVATIONS = [
  { value: "worried", label: "I'm worried about something" },
  { value: "hard_to_cope", label: "I'm finding it hard to cope" },
  { value: "keep_improving", label: "I want to keep learning and improving" },
  { value: "understand_myself", label: "I want to understand myself better" },
  { value: "speak_out", label: "I want to speak out about something" },
];

const CONSENTS = [
  { type: "research", label: "Share anonymous experiences with our independent research platform to help drive cultural and social change" },
  { type: "org_sharing", label: "Allow me to share experiences anonymously with an organisation I choose" },
  { type: "newsletter", label: "Send me a monthly newsletter with insights and how data is used for good" },
] as const;

/** Steps 3 to 9 of registration, resumable via profiles.onboarding_step. */
export function Onboarding() {
  const { supabase, session, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const userId = session!.user.id;
  const [step, setStep] = useState(Math.max(3, Math.min(profile?.onboarding_step ?? 3, 10)));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [alias, setAlias] = useState(profile?.alias ?? generateAlias());
  const [lifeStage, setLifeStage] = useState<string | null>(profile?.life_stage ?? null);
  const [motivations, setMotivations] = useState<string[]>(profile?.motivations ?? []);
  const [help, setHelp] = useState(false);
  const [code, setCode] = useState("");
  const [org, setOrg] = useState<{ id: string; name: string; strapline: string | null } | null>(null);
  const [consents, setConsents] = useState<Record<string, boolean>>({ research: false, org_sharing: false, newsletter: false });
  const [terms, setTerms] = useState(false);
  const [apps, setApps] = useState<Record<string, boolean>>(Object.fromEntries(APPS.map((a) => [a.slug, a.defaultOn])));
  const [pin, setPinValue] = useState("");

  // Someone who already finished setting up is sent home (checked once, so the
  // "You're in" screen still shows straight after finishing).
  useEffect(() => {
    if (profile?.onboarding_completed_at) navigate("/home", { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function save(patch: Record<string, unknown>, next: number) {
    setBusy(true);
    setError(null);
    const { error: err } = await supabase!.from("profiles").update({ ...patch, onboarding_step: next }).eq("id", userId);
    setBusy(false);
    if (err) {
      setError("Something went wrong saving that. Please try again.");
      return false;
    }
    setStep(next);
    return true;
  }

  async function checkCode() {
    setError(null);
    const { data, error: err } = await supabase!.rpc("preview_organisation", { code });
    if (err || !data || data.length === 0) {
      setOrg(null);
      setError("We don't recognise that code. Check it with your organisation, or skip for now.");
      return;
    }
    setOrg(data[0]);
  }

  async function joinOrg() {
    setBusy(true);
    const { error: err } = await supabase!.rpc("join_organisation", { code });
    setBusy(false);
    if (err) {
      setError("We couldn't connect you. Please try again.");
      return;
    }
    await save({}, 7);
  }

  async function saveConsents() {
    if (!terms) {
      setError("Please agree to the Terms and Privacy Policy to continue.");
      return;
    }
    setBusy(true);
    const rows = [
      ...CONSENTS.map((c) => ({ user_id: userId, type: c.type, granted: consents[c.type] })),
      { user_id: userId, type: "terms", granted: true },
    ];
    const { error: err } = await supabase!.from("consents").insert(rows);
    setBusy(false);
    if (err) {
      setError("Something went wrong saving your choices. Please try again.");
      return;
    }
    await save({}, 8);
  }

  async function saveApps() {
    setBusy(true);
    const rows = APPS.filter((a) => a.status === "live").map((a) => ({ user_id: userId, app_slug: a.slug, enabled: apps[a.slug] }));
    const { error: err } = await supabase!.from("user_apps").upsert(rows);
    setBusy(false);
    if (err) {
      setError("Something went wrong saving your apps. Please try again.");
      return;
    }
    await save({}, 9);
  }

  async function finish(withPin: boolean) {
    if (withPin) {
      if (!/^\d{4}$/.test(pin)) {
        setError("Your PIN needs to be 4 digits.");
        return;
      }
      await setPin(userId, pin);
    }
    if (await save({ onboarding_completed_at: new Date().toISOString() }, 10)) {
      await refreshProfile();
    }
  }

  const footerHelp = (
    <button type="button" className="link mx-auto block py-2 text-sm" onClick={() => setHelp(true)}>
      Need help now?
    </button>
  );

  return (
    <AuthLayout title={step === 10 ? "You're in" : "Set up Self"} footer={step < 10 ? footerHelp : undefined}>
      {step < 10 && <Progress step={step} />}
      {error && <p className="mb-a rounded-xl bg-grey-light p-4" role="alert">{error}</p>}

      {step === 3 && (
        <Step title="What should we call you?" onNext={() => save({ alias: alias.trim() || generateAlias() }, 4)} busy={busy}>
          <label htmlFor="alias" className="field-label">Display name</label>
          <div className="flex items-center gap-2">
            <input id="alias" className="field" value={alias} maxLength={40} onChange={(e) => setAlias(e.target.value)} />
            <button type="button" className="min-h-[44px] px-2 text-sm text-brand-ink" onClick={() => setAlias(generateAlias())}>New idea</button>
          </div>
          <p className="mt-3 text-ink-soft">This is only shown if you choose to share. It doesn't need to be your real name.</p>
        </Step>
      )}

      {step === 4 && (
        <Step title="Where are you in life?" onNext={() => save({ life_stage: lifeStage }, 5)} busy={busy} disabled={!lifeStage} onBack={() => setStep(3)}>
          <div role="radiogroup" aria-label="Where are you in life?" className="flex flex-col gap-a05">
            {LIFE_STAGES.map((o) => (
              <button key={o.value} type="button" role="radio" aria-checked={lifeStage === o.value} className="option" onClick={() => setLifeStage(o.value)}>
                {o.label}
              </button>
            ))}
          </div>
        </Step>
      )}

      {step === 5 && (
        <Step title="What brings you here?" subtitle="Choose any that apply." onNext={() => save({ motivations }, 6)} busy={busy} onBack={() => setStep(4)}>
          <div className="flex flex-col gap-a05">
            {MOTIVATIONS.map((o) => {
              const on = motivations.includes(o.value);
              return (
                <button
                  key={o.value}
                  type="button"
                  aria-pressed={on}
                  className="option"
                  onClick={() => setMotivations((m) => (on ? m.filter((x) => x !== o.value) : [...m, o.value]))}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
          {motivations.includes("hard_to_cope") && (
            <div className="mt-a rounded-2xl border-l-4 border-app-teal bg-grey-light p-4" role="note">
              <p className="font-medium">You don't have to go through this alone.</p>
              <p className="mt-1 text-ink-soft">
                If you need support right now, <button type="button" className="link" onClick={() => setHelp(true)}>see where to get help</button>.
              </p>
            </div>
          )}
        </Step>
      )}

      {step === 6 && (
        <Step
          title="Connect an organisation"
          subtitle="Has your university, college or employer given you a code?"
          onNext={org ? joinOrg : () => save({}, 7)}
          nextLabel={org ? `Connect to ${org.name}` : "Skip for now"}
          busy={busy}
          onBack={() => setStep(5)}
        >
          <label htmlFor="code" className="field-label">Organisation code</label>
          <div className="flex items-center gap-2">
            <input id="code" className="field uppercase" value={code} autoComplete="off" onChange={(e) => { setCode(e.target.value); setOrg(null); }} />
            <button type="button" className="min-h-[44px] px-3 font-medium text-brand-ink" onClick={checkCode} disabled={!code.trim()}>Check</button>
          </div>
          {org && (
            <div className="mt-a rounded-2xl bg-grey-light p-4">
              <p className="text-lg font-medium">{org.name}</p>
              {org.strapline && <p className="text-ink-soft">{org.strapline}</p>}
              <p className="mt-3 text-ink-soft">Connecting doesn't share anything about you. You'll always choose what to share.</p>
            </div>
          )}
        </Step>
      )}

      {step === 7 && (
        <Step title="Your privacy choices" subtitle="These are all off unless you switch them on." onNext={saveConsents} busy={busy} onBack={() => setStep(6)}>
          <ul className="divide-y divide-grey-light">
            {CONSENTS.map((c) => (
              <li key={c.type} className="flex items-start justify-between gap-4 py-4">
                <span id={`c-${c.type}`}>{c.label}</span>
                <Toggle labelledBy={`c-${c.type}`} on={consents[c.type]} onChange={(v) => setConsents((s) => ({ ...s, [c.type]: v }))} />
              </li>
            ))}
          </ul>
          <label className="mt-a flex min-h-[44px] items-start gap-3">
            <input type="checkbox" className="mt-1 h-6 w-6 accent-brand" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
            <span>I agree to the Terms and Privacy Policy</span>
          </label>
          <p className="mt-2 text-sm text-ink-soft">You can change these choices at any time.</p>
        </Step>
      )}

      {step === 8 && (
        <Step title="Choose your apps" subtitle="You can change these later in Manage apps." onNext={saveApps} busy={busy} onBack={() => setStep(7)}>
          <ul className="divide-y divide-grey-light">
            {APPS.map((a) => (
              <li key={a.slug} className={`flex items-center gap-4 py-3 ${a.status === "coming_soon" ? "opacity-70" : ""}`}>
                <AppIcon slug={a.slug} colour={a.colour} size={36} />
                <div className="flex-1">
                  <p id={`a-${a.slug}`}>{a.name}</p>
                  <p className="text-sm text-ink-soft">{a.description}</p>
                </div>
                {a.status === "live" ? (
                  <Toggle labelledBy={`a-${a.slug}`} on={apps[a.slug]} onChange={(v) => setApps((s) => ({ ...s, [a.slug]: v }))} />
                ) : (
                  <span className="text-center text-sm leading-tight text-brand-ink">Coming<br />soon</span>
                )}
              </li>
            ))}
          </ul>
        </Step>
      )}

      {step === 9 && (
        <Step
          title="Set a Privacy Guard PIN"
          subtitle="Optional. Adds a 4-digit PIN that's asked for when you open Self on this device."
          onNext={() => finish(true)}
          nextLabel="Set PIN and finish"
          busy={busy}
          disabled={pin.length !== 4}
          onBack={() => setStep(8)}
          secondary={{ label: "Skip for now", onClick: () => finish(false) }}
        >
          <label htmlFor="pin" className="field-label">4-digit PIN</label>
          <input
            id="pin"
            inputMode="numeric"
            pattern="\d{4}"
            maxLength={4}
            autoComplete="off"
            className="field text-center text-3xl tracking-[0.6em]"
            value={pin}
            onChange={(e) => setPinValue(e.target.value.replace(/\D/g, "").slice(0, 4))}
          />
          <p className="mt-3 text-sm text-ink-soft">Your PIN stays on this device. If you forget it, you can sign in again with your email and password.</p>
        </Step>
      )}

      {step === 10 && (
        <div className="flex flex-1 flex-col items-center text-center">
          <div className="mt-a2 grid h-24 w-24 place-items-center rounded-full border-4 border-app-green text-5xl text-app-green" aria-hidden="true">✓</div>
          <h2 className="mt-a text-2xl font-medium">Welcome to Self, {alias}</h2>
          <p className="mt-3 text-lg text-ink-soft">You're all set. Capture your first experience with the + button whenever you're ready.</p>
          <button type="button" className="btn-primary mt-auto" onClick={() => navigate("/home", { replace: true })}>
            Go to my home
          </button>
        </div>
      )}

      <HelpSheet open={help} onClose={() => setHelp(false)} />
    </AuthLayout>
  );
}

function Step(props: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onNext: () => unknown;
  onBack?: () => void;
  nextLabel?: string;
  busy?: boolean;
  disabled?: boolean;
  secondary?: { label: string; onClick: () => unknown };
}) {
  return (
    <section className="flex flex-1 flex-col" aria-labelledby="step-title">
      <h2 id="step-title" className="text-center text-xl font-bold">{props.title}</h2>
      {props.subtitle && <p className="mt-2 text-center text-ink-soft">{props.subtitle}</p>}
      <div className="mt-a">{props.children}</div>
      <div className="mt-auto flex flex-col gap-3 pt-a2">
        <button type="button" className="btn-primary" onClick={props.onNext} disabled={props.busy || props.disabled}>
          {props.busy ? "Saving…" : props.nextLabel ?? "Save & continue"}
        </button>
        {props.secondary && (
          <button type="button" className="btn-secondary" onClick={props.secondary.onClick} disabled={props.busy}>
            {props.secondary.label}
          </button>
        )}
        {props.onBack && (
          <button type="button" className="link py-2" onClick={props.onBack}>
            Back
          </button>
        )}
      </div>
    </section>
  );
}

export function Toggle({ on, onChange, labelledBy, disabled }: { on: boolean; onChange: (v: boolean) => void; labelledBy: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-labelledby={labelledBy}
      disabled={disabled}
      onClick={() => onChange(!on)}
      className={`relative h-8 w-14 shrink-0 rounded-full transition ${on ? "bg-brand" : "bg-grey-dark"} disabled:opacity-50`}
    >
      <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? "left-7" : "left-1"}`} />
    </button>
  );
}
