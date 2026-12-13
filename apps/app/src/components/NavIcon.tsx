export type NavIconName = "home" | "activity" | "community" | "calendar";

export function NavIcon({ name }: { name: NavIconName }) {
  const p = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;
  switch (name) {
    case "home":
      return (
        <svg {...p}>
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="8" rx="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" />
        </svg>
      );
    case "activity":
      return (
        <svg {...p}>
          <path d="M6 2h10l4 4v16H6z" opacity=".35" />
          <path d="M4 4h10l4 4v14H4z" />
          <path d="M7 11h8M7 14h8M7 17h6" stroke="#f1f1f2" strokeWidth="1.5" />
        </svg>
      );
    case "community":
      return (
        <svg {...p}>
          <circle cx="8" cy="8" r="4" />
          <path d="M1 20c0-4 3-7 7-7s7 3 7 7z" />
          <circle cx="17" cy="9" r="3" />
          <path d="M14 20c0-3 1-5 3-6 3 0 6 2 6 6z" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...p} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
          <circle cx="12" cy="15" r="1.2" fill="currentColor" />
        </svg>
      );
  }
}
