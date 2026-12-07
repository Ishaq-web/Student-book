import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { books, formatPrice, getBookBySlug } from "@/data/books";
import { BookRating } from "@/components/books/BookRating";
import { ProductBadge } from "@/components/books/ProductBadge";
import { AddToCartButton } from "@/components/books/AddToCartButton";
import { Container } from "@/components/ui/Container";
import { createPageMetadata } from "@/lib/seo";

interface BookPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) {
    return createPageMetadata({
      title: "Book Not Found",
      description: "The requested book could not be found.",
      path: `/books/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: book.title,
    description: book.description,
    path: `/books/${book.slug}`,
  });
}

export default async function BookDetailPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

  return (
    <section className="section-space">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/books" className="hover:text-primary">
                Books
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="font-medium text-primary-text">{book.title}</li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="relative aspect-[5/7] overflow-hidden rounded-[12px] border border-border bg-primary-light shadow-card">
              <Image
                src={book.coverImage}
                alt={book.coverAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 360px"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap gap-2">
              {book.formats.includes("physical") ? (
                <ProductBadge label="Physical Book" tone="secondary" />
              ) : null}
              {book.formats.includes("paid-pdf") ? (
                <ProductBadge label="Paid PDF" tone="primary" />
              ) : null}
              {book.formats.includes("free-pdf") ? (
                <ProductBadge label="Free PDF" tone="success" />
              ) : null}
              <ProductBadge
                label={book.stock === "in-stock" ? "In Stock" : "Out of Stock"}
                tone={book.stock === "in-stock" ? "success" : "warning"}
              />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">
              {book.title}
            </h1>
            <p className="mt-3 text-sm font-medium uppercase tracking-wide text-slate-500">
              {book.publisher}
            </p>

            {typeof book.rating === "number" ? (
              <div className="mt-4">
                <BookRating
                  rating={book.rating}
                  reviewCount={book.reviewCount}
                />
              </div>
            ) : null}

            <p className="mt-6 text-3xl font-semibold text-secondary">
              {formatPrice(book.price)}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600">
              {book.description}
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {book.level ? (
                <div className="rounded-xl border border-border bg-white p-4">
                  <dt className="text-xs uppercase tracking-wide text-slate-500">
                    Level
                  </dt>
                  <dd className="mt-1 font-semibold text-primary-text">
                    {book.level}
                  </dd>
                </div>
              ) : null}
              {book.classLevel ? (
                <div className="rounded-xl border border-border bg-white p-4">
                  <dt className="text-xs uppercase tracking-wide text-slate-500">
                    Class
                  </dt>
                  <dd className="mt-1 font-semibold text-primary-text">
                    {book.classLevel}
                  </dd>
                </div>
              ) : null}
              {book.subject ? (
                <div className="rounded-xl border border-border bg-white p-4">
                  <dt className="text-xs uppercase tracking-wide text-slate-500">
                    Subject
                  </dt>
                  <dd className="mt-1 font-semibold text-primary-text">
                    {book.subject}
                  </dd>
                </div>
              ) : null}
              {book.board ? (
                <div className="rounded-xl border border-border bg-white p-4">
                  <dt className="text-xs uppercase tracking-wide text-slate-500">
                    Board
                  </dt>
                  <dd className="mt-1 font-semibold text-primary-text">
                    {book.board}
                  </dd>
                </div>
              ) : null}
            </dl>

            {book.formats.includes("physical") && book.price !== null ? (
              <div className="mt-8">
                <AddToCartButton bookId={book.id} />
              </div>
            ) : null}

            {book.isFreePdf ? (
              <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-warning">
                Free PDF access requires sign-in. Visit the Free PDFs section to
                use the authentication-ready demo flow.
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
