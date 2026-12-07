import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function PromotionalBanner() {
  return (
    <section className="section-space pt-0">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[20px] bg-primary px-8 py-12 text-white md:px-12 md:py-16">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20" />
            <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-white/10" />
            <div className="relative max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-200">
                Get Ready to Succeed
              </p>
              <h2 className="text-[28px] font-semibold leading-tight md:text-[36px]">
                Prepare Today. Succeed Tomorrow.
              </h2>
              <p className="mt-4 max-w-xl text-base text-blue-100">
                Find the right textbooks, study guides and exam preparation
                resources to stay ahead in your academic journey.
              </p>
              <Button href="/books" variant="accent" className="mt-8">
                Shop Study Resources →
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
