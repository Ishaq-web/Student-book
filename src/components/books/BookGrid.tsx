import type { Book } from "@/types/book";
import { BookCard } from "@/components/books/BookCard";

interface BookGridProps {
  books: Book[];
  showAddToCart?: boolean;
}

export function BookGrid({ books, showAddToCart = true }: BookGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {books.map((book, index) => (
        <BookCard
          key={book.id}
          book={book}
          showAddToCart={showAddToCart}
          priority={index < 2}
        />
      ))}
    </div>
  );
}
