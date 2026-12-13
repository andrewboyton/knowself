import { AppIcon, SelfLogo } from "@knowself/ui";

/** Illustration of the Self home screen (self_home_09), drawn in HTML so it stays sharp. */
export function PhoneMock() {
  return (
    <div
      className="relative mx-auto w-[280px] rounded-[44px] bg-ink p-3 shadow-[0_30px_60px_-20px_rgba(29,29,31,0.45)]"
      role="img"
      aria-label="The Self app home screen, showing Self Health, Apps and News"
    >
      <div className="overflow-hidden rounded-[34px] bg-grey-light text-[11px] text-ink" aria-hidden="true">
        <div className="flex items-center justify-between bg-grey-light px-4 pb-2 pt-4">
          <span className="w-5" />
          <SelfLogo className="text-[22px]" />
          <span className="flex w-5 flex-col gap-[3px]">
            <span className="h-[2px] bg-grey-dark" />
            <span className="h-[2px] bg-grey-dark" />
            <span className="h-[2px] bg-grey-dark" />
          </span>
        </div>
        <div className="bg-self-gradient px-4 py-5 text-right text-white">
          <p className="ml-auto max-w-[150px] leading-snug">An independent app for you to speak, share and learn about you.</p>
        </div>
        <div className="mt-[2px] flex items-center justify-between bg-grey-light px-3 py-2">
          <span className="font-medium">Self Health</span>
          <span className="text-ink-soft">Show more ⌄</span>
        </div>
        <div className="grid grid-cols-3 gap-[2px]">
          <Tile>
            <span className="text-[22px] font-light text-app-sky">2</span>
            <span className="text-ink-soft">Events</span>
          </Tile>
          <Tile>
            <span className="text-[22px] font-light text-brand">3</span>
            <span className="text-ink-soft">Highlights</span>
          </Tile>
          <Tile>
            <span className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-app-teal text-base font-light text-app-teal">
              85
            </span>
          </Tile>
        </div>
        <div className="mt-[2px] flex items-center justify-between bg-grey-light px-3 py-2">
          <span className="font-medium">Apps</span>
          <span className="text-ink-soft">Show more ⌄</span>
        </div>
        <div className="grid grid-cols-3 gap-[2px]">
          <Tile>
            <AppIcon slug="flag" colour="#ed2a7b" size={28} />
            <span className="text-ink-soft">Flag</span>
          </Tile>
          <Tile>
            <AppIcon slug="spot" colour="#f47f22" size={28} />
            <span className="text-ink-soft">Spot</span>
          </Tile>
          <Tile>
            <AppIcon slug="add" colour="#bbbdc0" size={28} />
            <span className="text-ink-soft">Add</span>
          </Tile>
        </div>
        <div className="mt-[2px] flex items-center justify-between bg-grey-light px-3 py-2">
          <span className="font-medium">News</span>
          <span className="text-ink-soft">Show more ⌄</span>
        </div>
        <div className="flex gap-2 bg-white px-3 py-3">
          <div className="flex-1">
            <p className="font-medium">Speaking out safely</p>
            <p className="text-ink-soft">Report what you see, anonymously if you choose.</p>
          </div>
          <div className="h-12 w-12 shrink-0 bg-app-sky/30" />
        </div>
        <div className="flex items-end justify-around border-t border-grey-light bg-grey-light px-2 pb-3 pt-2 text-[9px] text-grey-dark">
          <span>Home</span>
          <span>Activity</span>
          <span className="-mt-4 grid h-9 w-9 place-items-center rounded-full bg-brand text-xl leading-none text-white">+</span>
          <span>Community</span>
          <span>Calendar</span>
        </div>
      </div>
    </div>
  );
}

function Tile({ children }: { children: React.ReactNode }) {
  return <div className="flex h-[78px] flex-col items-center justify-center gap-1 bg-white">{children}</div>;
}
