import { getFeaturedBooks } from "@/data/books";
import { BookGrid } from "@/components/books/BookGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedBooks() {
  const featured = getFeaturedBooks();

  return (
    <section className="section-space bg-white">
      <Container>
        <SectionHeading
          title="Featured Books"
          description="Discover our curated selection of books to support your learning and academic success."
          actionHref="/books"
          actionLabel="View All Books"
        />
        <Reveal>
          <BookGrid books={featured} />
        </Reveal>
      </Container>
    </section>
  );
}
