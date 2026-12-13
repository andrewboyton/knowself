import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { AuthLayout } from "../components/AuthLayout";

/** Log in (log-in_01): email, password, forgot password, Log in + Create Profile. */
export function Login() {
  const { supabase } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [magicSent, setMagicSent] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: err } = await supabase!.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (err) {
      setError(
        err.message.toLowerCase().includes("confirm")
          ? "Please confirm your email first. Check your inbox for the link we sent."
          : "That email and password don't match. Please try again.",
      );
      return;
    }
    navigate("/home", { replace: true });
  }

  async function magicLink() {
    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }
    setBusy(true);
    await supabase!.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false, emailRedirectTo: `${window.location.origin}/home` } });
    setBusy(false);
    setMagicSent(true);
  }

  return (
    <AuthLayout title="Log in" back="/welcome">
      <form onSubmit={onSubmit} className="flex flex-1 flex-col">
        <div className="border-y border-grey-light py-3">
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" type="email" required autoComplete="email" className="field border-0" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="border-b border-grey-light py-3">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="field-label">Password</label>
            <Link to="/forgot-password" className="text-sm text-ink-soft hover:underline">Forgot password?</Link>
          </div>
          <input id="password" type="password" required autoComplete="current-password" className="field border-0" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="mt-a rounded-xl bg-grey-light p-4" role="alert">{error}</p>}
        {magicSent && <p className="mt-a rounded-xl bg-grey-light p-4" role="status">If there's an account for that email, we've sent a sign-in link.</p>}
        <button type="button" onClick={magicLink} className="link mt-a self-center py-3">Email me a sign-in link instead</button>
        <div className="mt-auto flex flex-col gap-3 pt-a2">
          <button type="submit" className="btn-primary" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
          <Link to="/register" className="btn-secondary">Create Profile</Link>
        </div>
      </form>
    </AuthLayout>
  );
}
