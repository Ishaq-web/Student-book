import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  title: string;
  description: string;
  label?: string;
}

export function PageHero({ title, description, label }: PageHeroProps) {
  return (
    <section className="border-b border-border bg-white">
      <Container className="py-12 md:py-16">
        {label ? (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
            {label}
          </p>
        ) : null}
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-secondary md:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-slate-600">{description}</p>
      </Container>
    </section>
  );
}
