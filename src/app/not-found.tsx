import { Button } from "@/components/ui/Button";
import { contactLinks, site } from "@/content/site";

export default function NotFound() {
  return (
    <section className="relative grain flex min-h-[70vh] items-center bg-char section-y pt-40">
      <div className="shell max-w-xl">
        <p className="eyebrow text-ember">404</p>
        <h1 className="mt-6 text-h1 font-display">
          This page isn&rsquo;t on the menu.
        </h1>
        <p className="mt-7 text-lead text-cream/70">
          The link may be old, or we may have moved something. The food is all
          still here.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/menu">See the menu</Button>
          <Button href="/" variant="outline">
            Back home
          </Button>
        </div>
        <p className="mt-8 text-sm text-cream/60">
          Or text {site.owner.shortName} at{" "}
          <a href={contactLinks.sms} className="text-ember underline underline-offset-4">
            {site.contact.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}
