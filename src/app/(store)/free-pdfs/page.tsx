import type { Metadata } from "next";
import { FreePDFSection } from "@/components/home/FreePDFSection";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Free Educational PDFs",
  description:
    "Access free educational PDF books. Sign in to read online or download study resources.",
  path: "/free-pdfs",
});

export default function FreePdfsPage() {
  return (
    <>
      <PageHero
        label="Free Resources"
        title="Free PDF Books"
        description="Access free educational books anytime, anywhere. Sign in to start reading or downloading."
      />
      <FreePDFSection />
    </>
  );
}
