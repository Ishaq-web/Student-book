import type { Metadata } from "next";
import { ContactForm } from "@/components/home/ContactForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Student Book Agency for help with books, orders, digital library access and educational resources.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Support"
        title="Contact Us"
        description="Have a question about books, delivery or digital resources? Send us a message."
      />
      <section className="section-space">
        <Container className="max-w-2xl">
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
