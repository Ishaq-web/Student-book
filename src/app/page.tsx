import { BestsellersSection } from "@/components/home/BestsellersSection";
import { CategorySection } from "@/components/home/CategorySection";
import { FeaturedBooks } from "@/components/home/FeaturedBooks";
import { FreePDFSection } from "@/components/home/FreePDFSection";
import { HeroSection } from "@/components/home/HeroSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { PromotionalBanner } from "@/components/home/PromotionalBanner";
import { ServiceHighlights } from "@/components/home/ServiceHighlights";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceHighlights />
      <CategorySection />
      <FeaturedBooks />
      <BestsellersSection />
      <FreePDFSection />
      <TestimonialsSection />
      <PromotionalBanner />
      <NewsletterSection />
    </>
  );
}
