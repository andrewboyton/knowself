import { SelfLogo } from "@knowself/ui";

/** Splash screen (self.jpg): white Self wordmark on the brand gradient. */
export function Splash() {
  return (
    <div className="grid min-h-dvh place-items-center bg-self-gradient" role="status" aria-live="polite">
      <SelfLogo tone="white" className="text-7xl" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
