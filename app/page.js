import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import TrendingProducts from "@/components/TrendingProducts";
import BrandStatement from "@/components/BrandStatement";
import CampaignBanners from "@/components/CampaignBanners";
import TestimonialSection from "@/components/TestimonialsSection";
import SeasonBanner from "@/components/SeasonBanner";
import ShoppingBenefits from "@/components/ShoppingBenefits";

// Regenerate the static homepage at most every five minutes.
export const revalidate = 300;

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <TrendingProducts />
      <BrandStatement />
      <CampaignBanners />
      <TestimonialSection />
      <SeasonBanner />
      <ShoppingBenefits />
    </>
  );
}
