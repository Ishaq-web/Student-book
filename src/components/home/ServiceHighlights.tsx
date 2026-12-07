import { BookMarked, Lock, Package, TabletSmartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const services = [
  {
    title: "Book Delivery",
    description: "Physical books delivered to your doorstep.",
    icon: Package,
  },
  {
    title: "Digital Learning",
    description: "Read and download educational PDFs.",
    icon: TabletSmartphone,
  },
  {
    title: "Secure Payments",
    description: "Safe and convenient payment options.",
    icon: Lock,
  },
  {
    title: "Educational Resources",
    description: "Books for different stages of learning.",
    icon: BookMarked,
  },
];

export function ServiceHighlights() {
  return (
    <section className="border-y border-border bg-white">
      <Container className="py-10 lg:py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.05}>
                <div className="group flex h-full gap-4 rounded-[12px] border border-transparent p-4 transition hover:border-border hover:bg-primary-light/60">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-primary-text">
                      {service.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
