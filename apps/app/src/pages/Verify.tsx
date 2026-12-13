import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { AuthLayout } from "../components/AuthLayout";
import { Progress } from "./Register";

export function Verify() {
  const { supabase } = useAuth();
  const email = (useLocation().state as { email?: string } | null)?.email;
  const [cooldown, setCooldown] = useState(60);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  async function resend() {
    if (!email) return;
    await supabase!.auth.resend({ type: "signup", email, options: { emailRedirectTo: `${window.location.origin}/onboarding` } });
    setSent(true);
    setCooldown(60);
  }

  return (
    <AuthLayout title="Check your inbox">
      <Progress step={2} />
      <div className="flex flex-1 flex-col text-center">
        <div className="mx-auto mt-a grid h-24 w-24 place-items-center rounded-full border-4 border-app-sky text-4xl text-app-sky" aria-hidden="true">✉</div>
        <h2 className="mt-a text-2xl font-medium">Check your inbox</h2>
        <p className="mt-3 text-lg text-ink-soft">
          We've sent a link to {email ? <strong className="text-ink">{email}</strong> : "your email address"}. Open it on this device to carry on.
        </p>
        {sent && <p className="mt-3 text-ink-soft" role="status">We've sent it again.</p>}
        <div className="mt-auto flex flex-col gap-3">
          <button type="button" className="btn-secondary" onClick={resend} disabled={cooldown > 0 || !email}>
            {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend email"}
          </button>
          <Link to="/register" className="link py-3">Change email</Link>
        </div>
      </div>
    </AuthLayout>
  );
}
