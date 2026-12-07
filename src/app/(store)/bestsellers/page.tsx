import type { Metadata } from "next";
import { BestsellersSection } from "@/components/home/BestsellersSection";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Bestsellers",
  description:
    "Discover popular educational books and new arrivals from Student Book Agency.",
  path: "/bestsellers",
});

export default function BestsellersPage() {
  return (
    <>
      <PageHero
        label="Popular"
        title="Bestsellers & New Arrivals"
        description="Explore popular picks and the latest additions to our bookstore."
      />
      <BestsellersSection />
    </>
  );
}
