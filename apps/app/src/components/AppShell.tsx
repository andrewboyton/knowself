import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { SelfLogo } from "@knowself/ui";
import { useAuth } from "../lib/auth";
import { lock } from "../lib/pin";
import { HelpSheet } from "./HelpSheet";
import { NavIcon, type NavIconName } from "./NavIcon";

const NAV: { to: string; label: string; icon: NavIconName }[] = [
  { to: "/home", label: "Home", icon: "home" },
  { to: "/activity", label: "Activity", icon: "activity" },
  { to: "/community", label: "Community", icon: "community" },
  { to: "/calendar", label: "Calendar", icon: "calendar" },
];

export function AppShell() {
  const [drawer, setDrawer] = useState(false);
  const [help, setHelp] = useState(false);

  return (
    <div className="min-h-dvh bg-grey-light lg:grid lg:grid-cols-[240px_1fr]">
      <DesktopRail />
      <div className="mx-auto flex min-h-dvh w-full max-w-phone flex-col lg:max-w-[1120px]">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-grey-light px-a">
          <span className="w-11" aria-hidden="true" />
          <SelfLogo className="text-3xl lg:invisible" />
          <button
            type="button"
            onClick={() => setDrawer(true)}
            className="grid h-11 w-11 place-items-center"
            aria-label="Open menu"
            aria-expanded={drawer}
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
              <span className="h-[2px] bg-grey-dark" />
              <span className="h-[2px] bg-grey-dark" />
              <span className="h-[2px] bg-grey-dark" />
            </span>
          </button>
        </header>
        <main className="flex-1 pb-24 lg:pb-10">
          <Outlet />
        </main>
        <BottomNav />
      </div>
      <Drawer open={drawer} onClose={() => setDrawer(false)} onHelp={() => setHelp(true)} />
      <HelpSheet open={help} onClose={() => setHelp(false)} />
    </div>
  );
}

function BottomNav() {
  const item = (n: (typeof NAV)[number]) => (
    <NavLink
      key={n.to}
      to={n.to}
      className={({ isActive }) =>
        `flex min-h-[48px] flex-1 flex-col items-center justify-end gap-0.5 pb-1 text-[11px] ${isActive ? "text-brand-ink" : "text-ink-soft"}`
      }
    >
      <NavIcon name={n.icon} />
      {n.label}
    </NavLink>
  );
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-phone items-end border-t border-white bg-grey-light px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 lg:hidden"
    >
      {item(NAV[0])}
      {item(NAV[1])}
      <NavLink
        to="/new"
        aria-label="New experience"
        className="-mt-6 mx-2 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand text-4xl font-light leading-none text-white shadow-md"
      >
        <span aria-hidden="true">+</span>
      </NavLink>
      {item(NAV[2])}
      {item(NAV[3])}
    </nav>
  );
}

function DesktopRail() {
  return (
    <aside className="sticky top-0 hidden h-dvh flex-col gap-2 border-r border-white bg-white px-5 py-6 lg:flex" aria-label="Main">
      <SelfLogo className="mb-6 px-3 text-4xl" />
      <NavLink to="/new" className="btn-primary mb-4 !text-base">
        + New experience
      </NavLink>
      {NAV.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          className={({ isActive }) =>
            `flex min-h-[44px] items-center gap-3 rounded-xl px-3 ${isActive ? "bg-grey-light text-brand-ink" : "text-ink-soft hover:bg-grey-light"}`
          }
        >
          <NavIcon name={n.icon} />
          {n.label}
        </NavLink>
      ))}
    </aside>
  );
}

function Drawer({ open, onClose, onHelp }: { open: boolean; onClose: () => void; onHelp: () => void }) {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  if (!open) return null;
  const go = (to: string) => {
    onClose();
    navigate(to);
  };
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Menu">
      <button type="button" className="absolute inset-0 bg-black/50" aria-label="Close menu" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 flex w-[min(85vw,340px)] flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between bg-grey-light px-a py-4">
          <div>
            <p className="text-sm text-ink-soft">Signed in as</p>
            <p className="text-lg font-medium">{profile?.alias ?? "You"}</p>
          </div>
          <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center text-3xl" aria-label="Close menu">
            ×
          </button>
        </div>
        <nav className="flex-1">
          {[
            { label: "Home", to: "/home" },
            { label: "Manage apps", to: "/apps" },
          ].map((l) => (
            <button key={l.label} type="button" onClick={() => go(l.to)} className="flex min-h-[calc(var(--a)*2)] w-full items-center border-b border-grey-light px-a text-left text-lg">
              {l.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onClose();
              onHelp();
            }}
            className="flex min-h-[calc(var(--a)*2)] w-full items-center border-b border-grey-light px-a text-left text-lg text-brand-ink"
          >
            Need help now?
          </button>
        </nav>
        <div className="border-t border-grey-light p-a">
          <button
            type="button"
            className="btn-secondary"
            onClick={async () => {
              lock();
              await signOut();
              navigate("/welcome", { replace: true });
            }}
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
