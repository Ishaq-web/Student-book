import type { Metadata } from "next";
import { Suspense } from "react";
import { books } from "@/data/books";
import { BookGrid } from "@/components/books/BookGrid";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Explore Books",
  description:
    "Browse educational books for school, college and university students across Pakistan.",
  path: "/books",
});

interface BooksPageProps {
  searchParams: Promise<{ q?: string }>;
}

async function BookResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim().toLowerCase() ?? "";

  const filtered = query
    ? books.filter((book) => {
        const haystack = [
          book.title,
          book.publisher,
          book.subject,
          book.board,
          book.classLevel,
          book.level,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      })
    : books;

  return (
    <section className="section-space">
      <Container>
        {query ? (
          <p className="mb-6 text-sm text-slate-600">
            Showing {filtered.length} result{filtered.length === 1 ? "" : "s"}{" "}
            for “{q}”
          </p>
        ) : null}
        {filtered.length > 0 ? (
          <BookGrid books={filtered} />
        ) : (
          <p className="rounded-xl border border-border bg-white p-8 text-center text-slate-600">
            No books matched your search. Try another title, subject or board.
          </p>
        )}
      </Container>
    </section>
  );
}

export default function BooksPage({ searchParams }: BooksPageProps) {
  return (
    <>
      <PageHero
        label="Catalogue"
        title="Explore Books"
        description="Search and browse physical books and educational PDFs for every stage of learning."
      />
      <Suspense
        fallback={
          <section className="section-space">
            <Container>
              <p className="text-sm text-slate-600">Loading books...</p>
            </Container>
          </section>
        }
      >
        <BookResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}
