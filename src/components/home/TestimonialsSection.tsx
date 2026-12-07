import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSection() {
  return (
    <section className="section-space">
      <Container>
        <SectionHeading
          title="What Our Customers Say"
          description="Hear from students, teachers and readers who have purchased books from us."
          align="center"
        />
        <p className="mb-8 text-center text-xs text-slate-500">
          Illustrative sample reviews for design demonstration. Verified
          purchaser badges appear only when purchase verification data is
          available.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <blockquote className="flex h-full flex-col rounded-[12px] border border-border bg-white p-6 shadow-card">
                <div className="mb-4 flex gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: item.rating }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-4 w-4 fill-accent text-accent"
                      aria-hidden
                    />
                  ))}
                </div>
                <p className="flex-1 text-base leading-relaxed text-slate-700">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-border pt-4">
                  <cite className="not-italic">
                    <span className="block font-semibold text-primary-text">
                      {item.name}
                    </span>
                    <span className="text-sm text-slate-500">{item.role}</span>
                  </cite>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
