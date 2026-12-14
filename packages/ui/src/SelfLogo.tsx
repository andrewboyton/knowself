type Props = {
  /** "red" on light headers, "white" on the gradient splash/hero */
  tone?: "red" | "white";
  className?: string;
};

/**
 * Text wordmark placeholder for the Self logo (bold, rounded sans).
 * Swap for the official SVG once supplied (self_logo.ai in Drive).
 */
export function SelfLogo({ tone = "red", className = "" }: Props) {
  return (
    <span
      className={`font-wordmark font-bold tracking-tight leading-none ${
        tone === "white" ? "text-white" : "text-brand"
      } ${className}`}
      style={{ fontWeight: 700 }}
      aria-label="Self"
    >
      Self
    </span>
  );
}
