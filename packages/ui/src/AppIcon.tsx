import type { AppSlug } from "./apps";

type Props = { slug: AppSlug | "add"; colour?: string; size?: number; className?: string };

/** Simple SVG pictograms matching the app icon set (Flag, Whistle, Spot, Return, Maternity). */
export function AppIcon({ slug, colour = "currentColor", size = 40, className }: Props) {
  const common = { width: size, height: size, viewBox: "0 0 48 48", className, "aria-hidden": true } as const;
  switch (slug) {
    case "flag":
      return (
        <svg {...common}>
          <path d="M13 6 L18 44" stroke={colour} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="13" cy="6" r="3" fill={colour} />
          <path d="M14.5 10 C22 8 30 14 40 10 L33 19 L41 27 C31 31 23 24 16.5 26 Z" fill={colour} />
        </svg>
      );
    case "whistle":
      return (
        <svg {...common}>
          <circle cx="19" cy="28" r="12" fill={colour} />
          <path d="M19 16 H44 V25 H28 Z" fill={colour} />
          <circle cx="6" cy="24" r="2.5" fill={colour} />
        </svg>
      );
    case "spot":
      return (
        <svg {...common}>
          <path d="M3 24 C11 12 37 12 45 24 C37 36 11 36 3 24 Z" fill="none" stroke={colour} strokeWidth="4" />
          <circle cx="24" cy="24" r="8" fill={colour} />
          <circle cx="21.5" cy="21.5" r="2.5" fill="#fff" />
        </svg>
      );
    case "return":
      return (
        <svg {...common}>
          <circle cx="28" cy="10" r="6" fill={colour} />
          <path d="M18 30 C18 22 22 18 28 18 C34 18 38 22 38 30 Z" fill={colour} />
          <path d="M24 38 H10 M10 38 L15 33 M10 38 L15 43" stroke={colour} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "maternity-return":
      return (
        <svg {...common}>
          <circle cx="26" cy="8" r="5" fill={colour} />
          <path d="M18 28 C18 18 34 18 34 28 C34 36 18 36 18 28 Z" fill="none" stroke={colour} strokeWidth="3.5" />
          <path d="M22 40 H8 M8 40 L12 36 M8 40 L12 44" stroke={colour} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "maternity-leave":
      return (
        <svg {...common}>
          <rect x="4" y="12" width="20" height="18" rx="2" fill="none" stroke={colour} strokeWidth="3" />
          <path d="M4 18 H24" stroke={colour} strokeWidth="3" />
          <circle cx="34" cy="10" r="5" fill={colour} />
          <path d="M28 44 V26 C28 20 40 20 40 28 C40 34 34 34 34 34 V44" fill={colour} />
        </svg>
      );
    case "add":
      return (
        <svg {...common}>
          <path d="M24 8 V40 M8 24 H40" stroke={colour} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}
