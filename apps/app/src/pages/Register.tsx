import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { AuthLayout } from "../components/AuthLayout";

export function Register() {
  const { supabase } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [adult, setAdult] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const strength = password.length === 0 ? "" : password.length < 10 ? "Too short: use at least 10 characters" : /[^A-Za-z]/.test(password) ? "Strong" : "Good: adding a number or symbol makes it stronger";

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!adult) {
      setError("Self is for people aged 18 and over for now. We're sorry we can't help yet.");
      return;
    }
    if (password.length < 10) {
      setError("Please use a password with at least 10 characters.");
      return;
    }
    setBusy(true);
    const { error: err } = await supabase!.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/onboarding`,
        data: { age_confirmed: true },
      },
    });
    setBusy(false);
    if (err) {
      setError("We couldn't create your account. Check your email address and try again.");
      return;
    }
    navigate("/verify", { state: { email: email.trim() } });
  }

  return (
    <AuthLayout
      title="Create your account"
      back="/welcome"
      footer={<p className="text-center text-ink-soft">Already have an account? <Link className="link" to="/login">Log in</Link></p>}
    >
      <Progress step={1} />
      <form onSubmit={onSubmit} className="flex flex-1 flex-col gap-a">
        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" type="email" required autoComplete="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="password" className="field-label">Password</label>
          <div className="flex items-center gap-2">
            <input
              id="password"
              type={show ? "text" : "password"}
              required
              minLength={10}
              autoComplete="new-password"
              aria-describedby="pw-hint"
              className="field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button" onClick={() => setShow((s) => !s)} className="min-h-[44px] px-2 text-sm text-brand-ink">
              {show ? "Hide" : "Show"}
            </button>
          </div>
          <p id="pw-hint" className="mt-1 text-sm text-ink-soft" aria-live="polite">{strength || "At least 10 characters"}</p>
        </div>
        <label className="flex min-h-[44px] items-start gap-3 text-lg">
          <input type="checkbox" className="mt-1 h-6 w-6 accent-brand" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
          <span>I'm 18 or over</span>
        </label>
        {error && <p className="rounded-xl bg-grey-light p-4 text-ink" role="alert">{error}</p>}
        <div className="mt-auto">
          <button type="submit" className="btn-primary" disabled={busy}>{busy ? "Creating your account…" : "Continue"}</button>
        </div>
      </form>
    </AuthLayout>
  );
}

export function Progress({ step, total = 9 }: { step: number; total?: number }) {
  return (
    <div className="mb-a">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-grey-light" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-label={`Step ${step} of ${total}`}>
        <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${(step / total) * 100}%` }} />
      </div>
      <p className="mt-2 text-sm text-ink-soft">Step {step} of {total}</p>
    </div>
  );
}
