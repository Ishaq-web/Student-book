import type { Metadata } from "next";
import { getPhysicalBooks } from "@/data/books";
import { BookGrid } from "@/components/books/BookGrid";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Physical Books",
  description:
    "Order physical educational books with delivery options for students across Pakistan.",
  path: "/physical-books",
});

export default function PhysicalBooksPage() {
  const physicalBooks = getPhysicalBooks();

  return (
    <>
      <PageHero
        label="Physical"
        title="Physical Books"
        description="Browse printed educational books ready for delivery to your doorstep."
      />
      <section className="section-space">
        <Container>
          <BookGrid books={physicalBooks} />
        </Container>
      </section>
    </>
  );
}
