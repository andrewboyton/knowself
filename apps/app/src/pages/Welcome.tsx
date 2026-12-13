import { Link } from "react-router-dom";
import { SelfLogo } from "@knowself/ui";

export function Welcome() {
  return (
    <main className="flex min-h-dvh flex-col bg-self-gradient px-a text-white">
      <div className="mx-auto flex w-full max-w-phone flex-1 flex-col justify-center py-a3 text-center">
        <SelfLogo tone="white" className="text-7xl" />
        <h1 className="mt-a2 text-2xl font-medium leading-snug">
          A tool for increasing self awareness and enabling healthy decision making.
        </h1>
        <p className="mt-a text-lg font-light">Learn, share and help make a difference.</p>
      </div>
      <div className="mx-auto w-full max-w-phone pb-a2">
        <Link to="/register" className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-white text-lg font-medium text-brand-ink">
          Create your account
        </Link>
        <Link to="/login" className="mt-4 flex min-h-[48px] items-center justify-center text-lg underline-offset-4 hover:underline">
          I already have an account
        </Link>
        <p className="mt-4 text-center text-sm text-white/90">You're anonymous by default. You choose what you share.</p>
      </div>
    </main>
  );
}
