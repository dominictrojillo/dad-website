import { Reveal } from "@/components/ui/Reveal";

/**
 * The dark title band that opens every page except home.
 *
 * This is load-bearing, not decorative. The site header is transparent until
 * you scroll, with cream text sized to sit over the hero photograph — so any
 * page that opened on a light background would render the logo and navigation
 * invisible against it. Giving every inner page a dark band keeps the header
 * logic simple and gives each page a proper title area.
 *
 * The top padding clears the fixed header, which is 5rem tall.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <section className="relative grain bg-char pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="shell">
        <Reveal>
          <p className="eyebrow text-ember">{eyebrow}</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-6 max-w-3xl text-h1 font-display">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-lead text-cream/70">{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
