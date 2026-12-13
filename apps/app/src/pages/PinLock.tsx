import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SelfLogo } from "@knowself/ui";
import { useAuth } from "../lib/auth";
import { checkPin, clearPin } from "../lib/pin";

const MAX_ATTEMPTS = 3;

/** Privacy Guard overlay (PIN_enter_template / PIN_09). */
export function PinLock() {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();
  const [digits, setDigits] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [, force] = useState(0);
  const userId = session!.user.id;

  async function press(d: string) {
    if (digits.length >= 4) return;
    const next = digits + d;
    setDigits(next);
    if (next.length === 4) {
      const ok = await checkPin(userId, next);
      if (ok) {
        force((n) => n + 1);
        navigate(0);
        return;
      }
      const a = attempt + 1;
      setAttempt(a);
      setDigits("");
      if (a >= MAX_ATTEMPTS) {
        clearPin(userId);
        await signOut();
        navigate("/login", { replace: true });
      }
    }
  }

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];

  return (
    <main className="fixed inset-0 z-50 flex flex-col items-center bg-white/90 px-a pt-a2 backdrop-blur-md">
      <SelfLogo className="text-5xl" />
      <h1 className="mt-3 text-xl font-medium text-grey-pin">Privacy Guard</h1>
      <p className="mt-a2 text-grey-pin">Enter your security PIN</p>
      <div className="mt-a flex gap-4" aria-label={`${digits.length} of 4 digits entered`} role="status">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-4 w-4 rounded-full border-2 border-grey-pin ${i < digits.length ? "bg-grey-pin" : ""}`} />
        ))}
      </div>
      <p className="mt-3 min-h-[1.5rem] text-brand-ink" role="alert">
        {attempt > 0 ? `Attempt ${attempt} of ${MAX_ATTEMPTS}` : ""}
      </p>
      <div className="mt-a grid w-full max-w-[300px] grid-cols-3 gap-y-a">
        {keys.map((k, i) =>
          k === "" ? (
            <span key={i} />
          ) : (
            <button
              key={i}
              type="button"
              className="mx-auto grid h-16 w-16 place-items-center rounded-full text-4xl font-light text-grey-pin hover:bg-grey-light"
              aria-label={k === "⌫" ? "Delete" : k}
              onClick={() => (k === "⌫" ? setDigits((d) => d.slice(0, -1)) : press(k))}
            >
              {k}
            </button>
          ),
        )}
      </div>
      <button
        type="button"
        className="link mt-auto mb-a py-3"
        onClick={async () => {
          clearPin(userId);
          await signOut();
          navigate("/login", { replace: true });
        }}
      >
        Forgot your PIN? Sign in again
      </button>
    </main>
  );
}
