import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { books } from "@/data/books";
import { categories } from "@/data/categories";
import { BookGrid } from "@/components/books/BookGrid";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories
    .filter((category) => category.href.startsWith("/categories/"))
    .map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) {
    return createPageMetadata({
      title: "Category Not Found",
      description: "Category not found.",
      path: `/categories/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: category.name,
    description: category.description,
    path: category.href,
  });
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const categoryBooks = books.filter((book) =>
    book.categoryIds.includes(category.id),
  );

  return (
    <>
      <PageHero
        label="Category"
        title={category.name}
        description={category.description}
      />
      <section className="section-space">
        <Container>
          {categoryBooks.length > 0 ? (
            <BookGrid books={categoryBooks} />
          ) : (
            <p className="rounded-xl border border-border bg-white p-8 text-center text-slate-600">
              Books for this category will appear here as the catalogue expands.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
