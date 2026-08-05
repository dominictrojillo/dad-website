/**
 * Stand-in for a dish that has no photograph yet.
 *
 * The dish's initial, set large in Fraunces at low opacity over a warm field.
 * Shared by the home page cards and the menu rows so the two never drift apart,
 * and so "we still need a photo of this" looks like one deliberate treatment
 * rather than two different kinds of missing.
 *
 * Fills its parent — give that parent `relative overflow-hidden` and whatever
 * rounding it needs.
 */
export function DishPlaceholder({
  name,
  tone = "dark",
  letterClassName = "text-[8rem]",
}: {
  name: string;
  /** `dark` for the char sections, `light` for the cream menu page. */
  tone?: "dark" | "light";
  /** Size of the initial. Thumbnails want something much smaller. */
  letterClassName?: string;
}) {
  const styles =
    tone === "dark"
      ? {
          field: "bg-gradient-to-br from-cacao via-char-soft to-char",
          letter: "text-cream/8",
          ring: "ring-cream/10",
        }
      : {
          field: "bg-cacao/8",
          letter: "text-cacao/20",
          ring: "ring-cacao/12",
        };

  return (
    <div className={`grain absolute inset-0 ${styles.field}`}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 flex items-center justify-center font-display italic leading-none ${styles.letter} ${letterClassName}`}
      >
        {name.charAt(0)}
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-0 ring-1 ring-inset ${styles.ring}`}
      />
    </div>
  );
}
