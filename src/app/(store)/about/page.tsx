import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Student Book Agency — a premium educational bookstore for physical books and digital learning resources in Pakistan.",
  path: "/about",
});

const sections = [
  {
    id: "story",
    title: "Our Story",
    body: "Student Book Agency helps students find the right books at every stage of their education — from school and college to university and exam preparation.",
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    body: "We respect your privacy. When newsletter, account and order systems are connected, personal data will be handled according to a published privacy policy.",
  },
  {
    id: "terms",
    title: "Terms & Conditions",
    body: "Website use, purchases and digital access will be governed by our terms once checkout and authentication services are live.",
  },
  {
    id: "shipping",
    title: "Shipping Policy",
    body: "Physical book delivery details, timelines and coverage areas will be published when fulfilment partners are configured.",
  },
  {
    id: "returns",
    title: "Return & Refund Policy",
    body: "Return and refund rules for physical books will be clearly stated before checkout is enabled.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title="Student Book Agency"
        description="Your educational bookstore for physical books, digital PDFs and learning resources."
      />
      <section className="section-space">
        <Container className="max-w-3xl space-y-10">
          {sections.map((section) => (
            <article key={section.id} id={section.id}>
              <h2 className="text-2xl font-semibold text-primary-text">
                {section.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {section.body}
              </p>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
