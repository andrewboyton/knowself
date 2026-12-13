import { useState, type FormEvent } from "react";
import { createSupabase } from "@knowself/ui";

type State = "idle" | "sending" | "done" | "already" | "error";

export function RegisterInterest() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const supabase = createSupabase();
    if (!supabase) {
      setState("error");
      return;
    }
    setState("sending");
    const { error } = await supabase.from("interest_signups").insert({ email: email.trim() });
    if (!error) setState("done");
    else if (error.code === "23505") setState("already");
    else setState("error");
  }

  if (state === "done" || state === "already") {
    return (
      <p className="mx-auto max-w-xl rounded-2xl bg-white/15 px-6 py-5 text-lg" role="status">
        {state === "done"
          ? "Thank you. We'll be in touch with development updates."
          : "You're already on the list. Thank you for your interest."}
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-[52px] flex-1 rounded-full border-0 px-6 text-lg text-ink placeholder:text-ink-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="min-h-[52px] rounded-full bg-ink px-8 text-lg font-medium text-white transition hover:bg-black disabled:opacity-60"
        >
          {state === "sending" ? "Registering…" : "Register"}
        </button>
      </form>
      <p className="mt-4 text-sm text-white/90">
        We'll only use your email to send you Self development updates. You can unsubscribe at any time.
      </p>
      {state === "error" && (
        <p className="mt-3 text-base font-medium" role="alert">
          Sorry, that didn't work. Please try again, or email hello@knowself.co.uk.
        </p>
      )}
    </div>
  );
}
