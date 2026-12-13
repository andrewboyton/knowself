import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { AuthLayout } from "../components/AuthLayout";

export function ForgotPassword() {
  const { supabase } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    await supabase!.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
    setSent(true);
  }

  return (
    <AuthLayout title="Forgot password" back="/login">
      {sent ? (
        <p className="text-lg" role="status">If there's an account for that email, we've sent a link to reset your password.</p>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-1 flex-col gap-a">
          <p className="text-lg text-ink-soft">Enter your email and we'll send you a link to set a new password.</p>
          <div>
            <label htmlFor="email" className="field-label">Email</label>
            <input id="email" type="email" required autoComplete="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button type="submit" className="btn-primary mt-auto">Send link</button>
        </form>
      )}
    </AuthLayout>
  );
}

export function ResetPassword() {
  const { supabase } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (password.length < 10) {
      setError("Please use at least 10 characters.");
      return;
    }
    const { error: err } = await supabase!.auth.updateUser({ password });
    if (err) {
      setError("That link has expired. Please ask for a new one.");
      return;
    }
    navigate("/home", { replace: true });
  }

  return (
    <AuthLayout title="Set a new password">
      <form onSubmit={onSubmit} className="flex flex-1 flex-col gap-a">
        <div>
          <label htmlFor="password" className="field-label">New password</label>
          <input id="password" type="password" required minLength={10} autoComplete="new-password" className="field" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="rounded-xl bg-grey-light p-4" role="alert">{error}</p>}
        <button type="submit" className="btn-primary mt-auto">Save password</button>
      </form>
    </AuthLayout>
  );
}
