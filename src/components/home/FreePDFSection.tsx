"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Download, Eye } from "lucide-react";
import { getFreePdfBooks } from "@/data/books";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { ProductBadge } from "@/components/books/ProductBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const benefits = [
  "Free educational resources.",
  "Convenient online reading.",
  "Download and study offline.",
];

export function FreePDFSection() {
  const freeBooks = getFreePdfBooks();
  const { user, loginDemo } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<"read" | "download" | null>(
    null,
  );

  const requestAccess = (action: "read" | "download") => {
    if (!user) {
      setPendingAction(action);
      setAuthOpen(true);
      return;
    }
    setDemoNotice(
      action === "read"
        ? "Demo mode: reading would open the PDF viewer after real authentication and file hosting are connected."
        : "Demo mode: downloads are not available yet. This action is ready for future backend integration.",
    );
  };

  const continueDemoLogin = () => {
    loginDemo("demo.reader@studentbookagency.com", "Demo Reader");
    setAuthOpen(false);
    setDemoNotice(
      pendingAction === "download"
        ? "You are signed in with a demo account. PDF downloads will be enabled once the library backend is connected."
        : "You are signed in with a demo account. Online reading will be enabled once the PDF viewer is connected.",
    );
    setPendingAction(null);
  };

  return (
    <section className="section-space bg-white">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-[20px] bg-secondary text-white">
            <div className="grid gap-8 p-8 md:grid-cols-2 md:p-12 lg:gap-12">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
                  Learning Without Limits
                </p>
                <h2 className="text-[28px] font-semibold leading-tight md:text-[32px]">
                  Your Next Book is Just a Click Away.
                </h2>
                <p className="mt-4 max-w-md text-slate-300">
                  Explore our collection of free educational PDFs. Read online or
                  download your favourite books and learn at your own pace.
                </p>
                <ul className="mt-6 space-y-3">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button href="/free-pdfs" variant="accent" className="mt-8">
                  Explore Free PDFs →
                </Button>
              </div>
              <div className="relative min-h-[240px] overflow-hidden rounded-[16px] bg-white/5">
                <Image
                  src="/images/hero-books.svg"
                  alt="Free educational PDF books"
                  fill
                  className="object-cover opacity-90"
                  sizes="(max-width: 768px) 100vw, 480px"
                />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-16">
          <SectionHeading
            title="Free PDF Books"
            description="Access free educational books anytime, anywhere. Simply sign in to start reading or downloading."
            actionHref="/free-pdfs"
            actionLabel="View All Free PDFs"
          />

          {demoNotice ? (
            <div
              className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-warning"
              role="status"
            >
              {demoNotice}
            </div>
          ) : null}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {freeBooks.map((book, index) => (
              <Reveal key={book.id} delay={index * 0.04}>
                <article className="flex h-full flex-col rounded-[12px] border border-border bg-background p-4 shadow-card">
                  <div className="relative mb-4 aspect-[5/7] overflow-hidden rounded-[10px] bg-primary-light">
                    <Image
                      src={book.coverImage}
                      alt={book.coverAlt}
                      fill
                      className="object-cover"
                      sizes="220px"
                    />
                  </div>
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    <ProductBadge label="PDF" tone="primary" />
                    <ProductBadge label="Free" tone="success" />
                  </div>
                  <h3 className="text-base font-semibold text-primary-text">
                    <Link
                      href={`/books/${book.slug}`}
                      className="hover:text-primary"
                    >
                      {book.title}
                    </Link>
                  </h3>
                  <div className="mt-4 flex flex-col gap-2">
                    <Button
                      type="button"
                      size="sm"
                      className="w-full"
                      onClick={() => requestAccess("read")}
                    >
                      <Eye className="h-4 w-4" />
                      Read Online
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => requestAccess("download")}
                    >
                      <Download className="h-4 w-4" />
                      Download PDF
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>

      <Modal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        title="Sign in required"
      >
        <p className="text-sm text-slate-600">
          Guests must log in before reading or downloading PDFs. Backend
          authentication is not connected yet — you can continue with a clearly
          labeled demo session.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Button type="button" onClick={continueDemoLogin}>
            Continue with Demo Login
          </Button>
          <Button href="/login" variant="outline" onClick={() => setAuthOpen(false)}>
            Go to Login Page
          </Button>
        </div>
      </Modal>
    </section>
  );
}
