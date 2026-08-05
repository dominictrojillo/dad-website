import { site } from "@/content/site";

/**
 * The logo is typographic rather than an image file: it stays razor sharp at
 * any size, weighs nothing, inherits colour from its parent, and is real text
 * to a screen reader.
 *
 * The lockup pairs Fraunces italic for "Don's" — the personal half, his actual
 * name — against widely letterspaced caps for "COMEDOR", the formal half. That
 * contrast is the whole brand in two words: a family kitchen that takes itself
 * seriously.
 */
export function Wordmark({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const scale = {
    sm: { top: "text-lg", bottom: "text-[0.5rem]" },
    md: { top: "text-2xl", bottom: "text-[0.625rem]" },
    lg: { top: "text-4xl sm:text-5xl", bottom: "text-[0.75rem] sm:text-[0.875rem]" },
  }[size];

  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`font-display italic ${scale.top}`}>{"Don's"}</span>
      <span
        className={`font-body font-medium uppercase text-ember ${scale.bottom}`}
        style={{ letterSpacing: "0.38em", marginLeft: "0.1em" }}
      >
        Comedor
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
