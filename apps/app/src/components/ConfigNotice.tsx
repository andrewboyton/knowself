import { SelfLogo } from "@knowself/ui";

export function ConfigNotice() {
  return (
    <main className="grid min-h-dvh place-items-center bg-self-gradient px-6 text-center text-white">
      <div className="max-w-md">
        <SelfLogo tone="white" className="text-6xl" />
        <h1 className="mt-8 text-2xl font-medium">Self is almost ready</h1>
        <p className="mt-3 text-lg font-light">
          We're finishing setting up the app. Please check back soon, or visit{" "}
          <a className="underline" href="https://knowself.co.uk">
            knowself.co.uk
          </a>{" "}
          to register your interest.
        </p>
      </div>
    </main>
  );
}
