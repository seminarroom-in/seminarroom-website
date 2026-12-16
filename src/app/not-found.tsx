import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Section variant="canvas" size="lg">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 font-display text-display-lg font-bold">Page not found</h1>
        <p className="mt-4 text-ink-muted">
          The page you requested is unavailable. It may have moved as part of the Seminarroom redesign.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Go home</Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </div>
    </Section>
  );
}
