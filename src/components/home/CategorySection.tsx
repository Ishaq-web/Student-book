import Link from "next/link";
import {
  BookOpen,
  Building2,
  FileText,
  GraduationCap,
  Library,
  School,
} from "lucide-react";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const iconMap = {
  school: School,
  college: Building2,
  university: GraduationCap,
  exam: FileText,
  reference: Library,
  digital: BookOpen,
};

export function CategorySection() {
  return (
    <section className="section-space">
      <Container>
        <SectionHeading
          title="Explore by Category"
          description="Find the right books for your educational level, board, class and subject."
          actionHref="/categories"
          actionLabel="View All Categories"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <Reveal key={category.id} delay={index * 0.04}>
                <Link
                  href={category.href}
                  className="group flex h-full flex-col rounded-[12px] border border-border bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft"
                >
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold text-primary-text">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {category.description}
                  </p>
                  {category.id === "school" ? (
                    <p className="mt-4 text-xs font-medium text-slate-500">
                      School → Peshawar Board → 5th Class → Science → Available
                      Books
                    </p>
                  ) : null}
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
