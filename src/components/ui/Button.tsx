import Link from "next/link";

type Variant = "primary" | "outline" | "outlineDark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 " +
  "text-[0.9375rem] font-medium tracking-wide transition-all duration-300 " +
  "ease-[var(--ease-brand)] active:scale-[0.98]";

/**
 * Three variants, which is all this site needs. `outline` sits on dark
 * grounds, `outlineDark` sits on cream — keeping them separate means callers
 * never have to think about contrast.
 */
const variants: Record<Variant, string> = {
  primary: "bg-ember text-char hover:bg-ember-bright hover:shadow-lg hover:shadow-ember/20",
  outline: "border border-cream/30 text-cream hover:border-ember hover:text-ember",
  outlineDark: "border border-cacao/30 text-cacao hover:border-ember hover:text-ember",
};

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  // tel:, sms:, and mailto: are not client-side routes — they need a plain
  // anchor or Next's router will try to navigate to them.
  const isExternal = /^(tel:|sms:|mailto:|https?:)/.test(href);
  const classes = `${base} ${variants[variant]} ${className}`;

  if (isExternal) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
