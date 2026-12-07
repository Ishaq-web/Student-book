import type { Metadata } from "next";
import { getDigitalBooks } from "@/data/books";
import { BookGrid } from "@/components/books/BookGrid";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Digital Books",
  description:
    "Explore paid and free educational PDF books for flexible digital learning.",
  path: "/digital-books",
});

export default function DigitalBooksPage() {
  const digitalBooks = getDigitalBooks();

  return (
    <>
      <PageHero
        label="Digital"
        title="Digital Books"
        description="Read and download educational PDFs designed for flexible study anywhere."
      />
      <section className="section-space">
        <Container>
          <BookGrid books={digitalBooks} showAddToCart={false} />
        </Container>
      </section>
    </>
  );
}
