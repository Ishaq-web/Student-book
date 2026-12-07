import type { Metadata } from "next";
import { CartPageClient } from "@/components/books/CartPageClient";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Shopping Cart",
  description: "Review books added to your Student Book Agency cart.",
  path: "/cart",
  noIndex: true,
});

export default function CartPage() {
  return (
    <>
      <PageHero
        label="Cart"
        title="Shopping Cart"
        description="Review your selected books. Checkout will be available after payment integration."
      />
      <CartPageClient />
    </>
  );
}
