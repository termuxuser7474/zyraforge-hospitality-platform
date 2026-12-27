import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/data/brand";

export default function NotFound() {
  return (
    <section className="min-h-[75svh] flex items-center justify-center bg-alabaster pt-28 pb-16 px-5">
      <div className="max-w-xl text-center space-y-5">
        <p className="text-[11px] uppercase tracking-[0.28em] text-brass-dark font-medium">Error 404</p>
        <h1 className="font-serif text-5xl sm:text-6xl text-lagoon-deep leading-tight">
          Lost Along the Coast
        </h1>
        <div className="brass-rule mx-auto" aria-hidden="true" />
        <p className="text-[15px] text-driftwood leading-relaxed">
          The page you requested does not exist in this fictional portfolio showcase.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button href={ROUTES.home} variant="lagoon">Return Home</Button>
          <Button href={ROUTES.portfolio} variant="outline-lagoon">View Case Study</Button>
        </div>
      </div>
    </section>
  );
}

