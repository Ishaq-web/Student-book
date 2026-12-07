import type { Metadata } from "next";
import { CategorySection } from "@/components/home/CategorySection";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Categories",
  description:
    "Explore school, college, university, test preparation, reference and digital book categories.",
  path: "/categories",
});

export default function CategoriesPage() {
  return (
    <>
      <PageHero
        label="Browse"
        title="Explore by Category"
        description="Find the right books for your educational level, board, class and subject."
      />
      <CategorySection />
    </>
  );
}
